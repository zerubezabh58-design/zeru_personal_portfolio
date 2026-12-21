
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import {
  UPLOADS_DIR,
  addMessage,
  claimAdminAccount,
  createSession,
  deleteMessage,
  detectAllowedFileType,
  getSessionFromHeader,
  isEnvAdminConfigured,
  loadMessages,
  loadPortfolio,
  needsAdminSetup,
  revokeSessionFromHeader,
  savePortfolio,
  saveUploadedFile,
  updateMessageStatus,
  updateStoredAdminPassword,
  verifyAdminCredentials,
} from './server/store.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', true);

// Allow JSON requests and safe file uploads.
app.use(express.json({ limit: '16mb' }));

// Security headers.
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Health check for hosting platforms.
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'Zeru Portfolio CMS',
    environment: IS_PROD ? 'production' : 'development',
    timestamp: new Date().toISOString(),
  });
});

// Lazily initialize Gemini.
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' },
    },
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendResendEmail(params: {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<{ ok: true; id: string } | { ok: false; status: number; error: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error: 'Email service is not configured. Please set RESEND_API_KEY in your environment.',
    };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Admin <onboarding@resend.dev>';

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        text: params.text,
        html: params.html,
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      id?: string;
      message?: string;
    } | null;

    if (!response.ok || !data?.id) {
      return {
        ok: false,
        status: response.status >= 400 && response.status < 500 ? 400 : 502,
        error: data?.message || 'Failed to send email via Resend.',
      };
    }

    return { ok: true, id: data.id };
  } catch (err) {
    console.error('Resend API request failed:', err);
    return {
      ok: false,
      status: 502,
      error: 'Could not reach Resend email service.',
    };
  }
}

// Admin authentication middleware.
function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const session = getSessionFromHeader(req.headers.authorization);

  if (!session) {
    res.status(401).json({
      error: 'Authentication required. Please sign in to Admin CMS.',
    });
    return;
  }

  next();
}

// Uploaded file MIME types.
const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
};

// Serve uploaded files.
app.get('/uploads/:filename', (req: Request, res: Response) => {
  const rawName = path.basename(String(req.params.filename || ''));

  if (!/^[a-zA-Z0-9._-]+$/.test(rawName)) {
    res.status(400).json({ error: 'Invalid file name.' });
    return;
  }

  const resolved = path.resolve(UPLOADS_DIR, rawName);

  if (
    !resolved.startsWith(UPLOADS_DIR + path.sep) ||
    !fs.existsSync(resolved)
  ) {
    res.status(404).json({ error: 'File not found.' });
    return;
  }

  const ext = path.extname(rawName).toLowerCase();
  const contentType =
    MIME_BY_EXT[ext] ?? 'application/octet-stream';

  res.setHeader('Content-Type', contentType);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=86400');

  if (ext === '.pdf') {
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${rawName}"`,
    );
  }

  fs.createReadStream(resolved).pipe(res);
});

// ============================================
// PUBLIC PORTFOLIO API
// ============================================

app.get('/api/portfolio', (_req: Request, res: Response) => {
  res.json(loadPortfolio());
});

// ============================================
// CONTACT FORM
// ============================================

const contactHits = new Map<string, number[]>();

app.post('/api/contact', (req: Request, res: Response) => {
  const ip = req.ip || 'local';
  const now = Date.now();

  const recent = (contactHits.get(ip) ?? []).filter(
    (time) => now - time < 60_000,
  );

  if (recent.length >= 6) {
    res.status(429).json({
      error: 'Too many messages sent. Please wait a minute and try again.',
    });
    return;
  }

  recent.push(now);
  contactHits.set(ip, recent);

  const { name, email, subject, message } = req.body ?? {};

  const cleanName =
    typeof name === 'string' ? name.trim() : '';

  const cleanEmail =
    typeof email === 'string' ? email.trim() : '';

  const cleanSubject =
    typeof subject === 'string' ? subject.trim() : '';

  const cleanMessage =
    typeof message === 'string' ? message.trim() : '';

  if (cleanName.length < 2) {
    res.status(400).json({ error: 'Please enter your name.' });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    res.status(400).json({
      error: 'Please enter a valid email address.',
    });
    return;
  }

  if (cleanMessage.length < 5) {
    res.status(400).json({
      error: 'Please write a brief message.',
    });
    return;
  }

  const saved = addMessage({
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject || 'Portfolio Inquiry',
    message: cleanMessage,
  });

  res.status(201).json({
    ok: true,
    id: saved.id,
    createdAt: saved.createdAt,
  });
});

