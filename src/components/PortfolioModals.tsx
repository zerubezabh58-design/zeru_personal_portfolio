import { Award, Download, ExternalLink, FileText, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import { UI_TEXT, categoryLabel } from '../data/translations';
import type {
  BlogPost,
  CertificateItem,
  Language,
  ProjectItem,
  ResumeInfo,
} from '../types/portfolio';
import { formatDisplayDate, pickLang, safeHref } from '../utils/url';
import { SmartImage } from './SmartImage';

interface ModalShellProps {
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  onClose,
  title,
  closeLabel,
  children,
  maxWidthClass = 'max-w-3xl',
}: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-zinc-900/95 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
          <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100 truncate">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function ProjectModal({
  project,
  lang,
  onClose,
}: {
  project: ProjectItem;
  lang: Language;
  onClose: () => void;
}) {
  const t = UI_TEXT[lang];
  const github = safeHref(project.githubUrl);
  const demo = safeHref(project.liveDemoUrl);

  return (
    <ModalShell
      onClose={onClose}
      title={pickLang(project.title, lang)}
      closeLabel={t.actions.close}
    >
      <div className="space-y-6">
        <div className="aspect-[16/10] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
          <SmartImage
            src={project.imageUrl}
            alt={pickLang(project.title, lang)}
            fallbackLabel={pickLang(project.title, lang)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <span>
            {t.modals.category}:{' '}
            <strong className="font-medium text-zinc-900 dark:text-zinc-100">
              {categoryLabel(project.category, lang)}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {t.modals.year}:{' '}
            <strong className="font-medium text-zinc-900 dark:text-zinc-100">
              {project.year}
            </strong>
          </span>
        </div>

        <p className="text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-line">
          {pickLang(project.description, lang) || pickLang(project.summary, lang)}
        </p>

        {project.technologies.length > 0 && (
          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
              {t.modals.technologies}
            </div>
            <p className="text-sm font-mono text-zinc-800 dark:text-zinc-200">
              {project.technologies.join('  ·  ')}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" />
              {t.actions.liveDemo}
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              {t.actions.sourceCode}
            </a>
          )}
        </div>
      </div>
    </ModalShell>
  );
}

export function CertificateModal({
  certificate,
  lang,
  onClose,
}: {
  certificate: CertificateItem;
  lang: Language;
  onClose: () => void;
}) {
  const t = UI_TEXT[lang];
  const pdf = safeHref(certificate.pdfUrl);
  const verify = safeHref(certificate.verifyUrl);

  return (
    <ModalShell
      onClose={onClose}
      title={pickLang(certificate.title, lang)}
      closeLabel={t.actions.close}
    >
      <div className="space-y-6">
        {certificate.imageUrl ? (
          <div className="rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
            <SmartImage
              src={certificate.imageUrl}
              alt={pickLang(certificate.title, lang)}
              className="w-full max-h-[60vh] object-contain bg-zinc-50 dark:bg-zinc-950"
              fallbackLabel={pickLang(certificate.title, lang)}
            />
          </div>
        ) : (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-10 text-center space-y-3">
            <div className="mx-auto w-14 h-14 rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-700 dark:text-blue-400">
              <Award className="w-7 h-7" />
            </div>
            <h4 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              {pickLang(certificate.title, lang)}
            </h4>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {pickLang(certificate.organization, lang)} · {certificate.issueDate}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 max-w-md mx-auto pt-2">
              {t.modals.noPreviewNote}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-200 dark:border-zinc-800 text-sm">
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.modals.issuedBy}</div>
            <div className="font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
              {pickLang(certificate.organization, lang)}
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.modals.issueDate}</div>
            <div className="font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 tabular-nums">
              {certificate.issueDate}
            </div>
          </div>
          {certificate.credentialId && (
            <div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">{t.modals.credentialId}</div>
              <div className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100 mt-1">
                {certificate.credentialId}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {pdf && (
            <a
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              {t.actions.downloadPdf}
            </a>
          )}
          {verify && (
            <a
              href={verify}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              {t.actions.verifyCredential}
            </a>
          )}
        </div>
      </div>
    </ModalShell>
  );
}

export function BlogModal({
  post,
  lang,
  onClose,
}: {
  post: BlogPost;
  lang: Language;
  onClose: () => void;
}) {
  const t = UI_TEXT[lang];

  return (
    <ModalShell
      onClose={onClose}
      title={pickLang(post.title, lang)}
      closeLabel={t.actions.close}
      maxWidthClass="max-w-3xl"
    >
      <article className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{pickLang(post.category, lang)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{formatDisplayDate(post.publishedAt, lang)}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        {post.imageUrl && (
          <div className="aspect-[16/9] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
            <SmartImage
              src={post.imageUrl}
              alt={pickLang(post.title, lang)}
              fallbackLabel={pickLang(post.title, lang)}
            />
          </div>
        )}

        <p className="text-base font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">
          {pickLang(post.summary, lang)}
        </p>

        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-5 text-[15px] leading-[1.75] text-zinc-700 dark:text-zinc-300 whitespace-pre-line max-w-[68ch]">
          {pickLang(post.content, lang)}
        </div>
      </article>
    </ModalShell>
  );
}

export function ResumeModal({
  resume,
  lang,
  onClose,
}: {
  resume: ResumeInfo;
  lang: Language;
  onClose: () => void;
}) {
  const t = UI_TEXT[lang];
  const fileHref = safeHref(resume.fileUrl);

  return (
    <ModalShell
      onClose={onClose}
      title={pickLang(resume.title, lang)}
      closeLabel={t.actions.close}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {pickLang(resume.summary, lang)}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1 tabular-nums">
              {resume.fileName ? `${resume.fileName} · ` : ''}
              {formatDisplayDate(resume.updatedAt, lang)}
            </p>
          </div>
          {fileHref && (
            <a
              href={fileHref}
              download={resume.fileName || 'CV.pdf'}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              {t.actions.downloadPdf}
            </a>
          )}
        </div>

        {fileHref ? (
          <iframe
            src={fileHref}
            title={pickLang(resume.title, lang)}
            className="w-full h-[65vh] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950"
          />
        ) : (
          <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-12 text-center space-y-2">
            <FileText className="w-8 h-8 mx-auto text-zinc-400" />
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {t.modals.noFileUploaded}
            </p>
          </div>
        )}
      </div>
    </ModalShell>
  );
}
