import {
  Check,
  Loader2,
  Mail,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { UI_TEXT } from '../../data/translations';
import type {
  BlogPost,
  CertificateItem,
  ContactMessage,
  Language,
  PortfolioData,
  ProjectItem,
  ServiceItem,
  SkillItem,
  TestimonialItem,
  TimelineItem,
} from '../../types/portfolio';
import { formatDisplayDate, pickLang } from '../../utils/url';
import { FileUploadField, LocalizedInput } from './AdminInputs';

// 1. Profile, Hero & Stats Editor
export function ProfileEditor({
  data,
  token,
  lang,
  onChange,
}: {
  data: PortfolioData;
  token: string;
  lang: Language;
  onChange: (patch: Partial<PortfolioData>) => void;
}) {
  const { profile, stats } = data;
  const updateProfile = (patch: Partial<PortfolioData['profile']>) =>
    onChange({ profile: { ...profile, ...patch } });

  return (
    <div className="space-y-8">
      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-6">
        <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
          {lang === 'am' ? 'መገለጫ እና ፎቶ' : 'Profile Photo & Identity'}
        </h3>

        <FileUploadField
          label={lang === 'am' ? 'የፕሮፋይል ፎቶ' : 'Profile Photo'}
          accept="image"
          value={profile.photoUrl}
          token={token}
          lang={lang}
          onUploaded={(url) => updateProfile({ photoUrl: url })}
          onClear={() => updateProfile({ photoUrl: '' })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
              {lang === 'am' ? 'የአርማ ስም' : 'Header Wordmark'}
            </label>
            <input
              type="text"
              value={profile.wordmark}
              onChange={(e) => updateProfile({ wordmark: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
              Email
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => updateProfile({ email: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
              {lang === 'am' ? 'ስልክ' : 'Phone'}
            </label>
            <input
              type="text"
              value={profile.phone}
              onChange={(e) => updateProfile({ phone: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>

        <LocalizedInput
          label={lang === 'am' ? 'ሙሉ ስም' : 'Full Name'}
          value={profile.name}
          onChange={(name) => updateProfile({ name })}
          lang={lang}
        />

        <LocalizedInput
          label={lang === 'am' ? 'የስራ ማዕረግ' : 'Role / Title'}
          value={profile.title}
          onChange={(title) => updateProfile({ title })}
          lang={lang}
        />

        <LocalizedInput
          label={lang === 'am' ? 'የላይኛው አጭር መግለጫ' : 'Hero Kicker Line'}
          value={profile.kicker}
          onChange={(kicker) => updateProfile({ kicker })}
          lang={lang}
        />

        <LocalizedInput
          label={lang === 'am' ? 'ዋና ርዕስ (Headline)' : 'Hero Headline'}
          value={profile.headline}
          onChange={(headline) => updateProfile({ headline })}
          lang={lang}
          multiline
          rows={2}
        />

        <LocalizedInput
          label={lang === 'am' ? 'አጭር ማብራሪያ (Bio)' : 'Hero Bio'}
          value={profile.bio}
          onChange={(bio) => updateProfile({ bio })}
          lang={lang}
          multiline
          rows={3}
        />

        <LocalizedInput
          label={lang === 'am' ? 'ስለ እኔ — አንቀጽ 1' : 'About Me — Paragraph 1'}
          value={profile.about}
          onChange={(about) => updateProfile({ about })}
          lang={lang}
          multiline
          rows={4}
        />

        <LocalizedInput
          label={lang === 'am' ? 'ስለ እኔ — አንቀጽ 2' : 'About Me — Paragraph 2'}
          value={profile.aboutSecondary}
          onChange={(aboutSecondary) => updateProfile({ aboutSecondary })}
          lang={lang}
          multiline
          rows={3}
        />

        <div className="grid grid-cols-1 gap-6">
          <LocalizedInput
            label={lang === 'am' ? 'አድራሻ' : 'Location'}
            value={profile.location}
            onChange={(location) => updateProfile({ location })}
            lang={lang}
          />
          <LocalizedInput
            label={lang === 'am' ? 'ዝግጁነት ማስታወሻ' : 'Availability Note'}
            value={profile.availability}
            onChange={(availability) => updateProfile({ availability })}
            lang={lang}
          />
        </div>
      </div>

      {/* Hero Stats Editor */}
      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
            {lang === 'am' ? 'ቁልፍ መለኪያዎች (Metrics Strip)' : 'Key Metrics Strip (Below Hero)'}
          </h3>
          {stats.length < 4 && (
            <button
              type="button"
              onClick={() =>
                onChange({
                  stats: [
                    ...stats,
                    { id: `stat-${Date.now()}`, value: '10+', label: { en: 'New Metric', am: 'አዲስ መለኪያ' } },
                  ],
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {lang === 'am' ? 'ጨምር' : 'Add Metric'}
            </button>
          )}
        </div>

        <div className="space-y-4">
          {stats.map((st, idx) => (
            <div key={st.id} className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <input
                  type="text"
                  value={st.value}
                  onChange={(e) => {
                    const copy = [...stats];
                    copy[idx] = { ...st, value: e.target.value };
                    onChange({ stats: copy });
                  }}
                  placeholder="3+"
                  className="w-32 px-3 py-1.5 text-sm font-mono font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
                />
                <button
                  type="button"
                  onClick={() => onChange({ stats: stats.filter((s) => s.id !== st.id) })}
                  className="text-xs text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <LocalizedInput
                label={lang === 'am' ? 'መግለጫ' : 'Label'}
                value={st.label}
                onChange={(label) => {
                  const copy = [...stats];
                  copy[idx] = { ...st, label };
                  onChange({ stats: copy });
                }}
                lang={lang}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 2. Resume / CV Editor
export function ResumeEditor({
  data,
  token,
  lang,
  onChange,
}: {
  data: PortfolioData;
  token: string;
  lang: Language;
  onChange: (patch: Partial<PortfolioData>) => void;
}) {
  const { resume } = data;
  const updateResume = (patch: Partial<PortfolioData['resume']>) =>
    onChange({ resume: { ...resume, ...patch } });

  return (
    <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
          {lang === 'am' ? 'CV / Resume አስተዳደር' : 'CV / Resume Management'}
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          {lang === 'am'
            ? 'አዲስ PDF ይጫኑና ያስቀምጡ — ድረ-ገጹ ወዲያውኑ አዲሱን CV ያቀርባል።'
            : 'Upload or replace your PDF resume anytime. Visitors automatically download the latest file.'}
        </p>
      </div>

      <FileUploadField
        label={lang === 'am' ? 'PDF CV ፋይል' : 'PDF Resume File (Max 10 MB)'}
        accept="pdf"
        value={resume.fileUrl}
        fileName={resume.fileName}
        token={token}
        lang={lang}
        onUploaded={(url, fileName) =>
          updateResume({
            fileUrl: url,
            fileName,
            updatedAt: new Date().toISOString().slice(0, 10),
          })
        }
        onClear={() => updateResume({ fileUrl: '', fileName: '' })}
      />

      <LocalizedInput
        label={lang === 'am' ? 'የCV ርዕስ' : 'Resume Title'}
        value={resume.title}
        onChange={(title) => updateResume({ title })}
        lang={lang}
      />

      <LocalizedInput
        label={lang === 'am' ? 'ማጠቃለያ' : 'Short Summary'}
        value={resume.summary}
        onChange={(summary) => updateResume({ summary })}
        lang={lang}
        multiline
        rows={3}
      />
    </div>
  );
}

// 3. Projects Editor
export function ProjectsEditor({
  projects,
  token,
  lang,
  onChange,
}: {
  projects: ProjectItem[];
  token: string;
  lang: Language;
  onChange: (next: ProjectItem[]) => void;
}) {
  const addProject = () => {
    onChange([
      {
        id: `proj-${Date.now()}`,
        title: { en: 'New Project', am: 'አዲስ ፕሮጀክት' },
        summary: { en: 'Short project summary...', am: 'አጭር የፕሮጀክት ማብራሪያ...' },
        description: { en: '', am: '' },
        category: 'Full Stack',
        imageUrl: '',
        technologies: ['Django', 'PostgreSQL'],
        githubUrl: '',
        liveDemoUrl: '',
        year: String(new Date().getFullYear()),
        featured: false,
      },
      ...projects,
    ]);
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onChange(projects.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          {projects.length} {lang === 'am' ? 'ፕሮጀክቶች' : 'projects'}
        </span>
        <button
          type="button"
          onClick={addProject}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'አዲስ ፕሮጀክት' : 'Add Project'}
        </button>
      </div>

      {projects.map((proj) => (
        <div
          key={proj.id}
          className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <h4 className="font-semibold text-sm text-zinc-950 dark:text-white">
              {pickLang(proj.title, lang) || 'Untitled Project'}
            </h4>
            <button
              type="button"
              onClick={() => onChange(projects.filter((p) => p.id !== proj.id))}
              className="inline-flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {UI_TEXT[lang].admin.remove}
            </button>
          </div>

          <FileUploadField
            label={lang === 'am' ? 'የፕሮጀክት ምስል' : 'Project Cover Image'}
            accept="image"
            value={proj.imageUrl}
            token={token}
            lang={lang}
            onUploaded={(url) => updateProject(proj.id, { imageUrl: url })}
            onClear={() => updateProject(proj.id, { imageUrl: '' })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                {lang === 'am' ? 'ምድብ' : 'Category'}
              </label>
              <select
                value={proj.category}
                onChange={(e) =>
                  updateProject(proj.id, {
                    category: e.target.value as ProjectItem['category'],
                  })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
              >
                <option value="Full Stack">Full Stack</option>
                <option value="Backend API">Backend API</option>
                <option value="Frontend">Frontend</option>
                <option value="CMS & Tools">CMS & Tools</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                {lang === 'am' ? 'ዓመት' : 'Year'}
              </label>
              <input
                type="text"
                value={proj.year}
                onChange={(e) => updateProject(proj.id, { year: e.target.value })}
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                {lang === 'am' ? 'ቴክኖሎጂዎች (በኮማ)' : 'Technologies (comma-separated)'}
              </label>
              <input
                type="text"
                value={proj.technologies.join(', ')}
                onChange={(e) =>
                  updateProject(proj.id, {
                    technologies: e.target.value
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                GitHub URL
              </label>
              <input
                type="url"
                value={proj.githubUrl}
                onChange={(e) => updateProject(proj.id, { githubUrl: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Live Demo URL
              </label>
              <input
                type="url"
                value={proj.liveDemoUrl}
                onChange={(e) => updateProject(proj.id, { liveDemoUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <LocalizedInput
            label={lang === 'am' ? 'ርዕስ' : 'Project Title'}
            value={proj.title}
            onChange={(title) => updateProject(proj.id, { title })}
            lang={lang}
          />
          <LocalizedInput
            label={lang === 'am' ? 'አጭር ማጠቃለያ' : 'Short Summary'}
            value={proj.summary}
            onChange={(summary) => updateProject(proj.id, { summary })}
            lang={lang}
            multiline
            rows={2}
          />
          <LocalizedInput
            label={lang === 'am' ? 'ሙሉ ዝርዝር' : 'Full Case Study Description'}
            value={proj.description}
            onChange={(description) => updateProject(proj.id, { description })}
            lang={lang}
            multiline
            rows={4}
          />
        </div>
      ))}
    </div>
  );
}

// 4. Skills Editor
export function SkillsEditor({
  skills,
  token,
  lang,
  onChange,
}: {
  skills: SkillItem[];
  token: string;
  lang: Language;
  onChange: (next: SkillItem[]) => void;
}) {
  const addSkill = () => {
    onChange([
      ...skills,
      {
        id: `skill-${Date.now()}`,
        name: 'New Skill',
        category: 'Backend',
        level: 85,
        iconUrl: '',
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          {skills.length} {lang === 'am' ? 'ክህሎቶች' : 'skills'}
        </span>
        <button
          type="button"
          onClick={addSkill}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'አዲስ ክህሎት' : 'Add Skill'}
        </button>
      </div>

      <div className="space-y-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-4">
                <label className="block text-[11px] text-zinc-500 mb-1">
                  {lang === 'am' ? 'ስም' : 'Skill Name'}
                </label>
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) =>
                    onChange(skills.map((s) => (s.id === skill.id ? { ...s, name: e.target.value } : s)))
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] text-zinc-500 mb-1">
                  {lang === 'am' ? 'ምድብ' : 'Category'}
                </label>
                <select
                  value={skill.category}
                  onChange={(e) =>
                    onChange(
                      skills.map((s) =>
                        s.id === skill.id
                          ? { ...s, category: e.target.value as SkillItem['category'] }
                          : s,
                      ),
                    )
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="Tools & DevOps">Tools & DevOps</option>
                </select>
              </div>
              <div className="sm:col-span-4">
                <label className="block text-[11px] text-zinc-500 mb-1 tabular-nums">
                  {lang === 'am' ? 'ደረጃ' : 'Proficiency'}: {skill.level}%
                </label>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={skill.level}
                  onChange={(e) =>
                    onChange(
                      skills.map((s) =>
                        s.id === skill.id ? { ...s, level: Number(e.target.value) } : s,
                      ),
                    )
                  }
                  className="w-full accent-blue-700"
                />
              </div>
              <div className="sm:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => onChange(skills.filter((s) => s.id !== skill.id))}
                  className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer"
                  aria-label="Remove skill"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <FileUploadField
              label={lang === 'am' ? 'አማራጭ አዶ (Icon)' : 'Optional Icon Image'}
              accept="image"
              value={skill.iconUrl}
              token={token}
              lang={lang}
              onUploaded={(url) =>
                onChange(skills.map((s) => (s.id === skill.id ? { ...s, iconUrl: url } : s)))
              }
              onClear={() =>
                onChange(skills.map((s) => (s.id === skill.id ? { ...s, iconUrl: '' } : s)))
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. Timeline (Education & Experience) Editor
export function TimelineEditor({
  timeline,
  lang,
  onChange,
}: {
  timeline: TimelineItem[];
  lang: Language;
  onChange: (next: TimelineItem[]) => void;
}) {
  const addItem = (type: 'education' | 'experience') => {
    onChange([
      {
        id: `tl-${Date.now()}`,
        type,
        title: { en: type === 'education' ? 'Degree Title' : 'Role Title', am: '' },
        organization: { en: type === 'education' ? 'University' : 'Company', am: '' },
        location: { en: 'Ethiopia', am: 'ኢትዮጵያ' },
        start: '2025',
        end: 'Present',
        description: { en: '', am: '' },
      },
      ...timeline,
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => addItem('experience')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'የስራ ልምድ ጨምር' : 'Add Experience'}
        </button>
        <button
          type="button"
          onClick={() => addItem('education')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'ትምህርት ጨምር' : 'Add Education'}
        </button>
      </div>

      {timeline.map((item) => {
        const update = (patch: Partial<TimelineItem>) =>
          onChange(timeline.map((t) => (t.id === item.id ? { ...t, ...patch } : t)));
        return (
          <div
            key={item.id}
            className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5"
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <select
                  value={item.type}
                  onChange={(e) =>
                    update({ type: e.target.value as 'education' | 'experience' })
                  }
                  className="px-2.5 py-1 text-xs rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200"
                >
                  <option value="experience">Experience</option>
                  <option value="education">Education</option>
                </select>
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {pickLang(item.title, lang) || 'Entry'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onChange(timeline.filter((t) => t.id !== item.id))}
                className="text-xs text-red-600 dark:text-red-400 hover:underline cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Start Year</label>
                <input
                  type="text"
                  value={item.start}
                  onChange={(e) => update({ start: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 mb-1">End Year / Present</label>
                <input
                  type="text"
                  value={item.end}
                  onChange={(e) => update({ end: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
            </div>

            <LocalizedInput
              label={item.type === 'education' ? 'Degree' : 'Job Title'}
              value={item.title}
              onChange={(title) => update({ title })}
              lang={lang}
            />
            <LocalizedInput
              label={item.type === 'education' ? 'University / School' : 'Company / Organization'}
              value={item.organization}
              onChange={(organization) => update({ organization })}
              lang={lang}
            />
            <LocalizedInput
              label="Location"
              value={item.location}
              onChange={(location) => update({ location })}
              lang={lang}
            />
            <LocalizedInput
              label="Description"
              value={item.description}
              onChange={(description) => update({ description })}
              lang={lang}
              multiline
              rows={3}
            />
          </div>
        );
      })}
    </div>
  );
}

// 6. Certificates Editor
export function CertificatesEditor({
  certificates,
  token,
  lang,
  onChange,
}: {
  certificates: CertificateItem[];
  token: string;
  lang: Language;
  onChange: (next: CertificateItem[]) => void;
}) {
  const addCert = () => {
    onChange([
      {
        id: `cert-${Date.now()}`,
        title: { en: 'New Certificate', am: 'አዲስ ሰርተፊኬት' },
        organization: { en: 'Issuer', am: '' },
        issueDate: String(new Date().getFullYear()),
        credentialId: '',
        imageUrl: '',
        pdfUrl: '',
        verifyUrl: '',
      },
      ...certificates,
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addCert}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'አዲስ ሰርተፊኬት' : 'Add Certificate'}
        </button>
      </div>

      {certificates.map((cert) => {
        const update = (patch: Partial<CertificateItem>) =>
          onChange(certificates.map((c) => (c.id === cert.id ? { ...c, ...patch } : c)));
        return (
          <div
            key={cert.id}
            className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <h4 className="font-semibold text-sm text-zinc-950 dark:text-white">
                {pickLang(cert.title, lang) || 'Certificate'}
              </h4>
              <button
                type="button"
                onClick={() => onChange(certificates.filter((c) => c.id !== cert.id))}
                className="text-red-600 dark:text-red-400 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FileUploadField
                label="Certificate Image"
                accept="image"
                value={cert.imageUrl}
                token={token}
                lang={lang}
                onUploaded={(url) => update({ imageUrl: url })}
                onClear={() => update({ imageUrl: '' })}
              />
              <FileUploadField
                label="Certificate PDF"
                accept="pdf"
                value={cert.pdfUrl}
                token={token}
                lang={lang}
                onUploaded={(url) => update({ pdfUrl: url })}
                onClear={() => update({ pdfUrl: '' })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Issue Date / Year</label>
                <input
                  type="text"
                  value={cert.issueDate}
                  onChange={(e) => update({ issueDate: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Credential ID</label>
                <input
                  type="text"
                  value={cert.credentialId}
                  onChange={(e) => update({ credentialId: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Verify URL</label>
                <input
                  type="url"
                  value={cert.verifyUrl}
                  onChange={(e) => update({ verifyUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
            </div>

            <LocalizedInput
              label="Certificate Title"
              value={cert.title}
              onChange={(title) => update({ title })}
              lang={lang}
            />
            <LocalizedInput
              label="Issuing Organization"
              value={cert.organization}
              onChange={(organization) => update({ organization })}
              lang={lang}
            />
          </div>
        );
      })}
    </div>
  );
}

// 7. Services Editor
export function ServicesEditor({
  services,
  lang,
  onChange,
}: {
  services: ServiceItem[];
  lang: Language;
  onChange: (next: ServiceItem[]) => void;
}) {
  const addService = () => {
    onChange([
      ...services,
      {
        id: `srv-${Date.now()}`,
        title: { en: 'New Service', am: 'አዲስ አገልግሎት' },
        description: { en: '', am: '' },
        deliverable: { en: 'Web App', am: 'ድረ-ገጽ' },
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addService}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'አዲስ አገልግሎት' : 'Add Service'}
        </button>
      </div>
      {services.map((srv) => {
        const update = (patch: Partial<ServiceItem>) =>
          onChange(services.map((s) => (s.id === srv.id ? { ...s, ...patch } : s)));
        return (
          <div
            key={srv.id}
            className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4"
          >
            <div className="flex justify-between items-center pb-2 border-b border-zinc-200 dark:border-zinc-800">
              <span className="text-sm font-semibold">{pickLang(srv.title, lang) || 'Service'}</span>
              <button
                type="button"
                onClick={() => onChange(services.filter((s) => s.id !== srv.id))}
                className="text-red-600 dark:text-red-400 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <LocalizedInput label="Service Title" value={srv.title} onChange={(title) => update({ title })} lang={lang} />
            <LocalizedInput
              label="Description"
              value={srv.description}
              onChange={(description) => update({ description })}
              lang={lang}
              multiline
              rows={2}
            />
            <LocalizedInput
              label="Deliverable Label"
              value={srv.deliverable}
              onChange={(deliverable) => update({ deliverable })}
              lang={lang}
            />
          </div>
        );
      })}
    </div>
  );
}

// 8. Blog Editor
export function BlogEditor({
  blog,
  token,
  lang,
  onChange,
}: {
  blog: BlogPost[];
  token: string;
  lang: Language;
  onChange: (next: BlogPost[]) => void;
}) {
  const addPost = () => {
    onChange([
      {
        id: `blog-${Date.now()}`,
        title: { en: 'New Article', am: 'አዲስ ጽሁፍ' },
        summary: { en: '', am: '' },
        content: { en: '', am: '' },
        imageUrl: '',
        category: { en: 'Engineering', am: 'ምህንድስና' },
        publishedAt: new Date().toISOString().slice(0, 10),
        readTime: '3 min read',
        published: true,
      },
      ...blog,
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addPost}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'አዲስ ጽሁፍ' : 'New Article'}
        </button>
      </div>

      {blog.map((post) => {
        const update = (patch: Partial<BlogPost>) =>
          onChange(blog.map((b) => (b.id === post.id ? { ...b, ...patch } : b)));
        return (
          <div
            key={post.id}
            className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={post.published}
                    onChange={(e) => update({ published: e.target.checked })}
                    className="accent-blue-700"
                  />
                  {post.published ? 'Published' : 'Draft'}
                </label>
                <span className="text-sm font-semibold">{pickLang(post.title, lang) || 'Article'}</span>
              </div>
              <button
                type="button"
                onClick={() => onChange(blog.filter((b) => b.id !== post.id))}
                className="text-red-600 dark:text-red-400 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <FileUploadField
              label="Cover Image"
              accept="image"
              value={post.imageUrl}
              token={token}
              lang={lang}
              onUploaded={(url) => update({ imageUrl: url })}
              onClear={() => update({ imageUrl: '' })}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Publish Date</label>
                <input
                  type="date"
                  value={post.publishedAt.slice(0, 10)}
                  onChange={(e) => update({ publishedAt: e.target.value })}
                  className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Read Time</label>
                <input
                  type="text"
                  value={post.readTime}
                  onChange={(e) => update({ readTime: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
            </div>

            <LocalizedInput label="Category" value={post.category} onChange={(category) => update({ category })} lang={lang} />
            <LocalizedInput label="Article Title" value={post.title} onChange={(title) => update({ title })} lang={lang} />
            <LocalizedInput
              label="Summary"
              value={post.summary}
              onChange={(summary) => update({ summary })}
              lang={lang}
              multiline
              rows={2}
            />
            <LocalizedInput
              label="Article Content"
              value={post.content}
              onChange={(content) => update({ content })}
              lang={lang}
              multiline
              rows={7}
            />
          </div>
        );
      })}
    </div>
  );
}

// 9. Testimonials Editor
export function TestimonialsEditor({
  testimonials,
  token,
  lang,
  onChange,
}: {
  testimonials: TestimonialItem[];
  token: string;
  lang: Language;
  onChange: (next: TestimonialItem[]) => void;
}) {
  const addItem = () => {
    onChange([
      ...testimonials,
      {
        id: `tm-${Date.now()}`,
        author: 'Client Name',
        role: { en: 'Founder', am: 'መስራች' },
        organization: { en: 'Company', am: 'ድርጅት' },
        quote: { en: '', am: '' },
        avatarUrl: '',
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {lang === 'am' ? 'አዲስ ምስክርነት' : 'Add Testimonial'}
        </button>
      </div>
      {testimonials.map((tm) => {
        const update = (patch: Partial<TestimonialItem>) =>
          onChange(testimonials.map((x) => (x.id === tm.id ? { ...x, ...patch } : x)));
        return (
          <div
            key={tm.id}
            className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4"
          >
            <div className="flex justify-between items-center pb-2 border-b border-zinc-200 dark:border-zinc-800">
              <span className="text-sm font-semibold">{tm.author || 'Testimonial'}</span>
              <button
                type="button"
                onClick={() => onChange(testimonials.filter((x) => x.id !== tm.id))}
                className="text-red-600 dark:text-red-400 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div>
                <label className="block text-xs text-zinc-500 mb-1">Client Name</label>
                <input
                  type="text"
                  value={tm.author}
                  onChange={(e) => update({ author: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              </div>
              <FileUploadField
                label="Avatar Photo"
                accept="image"
                value={tm.avatarUrl}
                token={token}
                lang={lang}
                onUploaded={(url) => update({ avatarUrl: url })}
                onClear={() => update({ avatarUrl: '' })}
              />
            </div>
            <LocalizedInput label="Role" value={tm.role} onChange={(role) => update({ role })} lang={lang} />
            <LocalizedInput label="Organization" value={tm.organization} onChange={(organization) => update({ organization })} lang={lang} />
            <LocalizedInput label="Quote" value={tm.quote} onChange={(quote) => update({ quote })} lang={lang} multiline rows={3} />
          </div>
        );
      })}
    </div>
  );
}

// 10. Messages Inbox
export function MessagesEditor({
  messages,
  lang,
  onUpdateStatus,
  onDelete,
  onReply,
}: {
  messages: ContactMessage[];
  lang: Language;
  onUpdateStatus: (id: string, status: ContactMessage['status']) => void;
  onDelete: (id: string) => void;
  onReply: (
    id: string,
    subject: string,
    message: string,
  ) => Promise<{ ok: boolean; error?: string }>;
}) {
  const t = UI_TEXT[lang];
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replySubject, setReplySubject] = useState('');
  const [replyBody, setReplyBody] = useState('');
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [replyError, setReplyError] = useState<string | null>(null);
  const [sentMessageId, setSentMessageId] = useState<string | null>(null);

  const openReply = (msg: ContactMessage) => {
    setReplyingToId(msg.id);
    setReplySubject(`Re: ${msg.subject}`);
    setReplyBody('');
    setReplyError(null);
    setSentMessageId(null);
  };

  const closeReply = () => {
    if (sendingId) return;
    setReplyingToId(null);
    setReplyError(null);
  };

  const handleSendReply = async (e: FormEvent, msgId: string) => {
    e.preventDefault();
    if (!replyBody.trim() || sendingId) return;

    setSendingId(msgId);
    setReplyError(null);

    const result = await onReply(msgId, replySubject.trim(), replyBody.trim());
    setSendingId(null);

    if (result.ok) {
      setReplyingToId(null);
      setReplyBody('');
      setSentMessageId(msgId);
    } else {
      setReplyError(result.error || t.admin.replyFailed);
    }
  };

  if (messages.length === 0) {
    return (
      <div className="p-12 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 text-center text-sm text-zinc-500">
        {t.empty.messages}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((msg) => {
        const isReplying = replyingToId === msg.id;
        const isSending = sendingId === msg.id;

        return (
          <div
            key={msg.id}
            className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold text-zinc-950 dark:text-white">{msg.name}</span>
                  <span className="text-zinc-400">·</span>
                  <a
                    href={`mailto:${msg.email}`}
                    className="text-blue-700 dark:text-blue-400 hover:underline"
                  >
                    {msg.email}
                  </a>
                  <span className="text-zinc-400">·</span>
                  <span
                    className={`text-xs font-medium ${
                      msg.status === 'unread'
                        ? 'text-blue-700 dark:text-blue-400'
                        : msg.status === 'replied'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-zinc-500'
                    }`}
                  >
                    {msg.status === 'unread'
                      ? t.admin.unread
                      : msg.status === 'replied'
                        ? t.admin.replied
                        : t.admin.read}
                  </span>
                </div>
                <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {msg.subject}
                </div>
              </div>
              <span className="text-xs font-mono text-zinc-500 tabular-nums">
                {formatDisplayDate(msg.createdAt, lang)}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-line border-t border-zinc-200 dark:border-zinc-800 pt-3">
              {msg.message}
            </p>

            {sentMessageId === msg.id && (
              <div className="px-3.5 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                {t.admin.replySuccess}
              </div>
            )}

            {isReplying && (
              <form
                onSubmit={(e) => handleSendReply(e, msg.id)}
                className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 space-y-3"
              >
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  To: <span className="font-medium text-zinc-800 dark:text-zinc-200">{msg.name} &lt;{msg.email}&gt;</span>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {t.admin.replySubject}
                  </label>
                  <input
                    type="text"
                    value={replySubject}
                    onChange={(e) => setReplySubject(e.target.value)}
                    disabled={isSending}
                    required
                    className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {t.admin.replyBody}
                  </label>
                  <textarea
                    rows={4}
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    disabled={isSending}
                    required
                    placeholder={t.admin.replyPlaceholder}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                {replyError && (
                  <p className="text-xs text-red-600 dark:text-red-400">
                    {replyError}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="submit"
                    disabled={isSending || !replyBody.trim()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-60 dark:bg-blue-600 text-white cursor-pointer"
                  >
                    {isSending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    {isSending ? t.admin.sendingReply : t.admin.sendReply}
                  </button>
                  <button
                    type="button"
                    onClick={closeReply}
                    disabled={isSending}
                    className="px-3 py-2 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    {t.admin.cancel}
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => (isReplying ? closeReply() : openReply(msg))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 text-white cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                {t.admin.replyEmail}
              </button>
              {msg.status === 'unread' && (
                <button
                  type="button"
                  onClick={() => onUpdateStatus(msg.id, 'read')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  {t.admin.markRead}
                </button>
              )}
              <button
                type="button"
                onClick={() => onDelete(msg.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t.admin.remove}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// 11. Site Copy & Admin Security Settings
export function SettingsEditor({
  data,
  token,
  adminEmail,
  envConfigured,
  lang,
  onChange,
  onEmailUpdated,
}: {
  data: PortfolioData;
  token: string;
  adminEmail: string;
  envConfigured: boolean;
  lang: Language;
  onChange: (patch: Partial<PortfolioData>) => void;
  onEmailUpdated: (email: string) => void;
}) {
  const { siteCopy } = data;
  const updateCopy = (patch: Partial<PortfolioData['siteCopy']>) =>
    onChange({ siteCopy: { ...siteCopy, ...patch } });

  const [currentPassword, setCurrentPassword] = useState('');
  const [newEmail, setNewEmail] = useState(adminEmail);
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');
  const [updatingPw, setUpdatingPw] = useState(false);

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    setUpdatingPw(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newEmail, newPassword }),
      });
      const json = (await res.json()) as { error?: string; email?: string };
      if (!res.ok) {
        setPwErr(json.error || 'Could not update credentials.');
      } else {
        setPwMsg('Admin email and password updated successfully.');
        setCurrentPassword('');
        setNewPassword('');
        if (json.email) onEmailUpdated(json.email);
      }
    } catch {
      setPwErr('Request failed.');
    } finally {
      setUpdatingPw(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-5">
        <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
          {lang === 'am' ? 'የድረ-ገጽ ጽሁፎች እና አዝራሮች' : 'Global Site Copy & Labels'}
        </h3>
        <LocalizedInput
          label="Hero Primary Button"
          value={siteCopy.heroPrimaryCta}
          onChange={(heroPrimaryCta) => updateCopy({ heroPrimaryCta })}
          lang={lang}
        />
        <LocalizedInput
          label="Hero Secondary Button (CV)"
          value={siteCopy.heroSecondaryCta}
          onChange={(heroSecondaryCta) => updateCopy({ heroSecondaryCta })}
          lang={lang}
        />
        <LocalizedInput
          label="Contact Section Heading"
          value={siteCopy.contactHeading}
          onChange={(contactHeading) => updateCopy({ contactHeading })}
          lang={lang}
        />
        <LocalizedInput
          label="Contact Section Intro"
          value={siteCopy.contactLead}
          onChange={(contactLead) => updateCopy({ contactLead })}
          lang={lang}
          multiline
          rows={2}
        />
        <LocalizedInput
          label="Footer Tagline"
          value={siteCopy.footerTagline}
          onChange={(footerTagline) => updateCopy({ footerTagline })}
          lang={lang}
          multiline
          rows={2}
        />
        <LocalizedInput
          label="Copyright Owner Text"
          value={siteCopy.copyrightText}
          onChange={(copyrightText) => updateCopy({ copyrightText })}
          lang={lang}
        />
      </div>

      <div className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-4">
        <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
          {lang === 'am' ? 'የአስተዳዳሪ መግቢያ ኢሜይል እና የይለፍ ቃል' : 'Admin Login Credentials'}
        </h3>
        {envConfigured ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Admin credentials are currently configured via <code className="font-mono text-xs">ADMIN_EMAIL</code> and <code className="font-mono text-xs">ADMIN_PASSWORD</code> environment secrets.
          </p>
        ) : (
          <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
            <div>
              <label className="block text-xs text-zinc-500 mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-1">New Password (min 8 chars)</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
              />
            </div>
            {pwErr && <p className="text-xs text-red-600 dark:text-red-400">{pwErr}</p>}
            {pwMsg && <p className="text-xs text-emerald-700 dark:text-emerald-400">{pwMsg}</p>}
            <button
              type="submit"
              disabled={updatingPw}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 cursor-pointer disabled:opacity-60"
            >
              {updatingPw ? 'Updating...' : 'Update Credentials'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
