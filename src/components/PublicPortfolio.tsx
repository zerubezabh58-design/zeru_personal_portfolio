import {
  ArrowUpRight,
  Award,
  Check,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Lock,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sun,
  X,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { UI_TEXT, categoryLabel } from '../data/translations';
import type {
  BlogPost,
  CertificateItem,
  Language,
  PortfolioData,
  ProjectItem,
} from '../types/portfolio';
import { formatDisplayDate, pickLang, safeHref } from '../utils/url';
import {
  BlogModal,
  CertificateModal,
  ProjectModal,
  ResumeModal,
} from './PortfolioModals';
import { SmartImage } from './SmartImage';
import { SocialIcon } from './SocialIcon';

interface PublicPortfolioProps {
  data: PortfolioData;
  lang: Language;
  onToggleLang: () => void;
  isTranslating: boolean;
  dark: boolean;
  onToggleDark: () => void;
  onOpenAdmin: () => void;
  isAdminAuthenticated: boolean;
}

const PROJECT_FILTER_KEYS = ['All', 'Full Stack', 'Backend API', 'Frontend', 'CMS & Tools'] as const;

export function PublicPortfolio({
  data,
  lang,
  onToggleLang,
  isTranslating,
  dark,
  onToggleDark,
  onOpenAdmin,
  isAdminAuthenticated,
}: PublicPortfolioProps) {
  const t = UI_TEXT[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  const enabledSocialLinks = useMemo(
    () => data.socialLinks.filter((s) => s.enabled && safeHref(s.url)),
    [data.socialLinks],
  );

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return data.projects;
    return data.projects.filter((p) => p.category === projectFilter);
  }, [data.projects, projectFilter]);

  const publishedBlog = useMemo(
    () => data.blog.filter((b) => b.published),
    [data.blog],
  );

  const skillGroups = useMemo(() => {
    const order = ['Backend', 'Frontend', 'Database', 'Tools & DevOps'] as const;
    return order
      .map((cat) => ({
        category: cat,
        items: data.skills.filter((s) => s.category === cat),
      }))
      .filter((g) => g.items.length > 0);
  }, [data.skills]);

  const educationItems = useMemo(
    () => data.timeline.filter((item) => item.type === 'education'),
    [data.timeline],
  );
  const experienceItems = useMemo(
    () => data.timeline.filter((item) => item.type === 'experience'),
    [data.timeline],
  );

  const handleCvAction = () => {
    const fileUrl = safeHref(data.resume.fileUrl);
    if (fileUrl) {
      setResumeOpen(true);
    } else {
      setResumeOpen(true);
    }
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setContactError('');
    setContactSuccess(false);
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          subject: senderSubject,
          message: senderMessage,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setContactError(json.error || t.contact.errorFallback);
      } else {
        setContactSuccess(true);
        setSenderName('');
        setSenderEmail('');
        setSenderSubject('');
        setSenderMessage('');
      }
    } catch {
      setContactError(t.contact.errorFallback);
    } finally {
      setSending(false);
    }
  };

  const navLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
    { href: '#blog', label: t.nav.blog },
    { href: '#contact', label: t.nav.contact },
  ];

  const marqueeItems =
    lang === 'am'
      ? ['Django REST APIs', 'ሙሉ-ስታክ ልማት', 'ብጁ CMS ዳሽቦርድ', 'PostgreSQL እና SQLite', 'እንግሊዝኛ እና አማርኛ']
      : ['Django REST APIs', 'Full-Stack Architecture', 'Custom Admin CMS', 'PostgreSQL & SQLite', 'Bilingual EN / አማርኛ'];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200">
      {/* Header: strict 3-zone contract */}
      <header className="sticky top-0 z-40 h-16 bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 whitespace-nowrap shrink-0"
          >
            {data.profile.wordmark || pickLang(data.profile.name, lang)}
          </a>

          {/* Zone 2: 5 clean single-line text links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-blue-700 dark:after:bg-blue-400 after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language + Theme + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              disabled={isTranslating}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              aria-label="Switch language between English and Amharic"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isTranslating ? t.actions.translating : t.actions.switchLang}</span>
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={dark ? t.actions.lightMode : t.actions.darkMode}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800/80 transition-colors shrink-0 cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.hireMe}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 space-y-1 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-blue-400"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white py-2"
              >
                <Lock className="w-3.5 h-3.5" />
                {isAdminAuthenticated ? t.nav.adminCms : t.footer.adminAccess}
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 text-white"
              >
                {t.nav.hireMe}
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero: Split-screen with matched height + metrics strip below */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  {pickLang(data.profile.kicker, lang)}
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08]"
                  style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.65rem)', textWrap: 'balance' }}
                >
                  {pickLang(data.profile.headline, lang)}
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-[60ch]">
                  {pickLang(data.profile.bio, lang)}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap"
                  >
                    {pickLang(data.siteCopy.heroPrimaryCta, lang)}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCvAction}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    {pickLang(data.siteCopy.heroSecondaryCta, lang)}
                  </button>
                </div>
              </div>

              {/* Dynamic Social Row + Name signature */}
              <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {pickLang(data.profile.name, lang)}
                  </span>
                  <span className="mx-2 text-zinc-400" aria-hidden="true">·</span>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    {pickLang(data.profile.title, lang)}
                  </span>
                </div>

                {enabledSocialLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    {enabledSocialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={safeHref(social.url)}
                        target={social.url.startsWith('mailto:') || social.url.startsWith('tel:') ? undefined : '_blank'}
                        rel={social.url.startsWith('mailto:') || social.url.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                        aria-label={social.label}
                        title={social.label}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-800 transition-colors"
                      >
                        <SocialIcon platform={social.platform} className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-900">
                <SmartImage
                  src={data.profile.photoUrl}
                  alt={pickLang(data.profile.name, lang)}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={pickLang(data.profile.name, lang)}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/25 to-transparent p-5">
                  <p className="text-xs font-medium text-zinc-100">
                    {pickLang(data.profile.availability, lang)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column metric strip directly below hero split */}
          {data.stats.length > 0 && (
            <div className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {data.stats.slice(0, 4).map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                    {pickLang(stat.label, lang)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Subtle editorial marquee divider */}
        <div
          className="border-y border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 py-3.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="flex w-max animate-portfolio-marquee gap-10 text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
                <span>{item}</span>
                <span className="text-blue-700/60 dark:text-blue-400/60">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* About & Skills */}
        <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {t.sections.aboutLabel}
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.sections.aboutHeading}
              </h2>
              <div className="space-y-4 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                <p>{pickLang(data.profile.about, lang)}</p>
                {pickLang(data.profile.aboutSecondary, lang) && (
                  <p>{pickLang(data.profile.aboutSecondary, lang)}</p>
                )}
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>{pickLang(data.profile.location, lang)}</span>
                </div>
                {data.profile.email && (
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                    <a
                      href={`mailto:${data.profile.email}`}
                      className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                    >
                      {data.profile.email}
                    </a>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {t.sections.skillsHeading}
                </h3>
                <span className="text-xs font-mono text-zinc-500 tabular-nums">
                  {data.skills.length}
                </span>
              </div>

              {skillGroups.length === 0 ? (
                <p className="text-sm text-zinc-500">{t.empty.skills}</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                  {skillGroups.map((group) => (
                    <div key={group.category} className="space-y-4">
                      <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        {categoryLabel(group.category, lang)}
                      </h4>
                      <div className="space-y-3.5">
                        {group.items.map((skill) => (
                          <div key={skill.id} className="space-y-1.5">
                            <div className="flex items-center justify-between gap-3 text-sm">
                              <span className="inline-flex items-center gap-2 font-medium text-zinc-900 dark:text-zinc-100 truncate">
                                {skill.iconUrl && (
                                  <img
                                    src={safeHref(skill.iconUrl)}
                                    alt=""
                                    className="w-4 h-4 object-contain rounded-sm shrink-0"
                                    referrerPolicy="no-referrer"
                                  />
                                )}
                                <span className="truncate">{skill.name}</span>
                              </span>
                              <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-all duration-300"
                                style={{ width: `${skill.level}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/35 py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {t.sections.projectsLabel}
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {t.sections.projectsHeading}
                </h2>
                <p className="text-[15px] text-zinc-600 dark:text-zinc-400">
                  {t.sections.projectsSub}
                </p>
              </div>

              {/* Interactive segmented filter tabs */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-x-auto no-scrollbar max-w-full"
                role="tablist"
                aria-label="Filter projects by category"
              >
                {PROJECT_FILTER_KEYS.map((cat) => {
                  const active = projectFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProjectFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {categoryLabel(cat, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl text-sm text-zinc-500">
                {t.empty.projects}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProjects.map((project, idx) => {
                  const github = safeHref(project.githubUrl);
                  const demo = safeHref(project.liveDemoUrl);
                  const isWide = projectFilter === 'All' && idx === 0 && filteredProjects.length >= 3;
                  return (
                    <article
                      key={project.id}
                      className={`group flex flex-col rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 ${
                        isWide ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className={`block w-full overflow-hidden bg-zinc-200 dark:bg-zinc-900 cursor-pointer ${
                          isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        }`}
                      >
                        <SmartImage
                          src={project.imageUrl}
                          alt={pickLang(project.title, lang)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          fallbackLabel={pickLang(project.title, lang)}
                        />
                      </button>

                      <div className="flex-1 flex flex-col justify-between p-6 gap-5">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                            <span>{categoryLabel(project.category, lang)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>

                          <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white tracking-tight">
                            <button
                              type="button"
                              onClick={() => setActiveProject(project)}
                              className="text-left hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
                            >
                              {pickLang(project.title, lang)}
                            </button>
                          </h3>

                          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {pickLang(project.summary, lang)}
                          </p>
                        </div>

                        <div className="space-y-4">
                          {project.technologies.length > 0 && (
                            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 truncate">
                              {project.technologies.join(' · ')}
                            </p>
                          )}
                          <div className="flex items-center justify-between gap-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs font-medium">
                            <button
                              type="button"
                              onClick={() => setActiveProject(project)}
                              className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                              {t.actions.viewProject}
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                            <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400">
                              {github && (
                                <a
                                  href={github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                                >
                                  <Github className="w-3.5 h-3.5" />
                                  {t.actions.sourceCode}
                                </a>
                              )}
                              {demo && (
                                <a
                                  href={demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  {t.actions.liveDemo}
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Services: Clean editorial numbered rows */}
        {data.services.length > 0 && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="space-y-3 max-w-xl mb-12">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {t.sections.servicesLabel}
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                {t.sections.servicesHeading}
              </h2>
            </div>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {data.services.map((service, index) => (
                <div
                  key={service.id}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 tabular-nums shrink-0">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white">
                      {pickLang(service.title, lang)}
                    </h3>
                  </div>
                  <p className="md:col-span-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {pickLang(service.description, lang)}
                  </p>
                  <div className="md:col-span-2 md:text-right text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {pickLang(service.deliverable, lang)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Experience Timeline */}
        <section
          id="experience"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/35 py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {t.sections.timelineLabel}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {t.sections.timelineHeading}
              </h2>
            </div>

            {data.timeline.length === 0 ? (
              <p className="text-sm text-zinc-500">{t.empty.timeline}</p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                {/* Experience */}
                <div className="space-y-6">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    {t.sections.experienceTitle}
                  </h3>
                  <div className="space-y-8">
                    {experienceItems.map((item) => (
                      <div key={item.id} className="space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                            {pickLang(item.title, lang)}
                          </h4>
                          <span className="font-mono text-xs text-zinc-500 tabular-nums">
                            {item.start} – {item.end}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                          {pickLang(item.organization, lang)}
                          {pickLang(item.location, lang) && (
                            <span className="text-zinc-500 dark:text-zinc-400 font-normal">
                              {' · '}
                              {pickLang(item.location, lang)}
                            </span>
                          )}
                        </p>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {pickLang(item.description, lang)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="space-y-6">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    {t.sections.educationTitle}
                  </h3>
                  <div className="space-y-8">
                    {educationItems.map((item) => (
                      <div key={item.id} className="space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                            {pickLang(item.title, lang)}
                          </h4>
                          <span className="font-mono text-xs text-zinc-500 tabular-nums">
                            {item.start} – {item.end}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                          {pickLang(item.organization, lang)}
                          {pickLang(item.location, lang) && (
                            <span className="text-zinc-500 dark:text-zinc-400 font-normal">
                              {' · '}
                              {pickLang(item.location, lang)}
                            </span>
                          )}
                        </p>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {pickLang(item.description, lang)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Certificates */}
        <section id="certificates" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {t.sections.certificatesLabel}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {t.sections.certificatesHeading}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleCvAction}
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline self-start sm:self-auto cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              {t.actions.viewCv}
            </button>
          </div>

          {data.certificates.length === 0 ? (
            <p className="text-sm text-zinc-500">{t.empty.certificates}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors gap-5"
                >
                  <div className="space-y-4">
                    {cert.imageUrl ? (
                      <div className="aspect-[16/10] rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                        <SmartImage
                          src={cert.imageUrl}
                          alt={pickLang(cert.title, lang)}
                          fallbackLabel={pickLang(cert.title, lang)}
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-lg border border-blue-200 dark:border-blue-900/80 bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-700 dark:text-blue-400">
                        <Award className="w-5 h-5" />
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span>{pickLang(cert.organization, lang)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{cert.issueDate}</span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-950 dark:text-white leading-snug">
                        {pickLang(cert.title, lang)}
                      </h3>
                      {cert.credentialId && (
                        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                          {cert.credentialId}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCertificate(cert)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline self-start cursor-pointer"
                  >
                    {t.actions.viewCertificate}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Blog / Articles */}
        <section
          id="blog"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/35 py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {t.sections.blogLabel}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {t.sections.blogHeading}
              </h2>
            </div>

            {publishedBlog.length === 0 ? (
              <p className="text-sm text-zinc-500">{t.empty.blog}</p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {publishedBlog.map((post, idx) => (
                  <article
                    key={post.id}
                    className={`group rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 grid grid-cols-1 ${
                      idx === 0 && publishedBlog.length === 1
                        ? 'lg:col-span-2 md:grid-cols-12'
                        : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className={`block w-full overflow-hidden bg-zinc-200 dark:bg-zinc-900 cursor-pointer ${
                        idx === 0 && publishedBlog.length === 1
                          ? 'md:col-span-6 aspect-[16/10] md:aspect-auto md:h-full'
                          : 'aspect-[16/9]'
                      }`}
                    >
                      <SmartImage
                        src={post.imageUrl}
                        alt={pickLang(post.title, lang)}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackLabel={pickLang(post.title, lang)}
                      />
                    </button>

                    <div
                      className={`p-6 sm:p-8 flex flex-col justify-between gap-5 ${
                        idx === 0 && publishedBlog.length === 1 ? 'md:col-span-6' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span>{pickLang(post.category, lang)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatDisplayDate(post.publishedAt, lang)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-white leading-snug">
                          <button
                            type="button"
                            onClick={() => setActivePost(post)}
                            className="text-left hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
                          >
                            {pickLang(post.title, lang)}
                          </button>
                        </h3>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {pickLang(post.summary, lang)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline self-start cursor-pointer"
                      >
                        {t.actions.readArticle}
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Testimonials */}
        {data.testimonials.length > 0 && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {t.sections.testimonialsLabel}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {t.sections.testimonialsHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex flex-col justify-between gap-6"
                >
                  <blockquote className="text-base leading-relaxed text-zinc-800 dark:text-zinc-200">
                    “{pickLang(item.quote, lang)}”
                  </blockquote>
                  <figcaption className="flex items-center gap-3.5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    {item.avatarUrl ? (
                      <img
                        src={safeHref(item.avatarUrl)}
                        alt={item.author}
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center text-xs font-semibold shrink-0">
                        {item.author
                          .split(' ')
                          .map((p) => p[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                    )}
                    <div className="text-sm">
                      <div className="font-semibold text-zinc-950 dark:text-white">{item.author}</div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {pickLang(item.role, lang)}
                        {pickLang(item.organization, lang) && ` · ${pickLang(item.organization, lang)}`}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/35 py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                  {t.sections.contactLabel}
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {pickLang(data.siteCopy.contactHeading, lang)}
                </h2>
                <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pickLang(data.siteCopy.contactLead, lang)}
                </p>
              </div>

              <div className="space-y-4 text-sm border-t border-zinc-200 dark:border-zinc-800 pt-6">
                {data.profile.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-700 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {t.contact.emailDirect}
                      </div>
                      <a
                        href={`mailto:${data.profile.email}`}
                        className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-700 dark:hover:text-blue-400"
                      >
                        {data.profile.email}
                      </a>
                    </div>
                  </div>
                )}

                {data.profile.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-blue-700 dark:text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        {t.contact.phoneDirect}
                      </div>
                      <a
                        href={`tel:${data.profile.phone.replace(/\s+/g, '')}`}
                        className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-700 dark:hover:text-blue-400 tabular-nums"
                      >
                        {data.profile.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-700 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.contact.locationDirect}
                    </div>
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">
                      {pickLang(data.profile.location, lang)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={senderSubject}
                    onChange={(e) => setSenderSubject(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 resize-y"
                  />
                </div>

                {contactError && (
                  <p className="text-sm text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg px-4 py-2.5">
                    {contactError}
                  </p>
                )}

                {contactSuccess && (
                  <div className="flex items-start gap-2.5 text-sm text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-lg px-4 py-3">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold">{t.contact.successTitle}</div>
                      <p className="text-xs opacity-90 mt-0.5">{t.contact.successBody}</p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {sending ? t.actions.sending : t.actions.sendMessage}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Admin-managed Dynamic Social Media Links */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200 dark:border-zinc-800">
            <div className="md:col-span-5 space-y-3">
              <div className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                {data.profile.wordmark || pickLang(data.profile.name, lang)}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
                {pickLang(data.siteCopy.footerTagline, lang)}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {t.sections.quickLinks}
              </h3>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {t.sections.connectTitle}
              </h3>
              {enabledSocialLinks.length === 0 ? (
                <p className="text-sm text-zinc-500">{t.empty.social}</p>
              ) : (
                <ul className="flex flex-wrap gap-2.5">
                  {enabledSocialLinks.map((social) => (
                    <li key={social.id}>
                      <a
                        href={safeHref(social.url)}
                        target={social.url.startsWith('mailto:') || social.url.startsWith('tel:') ? undefined : '_blank'}
                        rel={social.url.startsWith('mailto:') || social.url.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-800 transition-colors"
                      >
                        <SocialIcon platform={social.platform} className="w-3.5 h-3.5" />
                        <span>{social.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            <p>
              © <span className="tabular-nums">{new Date().getFullYear()}</span>{' '}
              {pickLang(data.siteCopy.copyrightText, lang)}. {t.footer.allRights}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onToggleLang}
                disabled={isTranslating}
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'አማርኛ (Amharic)' : 'English'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer font-medium"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{isAdminAuthenticated ? t.nav.adminCms : t.footer.adminAccess}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Lightbox & Reader Modals */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          lang={lang}
          onClose={() => setActiveProject(null)}
        />
      )}
      {activeCertificate && (
        <CertificateModal
          certificate={activeCertificate}
          lang={lang}
          onClose={() => setActiveCertificate(null)}
        />
      )}
      {activePost && (
        <BlogModal
          post={activePost}
          lang={lang}
          onClose={() => setActivePost(null)}
        />
      )}
      {resumeOpen && (
        <ResumeModal
          resume={data.resume}
          lang={lang}
          onClose={() => setResumeOpen(false)}
        />
      )}
    </div>
  );
}
