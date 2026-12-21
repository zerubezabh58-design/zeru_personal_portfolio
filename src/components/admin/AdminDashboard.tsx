import {
  ArrowLeft,
  Award,
  Briefcase,
  Check,
  Code2,
  FileText,
  FolderGit2,
  Globe,
  Languages,
  LayoutDashboard,
  Link2,
  Loader2,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Moon,
  PenTool,
  Save,
  Settings,
  Sun,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { UI_TEXT } from '../../data/translations';
import {
  countMissingTranslations,
  translateMissingPortfolioFields,
} from '../../utils/translatePortfolio';
import type {
  AdminSection,
  ContactMessage,
  Language,
  PortfolioData,
} from '../../types/portfolio';
import {
  BlogEditor,
  CertificatesEditor,
  MessagesEditor,
  ProfileEditor,
  ProjectsEditor,
  ResumeEditor,
  ServicesEditor,
  SettingsEditor,
  SkillsEditor,
  TestimonialsEditor,
  TimelineEditor,
} from './AdminEditors';
import { AdminSocialEditor } from './AdminSocialEditor';

interface AdminDashboardProps {
  data: PortfolioData;
  token: string;
  adminEmail: string;
  envConfigured: boolean;
  lang: Language;
  onToggleLang: () => void;
  dark: boolean;
  onToggleDark: () => void;
  onBack: () => void;
  onLogout: () => void;
  onSessionExpired: () => void;
  onSaved: (updated: PortfolioData) => void;
  onEmailUpdated: (email: string) => void;
}

const SECTION_ITEMS: {
  id: AdminSection;
  labelEn: string;
  labelAm: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: 'overview', labelEn: 'Overview', labelAm: 'ማጠቃለያ', icon: LayoutDashboard },
  { id: 'profile', labelEn: 'Profile & Hero', labelAm: 'መገለጫ እና ፎቶ', icon: User },
  { id: 'social', labelEn: 'Social Links', labelAm: 'ማህበራዊ ገጾች', icon: Link2 },
  { id: 'resume', labelEn: 'CV / Resume', labelAm: 'CV / Resume', icon: FileText },
  { id: 'projects', labelEn: 'Projects', labelAm: 'ፕሮጀክቶች', icon: FolderGit2 },
  { id: 'skills', labelEn: 'Skills', labelAm: 'ክህሎቶች', icon: Code2 },
  { id: 'timeline', labelEn: 'Education & Work', labelAm: 'ትምህርት እና ልምድ', icon: Briefcase },
  { id: 'certificates', labelEn: 'Certificates', labelAm: 'ሰርተፊኬቶች', icon: Award },
  { id: 'services', labelEn: 'Services', labelAm: 'አገልግሎቶች', icon: Wrench },
  { id: 'blog', labelEn: 'Blog Posts', labelAm: 'ብሎግ ጽሁፎች', icon: PenTool },
  { id: 'testimonials', labelEn: 'Testimonials', labelAm: 'ምስክርነቶች', icon: MessageSquareQuote },
  { id: 'messages', labelEn: 'Messages', labelAm: 'መልዕክቶች', icon: Mail },
  { id: 'settings', labelEn: 'Site Copy & Login', labelAm: 'ቅንብሮች እና መግቢያ', icon: Settings },
];

