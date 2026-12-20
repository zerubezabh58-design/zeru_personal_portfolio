import { FileText, Languages, Loader2, Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { UI_TEXT } from '../../data/translations';
import type { Language, LocalizedText } from '../../types/portfolio';
import { fileToBase64, safeAssetSrc } from '../../utils/url';

export async function translateFields(
  texts: Record<string, string>,
  targetLang: Language,
): Promise<{ translations?: Record<string, string>; error?: string }> {
  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texts, targetLang }),
    });
    const json = (await res.json()) as {
      translations?: Record<string, string>;
      error?: string;
    };
    if (!res.ok) {
      return { error: json.error || 'Translation unavailable.' };
    }
    return { translations: json.translations ?? {} };
  } catch {
    return { error: 'Could not connect to translation endpoint.' };
  }
}

interface LocalizedInputProps {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  rows?: number;
  lang: Language;
  placeholderEn?: string;
  placeholderAm?: string;
}

export function LocalizedInput({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
  lang,
  placeholderEn,
  placeholderAm,
}: LocalizedInputProps) {
  const t = UI_TEXT[lang];
  const [translating, setTranslating] = useState(false);
  const [txError, setTxError] = useState('');

  const handleAutoTranslate = async (target: Language) => {
    setTxError('');
    const source = target === 'am' ? value.en : value.am;
    if (!source.trim()) return;
    setTranslating(true);
    const result = await translateFields({ field: source }, target);
    setTranslating(false);
    if (result.error) {
      setTxError(result.error);
      return;
    }
    const translated = result.translations?.field;
    if (translated) {
      onChange(
        target === 'am'
          ? { ...value, am: translated }
          : { ...value, en: translated },
      );
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{label}</span>
        <div className="flex items-center gap-3 text-[11px]">
          <button
            type="button"
            disabled={translating || !value.en.trim()}
            onClick={() => handleAutoTranslate('am')}
            className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 hover:underline disabled:opacity-40 cursor-pointer"
          >
            {translating ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Languages className="w-3 h-3" />
            )}
            {t.admin.autoTranslateAm}
          </button>
          <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">|</span>
          <button
            type="button"
            disabled={translating || !value.am.trim()}
            onClick={() => handleAutoTranslate('en')}
            className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:underline disabled:opacity-40 cursor-pointer"
          >
            {t.admin.autoTranslateEn}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] text-zinc-500 dark:text-zinc-400 mb-1">
            {t.admin.englishField}
          </label>
          {multiline ? (
            <textarea
              rows={rows}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              placeholder={placeholderEn}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 resize-y"
            />
          ) : (
            <input
              type="text"
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              placeholder={placeholderEn}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            />
          )}
        </div>

        <div>
          <label className="block text-[11px] text-zinc-500 dark:text-zinc-400 mb-1">
            {t.admin.amharicField}
          </label>
          {multiline ? (
            <textarea
              rows={rows}
              value={value.am}
              onChange={(e) => onChange({ ...value, am: e.target.value })}
              placeholder={placeholderAm}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 resize-y"
            />
          ) : (
            <input
              type="text"
              value={value.am}
              onChange={(e) => onChange({ ...value, am: e.target.value })}
              placeholder={placeholderAm}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            />
          )}
        </div>
      </div>

      {txError && (
        <p className="text-xs text-amber-700 dark:text-amber-400">{txError}</p>
      )}
    </div>
  );
}

interface FileUploadFieldProps {
  label: string;
  accept: 'image' | 'pdf';
  value: string;
  fileName?: string;
  token: string;
  lang: Language;
  onUploaded: (url: string, fileName: string) => void;
  onClear?: () => void;
}

export function FileUploadField({
  label,
  accept,
  value,
  fileName,
  token,
  lang,
  onUploaded,
  onClear,
}: FileUploadFieldProps) {
  const t = UI_TEXT[lang];
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (file: File | null) => {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const dataBase64 = await fileToBase64(file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          dataBase64,
          mimeType: file.type,
          fileName: file.name,
        }),
      });
      const json = (await res.json()) as {
        url?: string;
        fileName?: string;
        error?: string;
      };
      if (!res.ok || !json.url) {
        setError(json.error || 'Upload failed.');
      } else {
        onUploaded(json.url, json.fileName || file.name);
      }
    } catch {
      setError('Could not upload file. Please try again.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const validSrc = safeAssetSrc(value);

  return (
    <div className="space-y-2">
      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{label}</div>
      <div className="flex flex-wrap items-center gap-4">
        {accept === 'image' && validSrc && (
          <img
            src={validSrc}
            alt={label}
            className="w-16 h-16 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 shrink-0"
            referrerPolicy="no-referrer"
          />
        )}
        {accept === 'pdf' && validSrc && (
          <a
            href={validSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
          >
            <FileText className="w-4 h-4" />
            <span>{fileName || value.split('/').pop()}</span>
          </a>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={accept === 'image' ? 'image/png,image/jpeg,image/webp,image/gif' : 'application/pdf'}
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>
              {uploading
                ? t.admin.uploading
                : accept === 'pdf'
                  ? t.admin.uploadPdf
                  : t.admin.uploadImage}
            </span>
          </button>

          {validSrc && onClear && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.admin.remove}
            </button>
          )}
        </div>
      </div>
      {error && (
        <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}
