import type { PortfolioData } from '../types/portfolio';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: {
      en: 'Zeru Bezabh',
      am: 'ዘሩ በዛብህ',
    },
    wordmark: 'Zeru Bezabh',
    title: {
      en: 'Full-Stack Software Developer',
      am: 'ሙሉ-ስታክ ሶፍትዌር አልሚ',
    },
    kicker: {
      en: 'Jimma, Ethiopia · Full-Stack Engineering',
      am: 'ጅማ፣ ኢትዮጵያ · ሙሉ-ስታክ ሶፍትዌር ምህንድስና',
    },
    headline: {
      en: 'Building reliable web platforms with Django, REST APIs, and modern frontends.',
      am: 'በDjango፣ REST API እና ዘመናዊ ፍሮንትኤንድ አስተማማኝ ድረ-ገጾችን መገንባት።',
    },
    bio: {
      en: 'I design and build full-stack web applications, custom content management dashboards, and clean backend APIs that help businesses move faster and stand out online.',
      am: 'ድርጅቶች በፍጥነት እንዲሰሩ እና በዲጂታል ዓለም እንዲታወቁ የሚያግዙ ሙሉ-ስታክ ድረ-ገጾችን፣ ብጁ CMS ዳሽቦርዶችን እና ንጹህ API ስርዓቶችን እነድፋለሁ፣ እገነባለሁ።',
    },
    about: {
      en: 'I am a Computer Science student at Jimma University and a full-stack developer focused on Python, Django, REST frameworks, PostgreSQL, and responsive frontend architecture. My goal is to ship maintainable software that solves clear business problems without unnecessary complexity.',
      am: 'በጅማ ዩኒቨርሲቲ የኮምፒውተር ሳይንስ ተማሪ እና በPython፣ Django፣ REST Framework፣ PostgreSQL እንዲሁም ዘመናዊ ፍሮንትኤንድ ላይ ያተኮርኩ ሙሉ-ስታክ አልሚ ነኝ። ዓላማዬ ግልጽ የንግድ ችግሮችን የሚፈቱ እና ለመጠገን ቀላል የሆኑ ሶፍትዌሮችን መገንባት ነው።',
    },
    aboutSecondary: {
      en: 'Every platform I deliver comes with thoughtful admin tooling, strong data validation, responsive mobile layouts, and bilingual readiness so teams can manage content confidently without touching code.',
      am: 'የማቀርበው እያንዳንዱ ስርዓት አስተማማኝ የአስተዳዳሪ ዳሽቦርድ፣ የዳታ ማረጋገጫ፣ ለስልክ ምቹ ዲዛይን እና ባለሁለት ቋንቋ ድጋፍ ስላለው ቡድኖች ኮድ ሳይነኩ ይዘታቸውን በቀላሉ ማስተዳደር ይችላሉ።',
    },
    location: {
      en: 'Jimma, Ethiopia',
      am: 'ጅማ፣ ኢትዮጵያ',
    },
    availability: {
      en: 'Open for freelance projects & full-time roles',
      am: 'ለፍሪላንስ ስራዎች እና ለቋሚ የስራ እድሎች ዝግጁ ነኝ',
    },
    email: 'zerubezabh58@gmail.com',
    phone: '+251 900 000 000',
    photoUrl: '/src/assets/images/hero_developer_portrait_1797770956227.jpg',
  },
  stats: [
    {
      id: 'stat-years',
      value: '3+',
      label: { en: 'Years building web apps', am: 'የድረ-ገጽ ልማት ልምድ ዓመታት' },
    },
    {
      id: 'stat-projects',
      value: '14+',
      label: { en: 'Delivered projects & APIs', am: 'የተሰሩ ፕሮጀክቶች እና API' },
    },
    {
      id: 'stat-stack',
      value: 'Django',
      label: { en: 'Core backend & REST architecture', am: 'ዋናው ባክኤንድ እና REST ቴክኖሎጂ' },
    },
    {
      id: 'stat-degree',
      value: '2027',
      label: { en: 'BSc Computer Science, Jimma Univ.', am: 'ኮምፒውተር ሳይንስ፣ ጅማ ዩኒቨርሲቲ' },
    },
  ],
  resume: {
    title: {
      en: 'Zeru Bezabh — Full-Stack Developer CV',
      am: 'ዘሩ በዛብህ — ሙሉ-ስታክ አልሚ CV',
    },
    fileUrl: '',
    fileName: '',
    updatedAt: '2026-12-20',
    summary: {
      en: 'Curriculum vitae covering full-stack Django engineering, REST APIs, database modeling, and frontend delivery.',
      am: 'በDjango ሙሉ-ስታክ ምህንድስና፣ REST API፣ ዳታቤዝ እና ፍሮንትኤንድ ስራዎች ላይ ያተኮረ የስራ ማመልከቻ (CV)።',
    },
  },
  socialLinks: [
    {
      id: 'social-github',
      platform: 'github',
      label: 'GitHub',
      url: 'https://github.com/zerubezabh',
      enabled: true,
    },
    {
      id: 'social-linkedin',
      platform: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/zerubezabh',
      enabled: true,
    },
    {
      id: 'social-telegram',
      platform: 'telegram',
      label: 'Telegram',
      url: 'https://t.me/zerubezabh',
      enabled: true,
    },
    {
      id: 'social-email',
      platform: 'email',
      label: 'Email',
      url: 'mailto:zerubezabh58@gmail.com',
      enabled: true,
    },
  ],
  projects: [
    {
      id: 'proj-bonga-travel',
      title: {
        en: 'Bonga Travel & Eco-Tourism Platform',
        am: 'የቦንጋ ጉዞ እና ኢኮ-ቱሪዝም ድረ-ገጽ',
      },
      summary: {
        en: 'Tourism portal showcasing Kaffa biosphere destinations, tour packages, and booking inquiries powered by Django.',
        am: 'የካፋ ባዮስፌር መዳረሻዎችን፣ የጉብኝት ጥቅሎችን እና የቦታ ማስያዣ ጥያቄዎችን የሚያቀርብ በDjango የተገነባ የቱሪዝም ድረ-ገጽ።',
      },
      description: {
        en: 'Built to help local guides and travelers explore Bonga and the Kaffa coffee highlands. Includes an admin dashboard for publishing destination guides, managing tour bookings, uploading photography, and responding directly to visitor inquiries.',
        am: 'የአካባቢ አስጎብኚዎች እና ቱሪስቶች ቦንጋን እና የካፋ ቡና ተራሮችን በቀላሉ እንዲያውቁ የተሰራ። መዳረሻዎችን ለማተም፣ የጉዞ ትዕዛዞችን ለማስተዳደር፣ ፎቶዎችን ለመጫን እና ከጎብኚዎች የሚመጡ ጥያቄዎችን ለመመለስ የአስተዳዳሪ ዳሽቦርድ አለው።',
      },
      category: 'Full Stack',
      imageUrl: '/src/assets/images/project_bonga_travel_1797770957483.jpg',
      technologies: ['Django', 'Python', 'HTML5', 'CSS3', 'JavaScript', 'SQLite'],
      githubUrl: 'https://github.com/zerubezabh/bonga-travel',
      liveDemoUrl: 'https://example.com/bonga-travel',
      year: '2026',
      featured: true,
    },
    {
      id: 'proj-campus-hub',
      title: {
        en: 'Campus Course & Schedule Portal',
        am: 'የዩኒቨርሲቲ ትምህርት እና መርሃ ግብር ፖርታል',
      },
      summary: {
        en: 'Student dashboard for managing weekly lecture schedules, course progress, announcements, and academic resources.',
        am: 'ተማሪዎች ሳምንታዊ የትምህርት መርሃ ግብሮችን፣ የኮርስ እድገትን፣ ማስታወቂያዎችን እና ሃብቶችን የሚከታተሉበት ዳሽቦርድ።',
      },
      description: {
        en: 'Designed for university cohorts to centralize syllabi, assignment deadlines, room schedules, and department notices. Implements role-based access for instructors and administrators with clean relational models.',
        am: 'የዩኒቨርሲቲ ተማሪዎች ሲለበሶችን፣ የስራ ቀነ-ገደቦችን፣ የክፍል መርሃ ግብሮችን እና ማስታወቂያዎችን በአንድ ቦታ እንዲያገኙ የተዘጋጀ። ለመምህራን እና አስተዳዳሪዎች በሚና ላይ የተመሰረተ ፈቃድ አለው።',
      },
      category: 'CMS & Tools',
      imageUrl: '/src/assets/images/project_campus_hub_1797770957172.jpg',
      technologies: ['Django REST', 'PostgreSQL', 'JavaScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/zerubezabh/campus-hub',
      liveDemoUrl: 'https://example.com/campus-hub',
      year: '2026',
      featured: true,
    },
    {
      id: 'proj-atlas-commerce',
      title: {
        en: 'Atlas Commerce REST API & Dashboard',
        am: 'አትላስ ኮሜርስ REST API እና ዳሽቦርድ',
      },
      summary: {
        en: 'Headless e-commerce backend supporting catalog management, order workflows, stock tracking, and sales summaries.',
        am: 'የምርት ካታሎግ፣ የትዕዛዝ ሂደት፣ የእቃ ቁጥጥር እና የሽያጭ ማጠቃለያዎችን የሚደግፍ ባክኤንድ እና ዳሽቦርድ።',
      },
      description: {
        en: 'A clean Django REST Framework service with JWT authentication, paginated filtering, inventory guards, and an operator web dashboard displaying daily orders, revenue trends, and fulfillment status.',
        am: 'በJWT ማረጋገጫ፣ ፈጣን ማጣሪያ፣ የክምችት ቁጥጥር እና የዕለት ተዕለት ትዕዛዞችን የሚያሳይ የአስተዳዳሪ ገጽ የተገነባ የDjango REST Framework ስርዓት።',
      },
      category: 'Backend API',
      imageUrl: '/src/assets/images/project_commerce_api_1797770959555.jpg',
      technologies: ['Django REST', 'PostgreSQL', 'Python', 'Docker', 'Git'],
      githubUrl: 'https://github.com/zerubezabh/atlas-commerce-api',
      liveDemoUrl: 'https://example.com/atlas-commerce',
      year: '2025',
      featured: false,
    },
  ],
  skills: [
    { id: 'skill-python', name: 'Python', category: 'Backend', level: 92, iconUrl: '' },
    { id: 'skill-django', name: 'Django & DRF', category: 'Backend', level: 90, iconUrl: '' },
    { id: 'skill-html-css-js', name: 'HTML5, CSS3 & JavaScript', category: 'Frontend', level: 92, iconUrl: '' },
    { id: 'skill-tailwind', name: 'Tailwind CSS', category: 'Frontend', level: 88, iconUrl: '' },
    { id: 'skill-react', name: 'React & TypeScript', category: 'Frontend', level: 82, iconUrl: '' },
    { id: 'skill-postgres', name: 'PostgreSQL', category: 'Database', level: 86, iconUrl: '' },
    { id: 'skill-sqlite', name: 'SQLite & ORM Modeling', category: 'Database', level: 90, iconUrl: '' },
    { id: 'skill-git', name: 'Git & GitHub Workflows', category: 'Tools & DevOps', level: 88, iconUrl: '' },
    { id: 'skill-rest', name: 'REST API Design & Auth', category: 'Backend', level: 89, iconUrl: '' },
    { id: 'skill-deploy', name: 'Linux & Deployment', category: 'Tools & DevOps', level: 78, iconUrl: '' },
  ],
  timeline: [
    {
      id: 'tl-ju-cs',
      type: 'education',
      title: {
        en: 'BSc in Computer Science',
        am: 'በኮምፒውተር ሳይንስ የባችለር ዲግሪ',
      },
      organization: {
        en: 'Jimma University',
        am: 'ጅማ ዩኒቨርሲቲ',
      },
      location: {
        en: 'Jimma, Ethiopia',
        am: 'ጅማ፣ ኢትዮጵያ',
      },
      start: '2023',
      end: '2027',
      description: {
        en: 'Focused on software engineering, database systems, web technologies, algorithms, and distributed application architecture.',
        am: 'በሶፍትዌር ምህንድስና፣ የዳታቤዝ ስርዓቶች፣ የድረ-ገጽ ቴክኖሎጂዎች፣ አልጎሪዝሞች እና የአፕሊኬሽን አርክቴክቸር ላይ ያተኮረ ጥናት።',
      },
    },
    {
      id: 'tl-freelance',
      type: 'experience',
      title: {
        en: 'Freelance Full-Stack Developer',
        am: 'ፍሪላንስ ሙሉ-ስታክ አልሚ',
      },
      organization: {
        en: 'Independent Practice',
        am: 'የግል ስራ',
      },
      location: {
        en: 'Remote & Ethiopia',
        am: 'በርቀት እና ኢትዮጵያ',
      },
      start: '2024',
      end: 'Present',
      description: {
        en: 'Delivering custom Django websites, admin CMS dashboards, tourism portals, and responsive frontend builds for small businesses and founders.',
        am: 'ለአነስተኛ ድርጅቶች እና መስራቾች ብጁ የDjango ድረ-ገጾችን፣ CMS ዳሽቦርዶችን፣ የቱሪዝም ፖርታሎችን እና ዘመናዊ ፍሮንትኤንድ ስርዓቶችን መገንባት።',
      },
    },
  ],
  certificates: [
    {
      id: 'cert-drf',
      title: {
        en: 'Django REST Framework & API Engineering',
        am: 'Django REST Framework እና API ምህንድስና',
      },
      organization: {
        en: 'Udemy',
        am: 'Udemy',
      },
      issueDate: '2026',
      credentialId: 'DRF-2026-ZB01',
      imageUrl: '',
      pdfUrl: '',
      verifyUrl: '',
    },
    {
      id: 'cert-fullstack',
      title: {
        en: 'Responsive Web Design & Modern JavaScript',
        am: 'ለስልክ ምቹ ድረ-ገጽ ዲዛይን እና ዘመናዊ JavaScript',
      },
      organization: {
        en: 'freeCodeCamp',
        am: 'freeCodeCamp',
      },
      issueDate: '2025',
      credentialId: 'FCC-2025-ZB14',
      imageUrl: '',
      pdfUrl: '',
      verifyUrl: '',
    },
  ],
  services: [
    {
      id: 'srv-fullstack',
      title: {
        en: 'Full-Stack Web Applications',
        am: 'ሙሉ-ስታክ የድረ-ገጽ አፕሊኬሽኖች',
      },
      description: {
        en: 'End-to-end product delivery combining clean, fast frontends with secure Python/Django backends and relational databases.',
        am: 'ንጹህ እና ፈጣን ፍሮንትኤንድን ከአስተማማኝ የPython/Django ባክኤንድ እና ዳታቤዝ ጋር በማቀናጀት ሙሉ ምርቶችን ማቅረብ።',
      },
      deliverable: {
        en: 'Web App + Database + Deployment',
        am: 'ድረ-ገጽ + ዳታቤዝ + ማስጀመር',
      },
    },
    {
      id: 'srv-api',
      title: {
        en: 'Django REST API Architecture',
        am: 'Django REST API አርክቴክቸር',
      },
      description: {
        en: 'Structured, documented REST APIs with authentication, permissions, validation, pagination, and clean error handling.',
        am: 'ማረጋገጫ፣ ፈቃድ፣ የዳታ ፍተሻ እና ግልጽ የስህተት መልዕክቶች ያሉት የተደራጀ REST API ግንባታ።',
      },
      deliverable: {
        en: 'REST Endpoints + Auth + Docs',
        am: 'REST Endpoints + Auth + ሰነድ',
      },
    },
    {
      id: 'srv-cms',
      title: {
        en: 'Custom Admin Dashboards & CMS',
        am: 'ብጁ የአስተዳዳሪ ዳሽቦርድ እና CMS',
      },
      description: {
        en: 'No-code management consoles allowing non-technical teams to update text, images, PDFs, links, and inbox messages instantly.',
        am: 'ቴክኒካል እውቀት የሌላቸው ቡድኖች ኮድ ሳይነኩ ጽሁፍ፣ ምስል፣ PDF፣ ማገናኛዎች እና መልዕክቶችን የሚያስተዳድሩበት ዳሽቦርድ።',
      },
      deliverable: {
        en: 'Admin Panel + Media Uploads',
        am: 'አስተዳዳሪ ፓነል + ፋይል መጫኛ',
      },
    },
    {
      id: 'srv-bilingual',
      title: {
        en: 'Bilingual & Localized Web Experiences',
        am: 'ባለሁለት ቋንቋ ድረ-ገጾች (እንግሊዝኛ እና አማርኛ)',
      },
      description: {
        en: 'English and Amharic interfaces featuring crisp Ethiopic typography, instant language toggles, and smooth content workflows.',
        am: 'ጥርት ያለ የአማርኛ ፊደል አቀራረብ እና ፈጣን የቋንቋ መቀየሪያ ያላቸው የእንግሊዝኛ እና የአማርኛ ድረ-ገጾች።',
      },
      deliverable: {
        en: 'EN / አማርኛ Support',
        am: 'EN / አማርኛ ድጋፍ',
      },
    },
  ],
  blog: [
    {
      id: 'blog-drf-guide',
      title: {
        en: 'How Django REST API Architecture Works in Production',
        am: 'Django REST API በእውነተኛ ፕሮጀክቶች እንዴት ይሰራል?',
      },
      summary: {
        en: 'A clear walkthrough of models, serializers, permissions, and clean separation between your backend API and frontend interface.',
        am: 'ስለ ሞዴሎች፣ ሴሪያላይዘሮች፣ ፈቃዶች እና በባክኤንድ API እና ፍሮንትኤንድ መካከል ስላለው ንጹህ ልዩነት ግልጽ ማብራሪያ።',
      },
      content: {
        en: 'Building a maintainable API starts with clear domain models and predictable contracts.\n\n1. Start with focused Django apps\nDivide responsibilities cleanly across accounts, profile, projects, resume, certificates, blog, and contact messages. Small apps stay readable as your platform grows.\n\n2. Validate at the serializer boundary\nTreat every incoming payload as untrusted. Serializers enforce field lengths, URL schemes, and required keys before anything touches your database.\n\n3. Pair public reads with protected admin writes\nVisitors should fetch published portfolio content instantaneously with zero friction, while mutations and inbox reads require verified admin authentication.\n\n4. Keep media uploads organized\nStore uploaded images, certificates, and CVs cleanly with strict file type validation so replacing a resume takes seconds without redeploying code.',
        am: 'ለመጠገን ቀላል የሆነ API መገንባት የሚጀምረው በግልጽ የዳታ ሞዴሎች እና አስተማማኝ ውሎች ነው።\n\n1. በትናንሽ እና ግልጽ የDjango አፖች ይጀምሩ\nስራዎችን በaccounts፣ profile፣ projects፣ resume፣ certificates፣ blog እና contact መካከል በንጽህና ይከፋፍሉ።\n\n2. በserializer ደረጃ ዳታውን ያረጋግጡ\nከተጠቃሚ የሚመጣውን ማንኛውንም መረጃ ወደ ዳታቤዝ ከመግባቱ በፊት ርዝመቱን እና ትክክለኛነቱን ያረጋግጡ።\n\n3. ለጎብኚዎች ክፍት ንባብ፣ ለአስተዳዳሪ የተጠበቀ ማስተካከያ\nጎብኚዎች የታተመውን ይዘት በቀላሉ እንዲያዩ፣ ለውጦች እና መልዕክቶች ግን በማረጋገጫ እንዲጠበቁ ያድርጉ።\n\n4. የሚጫኑ ፋይሎችን በስርዓት ያስቀምጡ\nምስሎች፣ ሰርተፊኬቶች እና CV ፋይሎች በፋይል ዓይነት ተረጋግጠው በንጽህና እንዲቀመጡ ያድርጉ።',
      },
      imageUrl: '/src/assets/images/blog_api_architecture_1797770959676.jpg',
      category: {
        en: 'Backend Architecture',
        am: 'ባክኤንድ አርክቴክቸር',
      },
      publishedAt: '2026-11-12',
      readTime: '4 min read',
      published: true,
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      author: 'Dawit Bekele',
      role: {
        en: 'Founder',
        am: 'መስራች',
      },
      organization: {
        en: 'Highland Tours Ethiopia',
        am: 'ሀይላንድ ቱርስ ኢትዮጵያ',
      },
      quote: {
        en: 'Zeru delivered our travel platform ahead of schedule and built an admin dashboard our team can update in minutes without hiring a developer for every edit.',
        am: 'ዘሩ የጉዞ ድረ-ገጻችንን ከተያዘለት ጊዜ በፊት አስረክቦናል፤ ቡድናችንም ለእያንዳንዱ ለውጥ አልሚ ሳይፈልግ በደቂቃዎች ውስጥ የሚያስተካክልበትን ዳሽቦርድ ሰርቶልናል።',
      },
      avatarUrl: '',
    },
    {
      id: 'test-2',
      author: 'Selamawit Tadesse',
      role: {
        en: 'Academic Coordinator',
        am: 'የትምህርት አስተባባሪ',
      },
      organization: {
        en: 'Campus Innovation Lab',
        am: 'የካምፓስ ኢኖቬሽን ላብ',
      },
      quote: {
        en: 'Clean code, dependable communication, and strong attention to usability. The bilingual English and Amharic layout immediately improved adoption across our students.',
        am: 'ንጹህ ኮድ፣ አስተማማኝ ግንኙነት እና ለተጠቃሚ ምቹነት ትልቅ ትኩረት። ባለሁለት ቋንቋ (እንግሊዝኛ እና አማርኛ) አቀራረቡ በተማሪዎቻችን ዘንድ ተቀባይነቱን ወዲያውኑ ጨምሮታል።',
      },
      avatarUrl: '',
    },
  ],
  siteCopy: {
    footerTagline: {
      en: 'Full-stack software engineering, Django REST APIs, and custom content platforms.',
      am: 'ሙሉ-ስታክ ሶፍትዌር ምህንድስና፣ Django REST API እና ብጁ የይዘት ማስተዳደሪያ ስርዓቶች።',
    },
    copyrightText: {
      en: 'Zeru Bezabh',
      am: 'ዘሩ በዛብህ',
    },
    contactHeading: {
      en: 'Let us build something dependable together.',
      am: 'አስተማማኝ ስርዓት በጋራ እንገንባ።',
    },
    contactLead: {
      en: 'Have a website, API, or CMS project in mind? Send a message directly and I will respond promptly.',
      am: 'ድረ-ገጽ፣ API ወይም CMS ፕሮጀክት አለዎት? መልዕክትዎን በቀጥታ ይላኩልኝ፣ በፍጥነት እመልሳለሁ።',
    },
    heroPrimaryCta: {
      en: 'View Projects',
      am: 'ፕሮጀክቶችን ይመልከቱ',
    },
    heroSecondaryCta: {
      en: 'Download CV',
      am: 'CV ያውርዱ',
    },
  },
  updatedAt: '2026-12-20T00:00:00.000Z',
};