export function AdminDashboard({
  data,
  token,
  adminEmail,
  envConfigured,
  lang,
  onToggleLang,
  dark,
  onToggleDark,
  onBack,
  onLogout,
  onSessionExpired,
  onSaved,
  onEmailUpdated,
}: AdminDashboardProps) {
  const t = UI_TEXT[lang];
  const [section, setSection] = useState<AdminSection>('overview');
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<'idle' | 'saved' | 'error'>('idle');
  const [saveError, setSaveError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [bulkTranslating, setBulkTranslating] = useState<Language | null>(null);
  const [bulkNotice, setBulkNotice] = useState('');

  const missingAmCount = useMemo(() => countMissingTranslations(draft, 'am'), [draft]);
  const missingEnCount = useMemo(() => countMissingTranslations(draft, 'en'), [draft]);

  useEffect(() => {
    setDraft(data);
    setDirty(false);
  }, [data]);

  const fetchMessages = async () => {
    setLoadingMessages(true);
    try {
      const res = await fetch('/api/admin/messages', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        onSessionExpired();
        return;
      }
      if (res.ok) {
        const list = (await res.json()) as ContactMessage[];
        setMessages(list);
      }
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const unreadCount = messages.filter((m) => m.status === 'unread').length;

  const patchDraft = (patch: Partial<PortfolioData>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setDirty(true);
    setSaveFeedback('idle');
  };

  const handleSave = useCallback(async () => {
    setSaving(true);
    setSaveError('');
    setSaveFeedback('idle');
    try {
      const res = await fetch('/api/admin/portfolio', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(draft),
      });
      if (res.status === 401) {
        onSessionExpired();
        return;
      }
      const json = (await res.json()) as PortfolioData & { error?: string };
      if (!res.ok) {
        setSaveFeedback('error');
        setSaveError(json.error || 'Could not save changes.');
      } else {
        setDirty(false);
        setSaveFeedback('saved');
        onSaved(json);
      }
    } catch {
      setSaveFeedback('error');
      setSaveError('Network error while saving changes.');
    } finally {
      setSaving(false);
    }
  }, [draft, onSaved, onSessionExpired, token]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        if (section !== 'overview' && section !== 'messages' && dirty && !saving) {
          e.preventDefault();
          handleSave();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dirty, handleSave, saving, section]);

  const handleBulkTranslate = async (target: Language) => {
    setBulkNotice('');
    setBulkTranslating(target);
    try {
      const result = await translateMissingPortfolioFields(draft, target);
      if (result.error) {
        setBulkNotice(result.error);
      } else if (result.translatedCount > 0) {
        setDraft(result.updated);
        setDirty(true);
        setSaveFeedback('idle');
        setBulkNotice(
          target === 'am'
            ? `Translated ${result.translatedCount} missing fields into Amharic. Click Save Changes to publish.`
            : `Translated ${result.translatedCount} missing fields into English. Click Save Changes to publish.`,
        );
      } else {
        setBulkNotice(
          target === 'am'
            ? 'All Amharic fields are already complete.'
            : 'All English fields are already complete.',
        );
      }
    } finally {
      setBulkTranslating(null);
    }
  };

  const handleMessageStatus = async (id: string, status: ContactMessage['status']) => {
    const res = await fetch(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.status === 401) {
      onSessionExpired();
      return;
    }
    if (res.ok) {
      const updated = (await res.json()) as ContactMessage;
      setMessages((prev) => prev.map((m) => (m.id === id ? updated : m)));
    }
  };

  const handleMessageDelete = async (id: string) => {
    const res = await fetch(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      onSessionExpired();
      return;
    }
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const handleMessageReply = async (
    id: string,
    subject: string,
    message: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    try {
      const res = await fetch(
        `/api/admin/messages/${encodeURIComponent(id)}/reply`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ subject, message }),
        },
      );
      if (res.status === 401) {
        onSessionExpired();
        return { ok: false, error: 'Session expired. Please sign in again.' };
      }
      const data = (await res.json().catch(() => null)) as {
        message?: ContactMessage;
        error?: string;
      } | null;
      if (!res.ok || !data?.message) {
        return {
          ok: false,
          error: data?.error || 'Failed to send email.',
        };
      }
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? data.message! : m)),
      );
      return { ok: true };
    } catch {
      return { ok: false, error: 'Network error while sending email.' };
    }
  };

  const activeMeta =
    SECTION_ITEMS.find((s) => s.id === section) ?? SECTION_ITEMS[0];

  const isDataSection = section !== 'overview' && section !== 'messages';

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sticky top-0 h-screen">
        <div className="h-16 px-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <div className="font-display font-bold text-base text-zinc-950 dark:text-white leading-tight">
              {t.admin.title}
            </div>
            <div className="text-[11px] text-zinc-500 truncate max-w-[180px]">
              {adminEmail}
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {SECTION_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{lang === 'am' ? item.labelAm : item.labelEn}</span>
                </span>
                {item.id === 'messages' && unreadCount > 0 && (
                  <span className="font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 space-y-1">
          <button
            type="button"
            onClick={onBack}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.actions.backToPortfolio}
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            {t.actions.signOut}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-zinc-950/60"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] h-full bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <span className="font-display font-bold text-base">{t.admin.title}</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
              {SECTION_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSection(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium ${
                      active
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      {lang === 'am' ? item.labelAm : item.labelEn}
                    </span>
                    {item.id === 'messages' && unreadCount > 0 && (
                      <span className="font-mono text-xs text-blue-700 dark:text-blue-400 tabular-nums">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 space-y-1">
              <button
                type="button"
                onClick={onBack}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400"
              >
                <ArrowLeft className="w-4 h-4" />
                {t.actions.backToPortfolio}
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400"
              >
                <LogOut className="w-4 h-4" />
                {t.actions.signOut}
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 bg-white/95 dark:bg-zinc-900/95 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display text-lg font-bold text-zinc-950 dark:text-white truncate">
              {lang === 'am' ? activeMeta.labelAm : activeMeta.labelEn}
            </h1>
            {dirty && (
              <span className="hidden sm:inline text-xs font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap">
                · Unsaved edits
              </span>
            )}
            {saveFeedback === 'saved' && !dirty && (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                <Check className="w-3.5 h-3.5" />
                {t.admin.saved}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.actions.switchLang}</span>
            </button>
            <button
              type="button"
              onClick={onToggleDark}
              className="p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            {isDataSection && (
              <button
                type="button"
                disabled={saving || !dirty}
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap cursor-pointer disabled:opacity-45"
              >
                <Save className="w-3.5 h-3.5" />
                {saving ? t.admin.saving : t.admin.saveChanges}
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-5xl w-full mx-auto space-y-6">
          {saveFeedback === 'error' && saveError && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-sm text-red-700 dark:text-red-400">
              {saveError}
            </div>
          )}

          {section === 'overview' && (
            <div className="space-y-8">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
                  {t.admin.title}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {t.admin.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: lang === 'am' ? 'ፕሮጀክቶች' : 'Projects', val: draft.projects.length, target: 'projects' as AdminSection },
                  { label: lang === 'am' ? 'ክህሎቶች' : 'Skills', val: draft.skills.length, target: 'skills' as AdminSection },
                  { label: lang === 'am' ? 'ማህበራዊ ገጾች' : 'Social Links', val: draft.socialLinks.length, target: 'social' as AdminSection },
                  { label: lang === 'am' ? 'ያልተነበቡ መልዕክቶች' : 'Unread Messages', val: unreadCount, target: 'messages' as AdminSection },
                ].map((kpi) => (
                  <button
                    key={kpi.label}
                    type="button"
                    onClick={() => setSection(kpi.target)}
                    className="text-left p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-300 dark:hover:border-blue-800 transition-colors cursor-pointer"
                  >
                    <div className="font-display text-3xl font-bold text-zinc-950 dark:text-white tabular-nums">
                      {kpi.val}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      {kpi.label}
                    </div>
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-800">
                {[
                  {
                    section: 'profile' as AdminSection,
                    title: lang === 'am' ? 'የፕሮፋይል ፎቶ እና መግለጫ' : 'Edit Profile Photo, Bio & Headline',
                    desc: lang === 'am' ? 'ስም፣ ፎቶ፣ አድራሻ እና የመግቢያ ጽሁፎችን ያዘምኑ።' : 'Upload a portrait and update your English & Amharic intro without touching code.',
                  },
                  {
                    section: 'social' as AdminSection,
                    title: lang === 'am' ? 'የFooter ማህበራዊ ገጾችን ያክሉ / ያስወግዱ' : 'Add or Remove Footer Social Links',
                    desc: lang === 'am' ? 'GitHub፣ Telegram፣ LinkedIn ወይም ማንኛውንም ማገናኛ ይጨምሩ።' : 'Manage GitHub, LinkedIn, Telegram, YouTube, X, or custom links live.',
                  },
                  {
                    section: 'resume' as AdminSection,
                    title: lang === 'am' ? 'CV / Resume PDF ይጫኑ' : 'Upload or Replace Your CV PDF',
                    desc: draft.resume.fileName
                      ? `${draft.resume.fileName}`
                      : lang === 'am'
                        ? 'እስካሁን CV PDF አልተጫነም።'
                        : 'Upload a PDF resume so visitors can preview and download it directly.',
                  },
                ].map((row) => (
                  <button
                    key={row.section}
                    type="button"
                    onClick={() => setSection(row.section)}
                    className="w-full text-left px-6 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                        {row.title}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {row.desc}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-blue-700 dark:text-blue-400 shrink-0">
                      {t.admin.edit} →
                    </span>
                  </button>
                ))}
              </div>

              {/* Bulk Bilingual Auto-Translation Tool */}
              <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-white flex items-center gap-2">
                      <Languages className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                      {lang === 'am'
                        ? 'የጎደሉ የቋንቋ ትርጉሞችን በአንድ ጊዜ ይሙሉ'
                        : 'Bilingual Translation Status (EN / አማርኛ)'}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="tabular-nums">{missingAmCount}</span> missing Amharic ·{' '}
                      <span className="tabular-nums">{missingEnCount}</span> missing English
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={bulkTranslating !== null || missingAmCount === 0}
                      onClick={() => handleBulkTranslate('am')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white disabled:opacity-45 cursor-pointer"
                    >
                      {bulkTranslating === 'am' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      {t.admin.autoTranslateAm}
                    </button>
                    <button
                      type="button"
                      disabled={bulkTranslating !== null || missingEnCount === 0}
                      onClick={() => handleBulkTranslate('en')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-45 cursor-pointer"
                    >
                      {bulkTranslating === 'en' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      {t.admin.autoTranslateEn}
                    </button>
                    {dirty && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={handleSave}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        {saving ? t.admin.saving : t.admin.saveChanges}
                      </button>
                    )}
                  </div>
                </div>
                {bulkNotice && (
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5">
                    {bulkNotice}
                  </p>
                )}
              </div>
            </div>
          )}

          {section === 'profile' && (
            <ProfileEditor data={draft} token={token} lang={lang} onChange={patchDraft} />
          )}
          {section === 'social' && (
            <AdminSocialEditor
              socialLinks={draft.socialLinks}
              lang={lang}
              onChange={(socialLinks) => patchDraft({ socialLinks })}
            />
          )}
          {section === 'resume' && (
            <ResumeEditor data={draft} token={token} lang={lang} onChange={patchDraft} />
          )}
          {section === 'projects' && (
            <ProjectsEditor
              projects={draft.projects}
              token={token}
              lang={lang}
              onChange={(projects) => patchDraft({ projects })}
            />
          )}
          {section === 'skills' && (
            <SkillsEditor
              skills={draft.skills}
              token={token}
              lang={lang}
              onChange={(skills) => patchDraft({ skills })}
            />
          )}
          {section === 'timeline' && (
            <TimelineEditor
              timeline={draft.timeline}
              lang={lang}
              onChange={(timeline) => patchDraft({ timeline })}
            />
          )}
          {section === 'certificates' && (
            <CertificatesEditor
              certificates={draft.certificates}
              token={token}
              lang={lang}
              onChange={(certificates) => patchDraft({ certificates })}
            />
          )}
          {section === 'services' && (
            <ServicesEditor
              services={draft.services}
              lang={lang}
              onChange={(services) => patchDraft({ services })}
            />
          )}
          {section === 'blog' && (
            <BlogEditor
              blog={draft.blog}
              token={token}
              lang={lang}
              onChange={(blog) => patchDraft({ blog })}
            />
          )}
          {section === 'testimonials' && (
            <TestimonialsEditor
              testimonials={draft.testimonials}
              token={token}
              lang={lang}
              onChange={(testimonials) => patchDraft({ testimonials })}
            />
          )}
          {section === 'messages' && (
            <div className="space-y-4">
              {loadingMessages ? (
                <p className="text-sm text-zinc-500">Loading messages...</p>
              ) : (
                <MessagesEditor
                  messages={messages}
                  lang={lang}
                  onUpdateStatus={handleMessageStatus}
                  onDelete={handleMessageDelete}
                  onReply={handleMessageReply}
                />
              )}
            </div>
          )}
          {section === 'settings' && (
            <SettingsEditor
              data={draft}
              token={token}
              adminEmail={adminEmail}
              envConfigured={envConfigured}
              lang={lang}
              onChange={patchDraft}
              onEmailUpdated={onEmailUpdated}
            />
          )}

          {/* Sticky bottom save confirmation bar when dirty */}
          {isDataSection && dirty && (
            <div className="sticky bottom-4 flex items-center justify-between gap-4 px-5 py-3 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-xl">
              <span className="text-xs font-medium">
                {lang === 'am' ? 'ያልተቀመጡ ለውጦች አሉ።' : 'You have unsaved changes.'}
              </span>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {saving ? t.admin.saving : t.admin.saveChanges}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