// ============================================
// GEMINI TRANSLATION API
// ============================================

const translateHits = new Map<string, number[]>();

app.post('/api/translate', async (req: Request, res: Response) => {
  const ip = req.ip || 'local';
  const now = Date.now();

  const recent = (translateHits.get(ip) ?? []).filter(
    (time) => now - time < 60_000,
  );

  if (recent.length >= 25) {
    res.status(429).json({
      error: 'Translation rate limit reached. Please try again shortly.',
    });
    return;
  }

  recent.push(now);
  translateHits.set(ip, recent);

  const ai = getGeminiClient();

  if (!ai) {
    res.status(503).json({
      error:
        'Automatic translation service is unavailable until GEMINI_API_KEY is configured.',
    });
    return;
  }

  const targetLang = req.body?.targetLang === 'en' ? 'en' : 'am';
  const texts = req.body?.texts;

  if (
    !texts ||
    typeof texts !== 'object' ||
    Array.isArray(texts)
  ) {
    res.status(400).json({
      error: 'Provide a "texts" object mapping keys to strings.',
    });
    return;
  }

  const entries = Object.entries(
    texts as Record<string, unknown>,
  )
    .filter(
      ([, value]) =>
        typeof value === 'string' && value.trim().length > 0,
    )
    .slice(0, 30)
    .map(([key, value]) => [
      key,
      String(value).trim().slice(0, 4000),
    ] as const);

  if (entries.length === 0) {
    res.json({ translations: {} });
    return;
  }

  const targetName =
    targetLang === 'am'
      ? 'Amharic (using standard Ethiopic/Fidel script)'
      : 'English';

  const payloadObj = Object.fromEntries(entries);

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        `You are a professional software engineering translator. Translate every string value in the provided JSON object into natural, accurate, concise ${targetName}. Preserve technical brand names (like Django, Python, PostgreSQL, REST API, GitHub, LinkedIn, Telegram, PDF, CV, HTML, CSS, JavaScript, React) and URLs untouched. Return ONLY valid JSON with the exact same keys.`,
      input: JSON.stringify(payloadObj),
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
      },
      store: false,
    });

    const rawText = interaction.output_text?.trim() || '{}';

    const parsed = JSON.parse(rawText) as Record<
      string,
      unknown
    >;

    const cleanTranslations: Record<string, string> = {};

    for (const [key] of entries) {
      if (
        typeof parsed[key] === 'string' &&
        parsed[key].trim()
      ) {
        cleanTranslations[key] = parsed[key].trim();
      }
    }

    res.json({ translations: cleanTranslations });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Translation request failed.';

    console.error('Translation error:', err);

    res.status(502).json({
      error: `Translation error: ${message}`,
    });
  }
});

// ============================================
// ADMIN AUTHENTICATION
// ============================================

app.get('/api/admin/status', (req: Request, res: Response) => {
  const session = getSessionFromHeader(
    req.headers.authorization,
  );

  res.json({
    needsSetup: needsAdminSetup(),
    envConfigured: isEnvAdminConfigured(),
    authenticated: session !== null,
    email: session?.email ?? null,
  });
});

app.post('/api/admin/setup', (req: Request, res: Response) => {
  const email =
    typeof req.body?.email === 'string'
      ? req.body.email
      : '';

  const password =
    typeof req.body?.password === 'string'
      ? req.body.password
      : '';

  const result = claimAdminAccount(email, password);

  if (!result.ok) {
    res.status(400).json({ error: result.error });
    return;
  }

  const token = createSession(email);

  res.status(201).json({
    ok: true,
    token,
    email: email.trim().toLowerCase(),
  });
});

// Admin login rate limiting.
const loginFailures = new Map<string, number[]>();

