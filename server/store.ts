import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { INITIAL_PORTFOLIO_DATA } from '../src/data/seedData.ts';
import type {
  ContactMessage,
  LocalizedText,
  PortfolioData,
  SocialPlatform,
} from '../src/types/portfolio.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

interface StoredAdmin {
  email: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface SessionRecord {
  email: string;
  expiresAt: number;
}

const sessions = new Map<string, SessionRecord>();

function ensureDirectories(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  ensureDirectories();
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function readJsonSafe<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function sanitizeUrl(raw: unknown, allowMailtoTel = true): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  // Allow single-slash local relative URLs (e.g. /uploads/abc.png or /src/assets/...)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    const allowed = allowMailtoTel
      ? ['http:', 'https:', 'mailto:', 'tel:']
      : ['http:', 'https:'];
    if (allowed.includes(parsed.protocol)) {
      return trimmed;
    }
    return '';
  } catch {
    return '';
  }
}

function str(val: unknown, maxLen = 2000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function localized(val: unknown, maxLen = 4000): LocalizedText {
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    return {
      en: str(obj.en, maxLen),
      am: str(obj.am, maxLen),
    };
  }
  const s = str(val, maxLen);
  return { en: s, am: s };
}

const VALID_PLATFORMS = new Set<SocialPlatform>([
  'github',
  'linkedin',
  'telegram',
  'x',
  'youtube',
  'instagram',
  'facebook',
  'website',
  'email',
  'phone',
  'custom',
]);

export function loadPortfolio(): PortfolioData {
  ensureDirectories();
  if (!fs.existsSync(PORTFOLIO_FILE)) {
    writeJsonAtomic(PORTFOLIO_FILE, INITIAL_PORTFOLIO_DATA);
    return INITIAL_PORTFOLIO_DATA;
  }
  const stored = readJsonSafe<PortfolioData | null>(PORTFOLIO_FILE, null);
  if (!stored || !stored.profile) {
    writeJsonAtomic(PORTFOLIO_FILE, INITIAL_PORTFOLIO_DATA);
    return INITIAL_PORTFOLIO_DATA;
  }
  return stored;
}

