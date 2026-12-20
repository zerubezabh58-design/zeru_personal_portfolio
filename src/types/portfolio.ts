export type Language = 'en' | 'am';

export interface LocalizedText {
  en: string;
  am: string;
}

export interface PortfolioProfile {
  name: LocalizedText;
  wordmark: string;
  title: LocalizedText;
  kicker: LocalizedText;
  headline: LocalizedText;
  bio: LocalizedText;
  about: LocalizedText;
  aboutSecondary: LocalizedText;
  location: LocalizedText;
  availability: LocalizedText;
  email: string;
  phone: string;
  photoUrl: string;
}

export interface PortfolioStat {
  id: string;
  value: string;
  label: LocalizedText;
}

export interface ResumeInfo {
  title: LocalizedText;
  fileUrl: string;
  fileName: string;
  updatedAt: string;
  summary: LocalizedText;
}

export type SocialPlatform =
  | 'github'
  | 'linkedin'
  | 'telegram'
  | 'x'
  | 'youtube'
  | 'instagram'
  | 'facebook'
  | 'website'
  | 'email'
  | 'phone'
  | 'custom';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  enabled: boolean;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  category: 'Full Stack' | 'Backend API' | 'Frontend' | 'CMS & Tools';
  imageUrl: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  year: string;
  featured: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & DevOps';
  level: number; // 1 - 100
  iconUrl: string;
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  title: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  start: string;
  end: string;
  description: LocalizedText;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  organization: LocalizedText;
  issueDate: string;
  credentialId: string;
  imageUrl: string;
  pdfUrl: string;
  verifyUrl: string;
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverable: LocalizedText;
}

export interface BlogPost {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText;
  imageUrl: string;
  category: LocalizedText;
  publishedAt: string;
  readTime: string;
  published: boolean;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: LocalizedText;
  organization: LocalizedText;
  quote: LocalizedText;
  avatarUrl: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied';
}

export interface SiteCopy {
  footerTagline: LocalizedText;
  copyrightText: LocalizedText;
  contactHeading: LocalizedText;
  contactLead: LocalizedText;
  heroPrimaryCta: LocalizedText;
  heroSecondaryCta: LocalizedText;
}

export interface PortfolioData {
  profile: PortfolioProfile;
  stats: PortfolioStat[];
  resume: ResumeInfo;
  socialLinks: SocialLink[];
  projects: ProjectItem[];
  skills: SkillItem[];
  timeline: TimelineItem[];
  certificates: CertificateItem[];
  services: ServiceItem[];
  blog: BlogPost[];
  testimonials: TestimonialItem[];
  siteCopy: SiteCopy;
  updatedAt: string;
}

export interface AdminStatus {
  needsSetup: boolean;
  envConfigured: boolean;
  authenticated: boolean;
  email: string | null;
}

export type AdminSection =
  | 'overview'
  | 'profile'
  | 'social'
  | 'resume'
  | 'projects'
  | 'skills'
  | 'timeline'
  | 'certificates'
  | 'services'
  | 'blog'
  | 'testimonials'
  | 'messages'
  | 'settings';
