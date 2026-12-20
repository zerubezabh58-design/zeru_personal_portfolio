import { useCallback, useEffect, useState } from 'react';
import { AdminAuthScreen } from './components/admin/AdminAuthScreen';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { PublicPortfolio } from './components/PublicPortfolio';
import { INITIAL_PORTFOLIO_DATA } from './data/seedData';
import type { AdminStatus, Language, PortfolioData } from './types/portfolio';
import { translateMissingPortfolioFields } from './utils/translatePortfolio';

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(INITIAL_PORTFOLIO_DATA);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('zeru_lang');
      return saved === 'am' ? 'am' : 'en';
    } catch {
      return 'en';
    }
  });
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('zeru_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [isTranslating, setIsTranslating] = useState(false);

  // Route view: public portfolio or admin CMS
  const [view, setView] = useState<'public' | 'admin'>(() =>
    window.location.hash === '#/admin' ? 'admin' : 'public',
  );

  // Session auth token held STRICTLY in React memory (never localStorage)
  const [adminToken, setAdminToken] = useState<string>('');
  const [adminStatus, setAdminStatus] = useState<AdminStatus>({
    needsSetup: false,
    envConfigured: false,
    authenticated: false,
    email: null,
  });

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('zeru_theme', dark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  // Sync html[lang] attribute for Amharic Ethiopic typography
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('zeru_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Sync hash navigation (#/admin)
  useEffect(() => {
    const onHash = () => {
      setView(window.location.hash === '#/admin' ? 'admin' : 'public');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const fetchPortfolio = useCallback(async () => {
    try {
      const res = await fetch('/api/portfolio');
      if (res.ok) {
        const json = (await res.json()) as PortfolioData;
        setPortfolio(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAdminStatus = useCallback(async (token: string) => {
    try {
      const res = await fetch('/api/admin/status', {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      if (res.ok) {
        const status = (await res.json()) as AdminStatus;
        setAdminStatus(status);
        if (!status.authenticated && token) {
          setAdminToken('');
        }
      }
    } catch {
      // ignore transient check failure
    }
  }, []);

  useEffect(() => {
    fetchPortfolio();
    fetchAdminStatus('');
  }, [fetchPortfolio, fetchAdminStatus]);

  // Automatically translate any missing bilingual strings via server Gemini route when toggling languages
  const handleToggleLang = useCallback(async () => {
    const target: Language = lang === 'en' ? 'am' : 'en';
    setLang(target);

    setIsTranslating(true);
    try {
      const { updated, translatedCount } = await translateMissingPortfolioFields(
        portfolio,
        target,
      );
      if (translatedCount > 0) {
        setPortfolio(updated);
      }
    } finally {
      setIsTranslating(false);
    }
  }, [lang, portfolio]);

  const openAdmin = () => {
    window.location.hash = '#/admin';
    setView('admin');
    fetchAdminStatus(adminToken);
  };

  const backToPublic = () => {
    window.location.hash = '';
    setView('public');
  };

  const handleAuthenticated = (token: string, email: string) => {
    setAdminToken(token);
    setAdminStatus((prev) => ({
      ...prev,
      needsSetup: false,
      authenticated: true,
      email,
    }));
  };

  const handleLogout = async () => {
    if (adminToken) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      } catch {
        // ignore logout error
      }
    }
    setAdminToken('');
    setAdminStatus((prev) => ({
      ...prev,
      authenticated: false,
      email: null,
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {lang === 'am' ? 'በመጫን ላይ...' : 'Loading portfolio...'}
        </div>
      </div>
    );
  }

  if (view === 'admin') {
    if (!adminStatus.authenticated || !adminToken) {
      return (
        <AdminAuthScreen
          status={adminStatus}
          lang={lang}
          onToggleLang={handleToggleLang}
          onBack={backToPublic}
          onAuthenticated={handleAuthenticated}
        />
      );
    }

    return (
      <AdminDashboard
        data={portfolio}
        token={adminToken}
        adminEmail={adminStatus.email || ''}
        envConfigured={adminStatus.envConfigured}
        lang={lang}
        onToggleLang={handleToggleLang}
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onBack={backToPublic}
        onLogout={handleLogout}
        onSessionExpired={() => {
          setAdminToken('');
          setAdminStatus((prev) => ({ ...prev, authenticated: false, email: null }));
        }}
        onSaved={(updated) => setPortfolio(updated)}
        onEmailUpdated={(email) =>
          setAdminStatus((prev) => ({ ...prev, email }))
        }
      />
    );
  }

  return (
    <PublicPortfolio
      data={portfolio}
      lang={lang}
      onToggleLang={handleToggleLang}
      isTranslating={isTranslating}
      dark={dark}
      onToggleDark={() => setDark((d) => !d)}
      onOpenAdmin={openAdmin}
      isAdminAuthenticated={adminStatus.authenticated && Boolean(adminToken)}
    />
  );
}