export function sanitizePortfolio(input: Partial<PortfolioData>): PortfolioData {
  const current = loadPortfolio();
  const profileIn = input.profile ?? current.profile;
  const resumeIn = input.resume ?? current.resume;
  const copyIn = input.siteCopy ?? current.siteCopy;

  const projectCategories = new Set(['Full Stack', 'Backend API', 'Frontend', 'CMS & Tools']);
  const skillCategories = new Set(['Frontend', 'Backend', 'Database', 'Tools & DevOps']);

  const next: PortfolioData = {
    profile: {
      name: localized(profileIn.name, 160),
      wordmark: str(profileIn.wordmark, 60) || current.profile.wordmark,
      title: localized(profileIn.title, 200),
      kicker: localized(profileIn.kicker, 200),
      headline: localized(profileIn.headline, 300),
      bio: localized(profileIn.bio, 800),
      about: localized(profileIn.about, 2000),
      aboutSecondary: localized(profileIn.aboutSecondary, 2000),
      location: localized(profileIn.location, 160),
      availability: localized(profileIn.availability, 200),
      email: str(profileIn.email, 200),
      phone: str(profileIn.phone, 80),
      photoUrl: sanitizeUrl(profileIn.photoUrl, false),
    },
    stats: Array.isArray(input.stats)
      ? input.stats.slice(0, 8).map((item, idx) => ({
          id: str(item?.id, 80) || `stat-${idx + 1}`,
          value: str(item?.value, 40),
          label: localized(item?.label, 120),
        }))
      : current.stats,
    resume: {
      title: localized(resumeIn.title, 200),
      fileUrl: sanitizeUrl(resumeIn.fileUrl, false),
      fileName: str(resumeIn.fileName, 200),
      updatedAt: str(resumeIn.updatedAt, 40) || new Date().toISOString().slice(0, 10),
      summary: localized(resumeIn.summary, 600),
    },
    socialLinks: Array.isArray(input.socialLinks)
      ? input.socialLinks.slice(0, 30).map((link, idx) => {
          const platform = VALID_PLATFORMS.has(link?.platform)
            ? link.platform
            : 'custom';
          return {
            id: str(link?.id, 80) || `social-${Date.now()}-${idx}`,
            platform,
            label: str(link?.label, 80) || platform,
            url: sanitizeUrl(link?.url, true),
            enabled: typeof link?.enabled === 'boolean' ? link.enabled : true,
          };
        }).filter((link) => link.label.length > 0 && link.url.length > 0)
      : current.socialLinks,
    projects: Array.isArray(input.projects)
      ? input.projects.slice(0, 60).map((p, idx) => ({
          id: str(p?.id, 80) || `proj-${Date.now()}-${idx}`,
          title: localized(p?.title, 200),
          summary: localized(p?.summary, 500),
          description: localized(p?.description, 3000),
          category: (projectCategories.has(p?.category) ? p.category : 'Full Stack') as PortfolioData['projects'][number]['category'],
          imageUrl: sanitizeUrl(p?.imageUrl, false),
          technologies: Array.isArray(p?.technologies)
            ? p.technologies.slice(0, 20).map((t) => str(t, 50)).filter(Boolean)
            : [],
          githubUrl: sanitizeUrl(p?.githubUrl, false),
          liveDemoUrl: sanitizeUrl(p?.liveDemoUrl, false),
          year: str(p?.year, 20),
          featured: Boolean(p?.featured),
        }))
      : current.projects,
    skills: Array.isArray(input.skills)
      ? input.skills.slice(0, 80).map((s, idx) => ({
          id: str(s?.id, 80) || `skill-${Date.now()}-${idx}`,
          name: str(s?.name, 100),
          category: (skillCategories.has(s?.category) ? s.category : 'Backend') as PortfolioData['skills'][number]['category'],
          level: Math.max(10, Math.min(100, Number.isFinite(Number(s?.level)) ? Math.round(Number(s.level)) : 80)),
          iconUrl: sanitizeUrl(s?.iconUrl, false),
        })).filter((s) => s.name.length > 0)
      : current.skills,
    timeline: Array.isArray(input.timeline)
      ? input.timeline.slice(0, 40).map((t, idx) => ({
          id: str(t?.id, 80) || `tl-${Date.now()}-${idx}`,
          type: t?.type === 'experience' ? 'experience' : 'education',
          title: localized(t?.title, 200),
          organization: localized(t?.organization, 200),
          location: localized(t?.location, 160),
          start: str(t?.start, 30),
          end: str(t?.end, 30),
          description: localized(t?.description, 1500),
        }))
      : current.timeline,
    certificates: Array.isArray(input.certificates)
      ? input.certificates.slice(0, 50).map((c, idx) => ({
          id: str(c?.id, 80) || `cert-${Date.now()}-${idx}`,
          title: localized(c?.title, 200),
          organization: localized(c?.organization, 200),
          issueDate: str(c?.issueDate, 40),
          credentialId: str(c?.credentialId, 100),
          imageUrl: sanitizeUrl(c?.imageUrl, false),
          pdfUrl: sanitizeUrl(c?.pdfUrl, false),
          verifyUrl: sanitizeUrl(c?.verifyUrl, false),
        }))
      : current.certificates,
    services: Array.isArray(input.services)
      ? input.services.slice(0, 20).map((srv, idx) => ({
          id: str(srv?.id, 80) || `srv-${Date.now()}-${idx}`,
          title: localized(srv?.title, 180),
          description: localized(srv?.description, 800),
          deliverable: localized(srv?.deliverable, 140),
        }))
      : current.services,
    blog: Array.isArray(input.blog)
      ? input.blog.slice(0, 60).map((post, idx) => ({
          id: str(post?.id, 80) || `blog-${Date.now()}-${idx}`,
          title: localized(post?.title, 240),
          summary: localized(post?.summary, 600),
          content: localized(post?.content, 20000),
          imageUrl: sanitizeUrl(post?.imageUrl, false),
          category: localized(post?.category, 100),
          publishedAt: str(post?.publishedAt, 40) || new Date().toISOString().slice(0, 10),
          readTime: str(post?.readTime, 40) || '3 min read',
          published: typeof post?.published === 'boolean' ? post.published : true,
        }))
      : current.blog,
    testimonials: Array.isArray(input.testimonials)
      ? input.testimonials.slice(0, 30).map((tm, idx) => ({
          id: str(tm?.id, 80) || `tm-${Date.now()}-${idx}`,
          author: str(tm?.author, 120),
          role: localized(tm?.role, 120),
          organization: localized(tm?.organization, 160),
          quote: localized(tm?.quote, 1200),
          avatarUrl: sanitizeUrl(tm?.avatarUrl, false),
        }))
      : current.testimonials,
    siteCopy: {
      footerTagline: localized(copyIn.footerTagline, 400),
      copyrightText: localized(copyIn.copyrightText, 120),
      contactHeading: localized(copyIn.contactHeading, 240),
      contactLead: localized(copyIn.contactLead, 500),
      heroPrimaryCta: localized(copyIn.heroPrimaryCta, 80),
      heroSecondaryCta: localized(copyIn.heroSecondaryCta, 80),
    },
    updatedAt: new Date().toISOString(),
  };

  return next;
}