app.post('/api/admin/login', (req: Request, res: Response) => {
  const ip = req.ip || 'local';
  const now = Date.now();

  const recentFails = (loginFailures.get(ip) ?? []).filter(
    (time) => now - time < 15 * 60_000,
  );

  if (recentFails.length >= 10) {
    res.status(429).json({
      error: 'Too many failed attempts. Please wait 15 minutes.',
    });
    return;
  }

  const email =
    typeof req.body?.email === 'string'
      ? req.body.email
      : '';

  const password =
    typeof req.body?.password === 'string'
      ? req.body.password
      : '';

  if (needsAdminSetup()) {
    res.status(409).json({
      error: 'No admin account created yet. Please complete first-run setup.',
    });
    return;
  }

  if (!verifyAdminCredentials(email, password)) {
    recentFails.push(now);
    loginFailures.set(ip, recentFails);

    res.status(401).json({
      error: 'Invalid email or password.',
    });
    return;
  }

  loginFailures.delete(ip);

  const token = createSession(email);

  res.json({
    ok: true,
    token,
    email: email.trim().toLowerCase(),
  });
});

app.post('/api/admin/logout', (req: Request, res: Response) => {
  revokeSessionFromHeader(req.headers.authorization);
  res.json({ ok: true });
});

app.post(
  '/api/admin/change-password',
  requireAdmin,
  (req: Request, res: Response) => {
    const currentPassword =
      typeof req.body?.currentPassword === 'string'
        ? req.body.currentPassword
        : '';

    const newEmail =
      typeof req.body?.newEmail === 'string'
        ? req.body.newEmail
        : '';

    const newPassword =
      typeof req.body?.newPassword === 'string'
        ? req.body.newPassword
        : '';

    const result = updateStoredAdminPassword(
      currentPassword,
      newEmail,
      newPassword,
    );

    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }

    res.json({
      ok: true,
      email: result.email,
    });
  },
);

// ============================================
// ADMIN CMS CRUD
// ============================================

app.put(
  '/api/admin/portfolio',
  requireAdmin,
  (req: Request, res: Response) => {
    if (!req.body || typeof req.body !== 'object') {
      res.status(400).json({
        error: 'Invalid portfolio payload.',
      });
      return;
    }

    const saved = savePortfolio(req.body);
    res.json(saved);
  },
);

// Admin file upload.
app.post(
  '/api/admin/upload',
  requireAdmin,
  (req: Request, res: Response) => {
    const { dataBase64, mimeType, fileName } = req.body ?? {};

    if (
      typeof dataBase64 !== 'string' ||
      !dataBase64.trim()
    ) {
      res.status(400).json({
        error: 'No file data provided.',
      });
      return;
    }

    const cleaned = dataBase64.includes(',')
      ? dataBase64.split(',').pop() || ''
      : dataBase64;

    let buffer: Buffer;

    try {
      buffer = Buffer.from(cleaned, 'base64');
    } catch {
      res.status(400).json({
        error: 'Invalid base64 encoding.',
      });
      return;
    }

    if (buffer.length === 0) {
      res.status(400).json({
        error: 'Uploaded file is empty.',
      });
      return;
    }

    const detected = detectAllowedFileType(
      buffer,
      typeof mimeType === 'string' ? mimeType : '',
    );

    if (!detected) {
      res.status(400).json({
        error:
          'Unsupported file type. Upload PNG, JPG, WebP, GIF images or PDF documents.',
      });
      return;
    }

    const maxBytes =
      detected.kind === 'pdf'
        ? 10 * 1024 * 1024
        : 6 * 1024 * 1024;

    if (buffer.length > maxBytes) {
      res.status(413).json({
        error:
          detected.kind === 'pdf'
            ? 'PDF file exceeds the 10 MB limit.'
            : 'Image file exceeds the 6 MB limit.',
      });
      return;
    }

    try {
      const saved = saveUploadedFile(buffer, detected);

      res.status(201).json({
        url: saved.url,
        fileName:
          typeof fileName === 'string' && fileName.trim()
            ? path.basename(fileName.trim()).slice(0, 120)
            : saved.fileName,
        kind: detected.kind,
        mime: detected.mime,
        size: buffer.length,
      });
    } catch (err) {
      console.error('Upload error:', err);

      res.status(500).json({
        error: 'Could not save uploaded file.',
      });
    }
  },
);

// Admin messages.
app.get(
  '/api/admin/messages',
  requireAdmin,
  (_req: Request, res: Response) => {
    res.json(loadMessages());
  },
);

