import { ArrowLeft, Globe, Lock, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { UI_TEXT } from '../../data/translations';
import type { AdminStatus, Language } from '../../types/portfolio';

interface AdminAuthScreenProps {
  status: AdminStatus;
  lang: Language;
  onToggleLang: () => void;
  onBack: () => void;
  onAuthenticated: (token: string, email: string) => void;
}

export function AdminAuthScreen({
  status,
  lang,
  onToggleLang,
  onBack,
  onAuthenticated,
}: AdminAuthScreenProps) {
  const t = UI_TEXT[lang];
  const isSetup = status.needsSetup;

  const [email, setEmail] = useState(isSetup ? 'zerubezabh58@gmail.com' : '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (isSetup && password !== confirmPassword) {
      setError(
        lang === 'am'
          ? 'የይለፍ ቃሎቹ አይመሳሰሉም።'
          : 'Passwords do not match.',
      );
      return;
    }

    if (isSetup && password.length < 8) {
      setError(
        lang === 'am'
          ? 'የይለፍ ቃሉ ቢያንስ 8 ቁምፊዎች መሆን አለበት።'
          : 'Password must be at least 8 characters long.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = isSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { token?: string; email?: string; error?: string };
      if (!res.ok || !json.token || !json.email) {
        setError(json.error || 'Authentication failed.');
      } else {
        onAuthenticated(json.token, json.email);
      }
    } catch {
      setError(
        lang === 'am'
          ? 'ከሰርቨሩ ጋር መገናኘት አልተቻለም።'
          : 'Could not reach the server. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col">
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.actions.backToPortfolio}
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5" />
          {t.actions.switchLang}
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center px-5 pb-16">
        <div className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 flex items-center justify-center text-blue-700 dark:text-blue-400 mb-4">
              {isSetup ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {isSetup ? t.admin.setupTitle : t.admin.loginTitle}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isSetup ? t.admin.setupSubtitle : t.admin.loginSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {t.admin.email}
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {t.admin.password}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete={isSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isSetup ? 'Minimum 8 characters' : '••••••••'}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
              />
            </div>

            {isSetup && (
              <div className="space-y-1.5">
                <label htmlFor="admin-confirm-password" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {t.admin.confirmPassword}
                </label>
                <input
                  id="admin-confirm-password"
                  type="password"
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
                />
              </div>
            )}

            {error && (
              <p className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg px-3.5 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 text-sm font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? '...'
                : isSetup
                  ? t.admin.createAdmin
                  : t.admin.signIn}
            </button>
          </form>

          {isSetup && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed pt-2 border-t border-zinc-200 dark:border-zinc-800">
              {lang === 'am'
                ? 'የይለፍ ቃልዎ በሰርቨሩ ላይ በcryptographic hashing ተጠብቆ ይቀመጣል።'
                : 'Your password is hashed securely on the server with scrypt and locks setup once created. You can also configure ADMIN_EMAIL and ADMIN_PASSWORD environment secrets anytime.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