export function savePortfolio(input: Partial<PortfolioData>): PortfolioData {
  const sanitized = sanitizePortfolio(input);
  writeJsonAtomic(PORTFOLIO_FILE, sanitized);
  return sanitized;
}

export function loadMessages(): ContactMessage[] {
  ensureDirectories();
  const list = readJsonSafe<ContactMessage[]>(MESSAGES_FILE, []);
  return Array.isArray(list) ? list : [];
}

export function addMessage(payload: {
  name: unknown;
  email: unknown;
  subject: unknown;
  message: unknown;
}): ContactMessage {
  const messages = loadMessages();
  const record: ContactMessage = {
    id: `msg-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    name: str(payload.name, 120),
    email: str(payload.email, 200),
    subject: str(payload.subject, 200),
    message: str(payload.message, 4000),
    createdAt: new Date().toISOString(),
    status: 'unread',
  };
  messages.unshift(record);
  writeJsonAtomic(MESSAGES_FILE, messages.slice(0, 500));
  return record;
}

export function updateMessageStatus(
  id: string,
  status: 'unread' | 'read' | 'replied',
): ContactMessage | null {
  const messages = loadMessages();
  const idx = messages.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  messages[idx] = { ...messages[idx], status };
  writeJsonAtomic(MESSAGES_FILE, messages);
  return messages[idx];
}

export function deleteMessage(id: string): boolean {
  const messages = loadMessages();
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  writeJsonAtomic(MESSAGES_FILE, next);
  return true;
}

// --- Password & Session Management ---

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getEnvAdmin(): { email: string; password: string } | null {
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? '';
  const envPassword = process.env.ADMIN_PASSWORD ?? '';
  if (envEmail && envPassword) {
    return { email: envEmail, password: envPassword };
  }
  return null;
}

function loadStoredAdmin(): StoredAdmin | null {
  const data = readJsonSafe<StoredAdmin | null>(ADMIN_FILE, null);
  if (data && data.email && data.salt && data.passwordHash) {
    return data;
  }
  return null;
}

export function isEnvAdminConfigured(): boolean {
  return getEnvAdmin() !== null;
}

export function needsAdminSetup(): boolean {
  if (isEnvAdminConfigured()) return false;
  return loadStoredAdmin() === null;
}

export function claimAdminAccount(email: string, password: string): { ok: boolean; error?: string } {
  if (isEnvAdminConfigured()) {
    return { ok: false, error: 'Admin account is already configured via environment variables.' };
  }
  if (loadStoredAdmin() !== null) {
    return { ok: false, error: 'Admin account has already been claimed. Please sign in.' };
  }
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (password.length < 8) {
    return { ok: false, error: 'Password must be at least 8 characters long.' };
  }
  const { salt, hash } = hashPassword(password);
  const record: StoredAdmin = {
    email: cleanEmail,
    salt,
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  };
  writeJsonAtomic(ADMIN_FILE, record);
  return { ok: true };
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const cleanEmail = email.trim().toLowerCase();
  const envAdmin = getEnvAdmin();
  if (envAdmin) {
    const emailMatch = safeEqualHex(cleanEmail, envAdmin.email);
    const passMatch = safeEqualHex(password, envAdmin.password);
    return emailMatch && passMatch;
  }
  const stored = loadStoredAdmin();
  if (!stored) return false;
  const emailMatch = safeEqualHex(cleanEmail, stored.email.toLowerCase());
  const { hash } = hashPassword(password, stored.salt);
  const passMatch = safeEqualHex(hash, stored.passwordHash);
  return emailMatch && passMatch;
}

export function updateStoredAdminPassword(
  currentPassword: string,
  newEmail: string,
  newPassword: string,
): { ok: boolean; error?: string; email?: string } {
  if (isEnvAdminConfigured()) {
    return {
      ok: false,
      error: 'Admin credentials are managed by ADMIN_EMAIL and ADMIN_PASSWORD environment secrets.',
    };
  }
  const stored = loadStoredAdmin();
  if (!stored) {
    return { ok: false, error: 'No admin account configured yet.' };
  }
  if (!verifyAdminCredentials(stored.email, currentPassword)) {
    return { ok: false, error: 'Current password is incorrect.' };
  }
  const cleanEmail = newEmail.trim().toLowerCase() || stored.email;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: 'Please provide a valid email address.' };
  }
  if (newPassword.length < 8) {
    return { ok: false, error: 'New password must be at least 8 characters long.' };
  }
  const { salt, hash } = hashPassword(newPassword);
  writeJsonAtomic(ADMIN_FILE, {
    email: cleanEmail,
    salt,
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  });
  return { ok: true, email: cleanEmail };
}

export function createSession(email: string): string {
  const now = Date.now();
  for (const [key, val] of sessions.entries()) {
    if (val.expiresAt < now) sessions.delete(key);
  }
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, {
    email: email.trim().toLowerCase(),
    expiresAt: now + SESSION_TTL_MS,
  });
  return token;
}

export function getSessionFromHeader(authHeader: string | undefined): SessionRecord | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  const session = sessions.get(token);
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }
  return session;
}

export function revokeSessionFromHeader(authHeader: string | undefined): void {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return;
  const token = authHeader.slice(7).trim();
  if (token) sessions.delete(token);
}

// --- Safe Upload Inspection ---

export interface DetectedFileType {
  ext: string;
  mime: string;
  kind: 'image' | 'pdf';
}

export function detectAllowedFileType(buffer: Buffer, declaredMime: string): DetectedFileType | null {
  // Reject SVG / HTML implicitly by checking strict binary magic bytes
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { ext: '.png', mime: 'image/png', kind: 'image' };
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: '.jpg', mime: 'image/jpeg', kind: 'image' };
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: '.webp', mime: 'image/webp', kind: 'image' };
  }
  if (
    buffer.length >= 6 &&
    (buffer.subarray(0, 6).toString('ascii') === 'GIF87a' ||
      buffer.subarray(0, 6).toString('ascii') === 'GIF89a')
  ) {
    return { ext: '.gif', mime: 'image/gif', kind: 'image' };
  }
  if (buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-') {
    return { ext: '.pdf', mime: 'application/pdf', kind: 'pdf' };
  }
  // Never accept unknown or SVG/script mime types
  if (declaredMime.toLowerCase().includes('svg') || declaredMime.toLowerCase().includes('html')) {
    return null;
  }
  return null;
}

export function saveUploadedFile(buffer: Buffer, detected: DetectedFileType): { fileName: string; url: string } {
  ensureDirectories();
  const safeName = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${detected.ext}`;
  const targetPath = path.resolve(UPLOADS_DIR, safeName);
  if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid upload target path.');
  }
  fs.writeFileSync(targetPath, buffer);
  return { fileName: safeName, url: `/uploads/${safeName}` };
}