app.post(
  '/api/admin/messages/:id/reply',
  requireAdmin,
  async (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const msg = loadMessages().find((m) => m.id === id);

    if (!msg) {
      res.status(404).json({
        error: 'Message not found.',
      });
      return;
    }

    const recipientEmail = msg.email?.trim() || '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail)) {
      res.status(400).json({
        error: 'Visitor email address is invalid.',
      });
      return;
    }

    const rawSubject =
      typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const rawMessage =
      typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!rawMessage) {
      res.status(400).json({
        error: 'Reply message cannot be empty.',
      });
      return;
    }

    const subject = (rawSubject || `Re: ${msg.subject}`).slice(0, 300);
    const replyBody = rawMessage.slice(0, 10000);

    const portfolio = loadPortfolio();
    const ownerEmail = portfolio.profile?.email?.trim() || '';
    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail)
      ? ownerEmail
      : undefined;

    const text = `${replyBody}\n\n---\nOn ${msg.createdAt}, ${msg.name} wrote:\n${msg.message}`;
    const html = `<div style="font-family:sans-serif;line-height:1.6;color:#18181b;">
  <p style="white-space:pre-wrap;margin:0 0 16px 0;">${escapeHtml(replyBody)}</p>
  <hr style="border:none;border-top:1px solid #e4e4e7;margin:16px 0;" />
  <p style="font-size:12px;color:#71717a;margin:0 0 8px 0;">On ${escapeHtml(msg.createdAt)}, ${escapeHtml(msg.name)} wrote:</p>
  <blockquote style="margin:0;padding-left:12px;border-left:2px solid #d4d4d8;color:#52525b;white-space:pre-wrap;">${escapeHtml(msg.message)}</blockquote>
</div>`;

    const result = await sendResendEmail({
      to: recipientEmail,
      subject,
      text,
      html,
      replyTo,
    });

    if (!result.ok) {
      res.status(result.status).json({
        error: result.error,
      });
      return;
    }

    const updated = updateMessageStatus(id, 'replied');
    res.json({
      message: updated,
      emailId: result.id,
    });
  },
);

app.patch(
  '/api/admin/messages/:id',
  requireAdmin,
  (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const status = req.body?.status;

    if (
      status !== 'unread' &&
      status !== 'read' &&
      status !== 'replied'
    ) {
      res.status(400).json({
        error: 'Invalid message status.',
      });
      return;
    }

    const updated = updateMessageStatus(id, status);

    if (!updated) {
      res.status(404).json({
        error: 'Message not found.',
      });
      return;
    }

    res.json(updated);
  },
);

app.delete(
  '/api/admin/messages/:id',
  requireAdmin,
  (req: Request, res: Response) => {
    const id = String(req.params.id || '');
    const ok = deleteMessage(id);

    if (!ok) {
      res.status(404).json({
        error: 'Message not found.',
      });
      return;
    }

    res.json({ ok: true });
  },
);

// ============================================
// FRONTEND SERVING
// ============================================

async function startServer(): Promise<void> {
  if (!IS_PROD) {
    // Development: Vite middleware.
    const { createServer: createViteServer } =
      await import('vite');

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
      },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  } else {
    // Production: serve the Vite build.
    const distPath = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distPath, 'index.html');

    if (!fs.existsSync(indexPath)) {
      throw new Error(
        `Production frontend not found: ${indexPath}. Run npm run build before starting the server.`,
      );
    }

    app.use(
      express.static(distPath, {
        index: false,
        maxAge: '1d',
      }),
    );

    // React SPA fallback.
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(indexPath);
    });
  }

  // Final error handler.
  app.use(
    (
      err: Error,
      _req: Request,
      res: Response,
      _next: NextFunction,
    ) => {
      console.error('Express error:', err);

      if (res.headersSent) {
        return;
      }

      res.status(500).json({
        error: IS_PROD
          ? 'Internal server error.'
          : err.message,
      });
    },
  );

  // Listen on the hosting platform's assigned port.
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log('====================================');
    console.log('Zeru Portfolio CMS started');
    console.log(`Environment: ${IS_PROD ? 'production' : 'development'}`);
    console.log(`Port: ${PORT}`);
    console.log('Host: 0.0.0.0');
    console.log('Health check: /health');
    console.log('====================================');
    console.log(`http://localhost:${PORT}`);
  });

  server.on('error', (err) => {
    console.error('HTTP server error:', err);
    process.exit(1);
  });
}

// Start the application.
startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
