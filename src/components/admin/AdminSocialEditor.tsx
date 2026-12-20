import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Language, SocialLink, SocialPlatform } from '../../types/portfolio';
import { safeHref } from '../../utils/url';
import { SOCIAL_PLATFORM_OPTIONS, SocialIcon } from '../SocialIcon';

interface AdminSocialEditorProps {
  socialLinks: SocialLink[];
  lang: Language;
  onChange: (next: SocialLink[]) => void;
}

export function AdminSocialEditor({
  socialLinks,
  lang,
  onChange,
}: AdminSocialEditorProps) {
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>('github');
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [error, setError] = useState('');

  const platformMeta =
    SOCIAL_PLATFORM_OPTIONS.find((p) => p.value === newPlatform) ??
    SOCIAL_PLATFORM_OPTIONS[0];

  const normalizeSocialUrl = (raw: string, platform: SocialPlatform): string => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    if (platform === 'email' && !trimmed.startsWith('mailto:') && trimmed.includes('@')) {
      return `mailto:${trimmed}`;
    }
    if (platform === 'phone' && !trimmed.startsWith('tel:')) {
      return `tel:${trimmed.replace(/\s+/g, '')}`;
    }
    if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed) || trimmed.startsWith('/')) {
      return trimmed;
    }
    if (trimmed.includes('.')) {
      return `https://${trimmed}`;
    }
    return trimmed;
  };

  const handleAdd = () => {
    setError('');
    const candidate = normalizeSocialUrl(newUrl, newPlatform);
    if (!candidate) {
      setError(
        lang === 'am' ? 'እባክዎ ትክክለኛ ማገናኛ (URL) ያስገቡ።' : 'Please enter a valid URL.',
      );
      return;
    }

    if (!safeHref(candidate)) {
      setError(
        lang === 'am'
          ? 'URL በ https://, http://, mailto:, ወይም tel: መጀመር አለበት።'
          : 'URL must start with https://, http://, mailto:, or tel:.',
      );
      return;
    }

    const nextItem: SocialLink = {
      id: `social-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      platform: newPlatform,
      label: newLabel.trim() || platformMeta.label,
      url: candidate,
      enabled: true,
    };
    onChange([...socialLinks, nextItem]);
    setNewLabel('');
    setNewUrl('');
  };

  const handleRemove = (id: string) => {
    onChange(socialLinks.filter((s) => s.id !== id));
  };

  const handleToggle = (id: string) => {
    onChange(
      socialLinks.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  const handleUpdate = (id: string, patch: Partial<SocialLink>) => {
    onChange(
      socialLinks.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    );
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= socialLinks.length) return;
    const copy = [...socialLinks];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  return (
    <div className="space-y-8">
      {/* Add New Social Link Card */}
      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5">
        <div>
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
            {lang === 'am' ? 'አዲስ ማህበራዊ ገጽ ጨምር' : 'Add New Social Media Link'}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            {lang === 'am'
              ? 'GitHub፣ Telegram፣ LinkedIn፣ YouTube ወይም ማንኛውንም ሌላ ማገናኛ ጨምረው በFooter ላይ በቀጥታ ያሳዩ።'
              : 'Add GitHub, Telegram, LinkedIn, YouTube, X, Instagram, or any custom link. Changes appear live in the footer and hero.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              {lang === 'am' ? 'መድረክ' : 'Platform'}
            </label>
            <select
              value={newPlatform}
              onChange={(e) => setNewPlatform(e.target.value as SocialPlatform)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            >
              {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              {lang === 'am' ? 'የሚታይ ስም' : 'Display Label'}
            </label>
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder={platformMeta.label}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              URL
            </label>
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder={platformMeta.placeholder}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="sm:col-span-2 flex items-end">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {lang === 'am' ? 'ጨምር' : 'Add'}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>

      {/* Existing Links List */}
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
            {lang === 'am' ? 'የተመዘገቡ ማህበራዊ ገጾች' : 'Active Footer & Hero Social Links'}
          </h3>
          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            {socialLinks.length}
          </span>
        </div>

        {socialLinks.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">
            {lang === 'am'
              ? 'እስካሁን ምንም ማህበራዊ ገጽ አልተጨመረም። ከላይ ያለውን ቅጽ ይጠቀሙ።'
              : 'No social links added yet. Use the form above to add GitHub, Telegram, LinkedIn, or any custom link.'}
          </div>
        ) : (
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {socialLinks.map((link, index) => (
              <div
                key={link.id}
                className={`p-4 sm:px-6 flex flex-col lg:flex-row lg:items-center gap-4 ${
                  link.enabled ? '' : 'opacity-60 bg-zinc-50 dark:bg-zinc-950/50'
                }`}
              >
                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                    <SocialIcon platform={link.platform} className="w-4 h-4" />
                  </div>
                  <select
                    value={link.platform}
                    onChange={(e) =>
                      handleUpdate(link.id, { platform: e.target.value as SocialPlatform })
                    }
                    className="px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200"
                    aria-label="Platform"
                  >
                    {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) => handleUpdate(link.id, { label: e.target.value })}
                    placeholder="Label"
                    className="px-3 py-1.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
                  />
                  <div className="space-y-1">
                    <input
                      type="text"
                      value={link.url}
                      onChange={(e) => handleUpdate(link.id, { url: e.target.value })}
                      onBlur={() => {
                        const normalized = normalizeSocialUrl(link.url, link.platform);
                        if (normalized !== link.url) {
                          handleUpdate(link.id, { url: normalized });
                        }
                      }}
                      placeholder="https://..."
                      className={`w-full px-3 py-1.5 text-sm font-mono rounded-lg border bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 ${
                        safeHref(link.url)
                          ? 'border-zinc-300 dark:border-zinc-700'
                          : 'border-red-400 dark:border-red-700'
                      }`}
                    />
                    {!safeHref(link.url) && (
                      <p className="text-[11px] text-red-600 dark:text-red-400">
                        {lang === 'am'
                          ? 'ልክ ያልሆነ URL — ከመቀመጡ በፊት https:// ይጨምሩ።'
                          : 'Invalid URL — start with https://, mailto:, or tel:.'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMove(index, -1)}
                    disabled={index === 0}
                    title="Move up"
                    className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(index, 1)}
                    disabled={index === socialLinks.length - 1}
                    title="Move down"
                    className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggle(link.id)}
                    title={link.enabled ? 'Hide link' : 'Show link'}
                    className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    {link.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(link.id)}
                    title="Remove link"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">
                      {lang === 'am' ? 'አስወግድ' : 'Remove'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Live Footer Preview */}
      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-3">
        <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {lang === 'am' ? 'የFooter ቅድመ-እይታ' : 'Live Footer Preview'}
        </div>
        <div className="flex flex-wrap gap-2.5">
          {socialLinks.filter((l) => l.enabled && safeHref(l.url)).map((link) => (
            <span
              key={link.id}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              <SocialIcon platform={link.platform} className="w-3.5 h-3.5" />
              <span>{link.label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
