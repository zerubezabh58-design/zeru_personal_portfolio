import type { Language } from '../types/portfolio';

export interface UiDictionary {
  nav: {
    about: string;
    projects: string;
    experience: string;
    blog: string;
    contact: string;
    hireMe: string;
    adminCms: string;
  };
  sections: {
    aboutLabel: string;
    aboutHeading: string;
    skillsHeading: string;
    projectsLabel: string;
    projectsHeading: string;
    projectsSub: string;
    servicesLabel: string;
    servicesHeading: string;
    timelineLabel: string;
    timelineHeading: string;
    educationTitle: string;
    experienceTitle: string;
    certificatesLabel: string;
    certificatesHeading: string;
    blogLabel: string;
    blogHeading: string;
    testimonialsLabel: string;
    testimonialsHeading: string;
    contactLabel: string;
    quickLinks: string;
    connectTitle: string;
  };
  actions: {
    downloadCv: string;
    viewCv: string;
    cvPending: string;
    viewProject: string;
    sourceCode: string;
    liveDemo: string;
    viewCertificate: string;
    verifyCredential: string;
    downloadPdf: string;
    readArticle: string;
    sendMessage: string;
    sending: string;
    close: string;
    all: string;
    lightMode: string;
    darkMode: string;
    switchLang: string;
    translating: string;
    backToPortfolio: string;
    signOut: string;
  };
  categories: {
    all: string;
    fullStack: string;
    backendApi: string;
    frontend: string;
    cmsTools: string;
    database: string;
    toolsDevOps: string;
  };
  contact: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    successTitle: string;
    successBody: string;
    errorFallback: string;
    emailDirect: string;
    phoneDirect: string;
    locationDirect: string;
    availabilityLabel: string;
  };
  modals: {
    technologies: string;
    year: string;
    category: string;
    issuedBy: string;
    issueDate: string;
    credentialId: string;
    noFileUploaded: string;
    noPreviewNote: string;
  };
  footer: {
    adminAccess: string;
    language: string;
    allRights: string;
  };
  empty: {
    projects: string;
    certificates: string;
    blog: string;
    skills: string;
    timeline: string;
    social: string;
    messages: string;
  };
  admin: {
    title: string;
    subtitle: string;
    loginTitle: string;
    loginSubtitle: string;
    setupTitle: string;
    setupSubtitle: string;
    email: string;
    password: string;
    confirmPassword: string;
    signIn: string;
    createAdmin: string;
    saveChanges: string;
    saving: string;
    saved: string;
    autoTranslateAm: string;
    autoTranslateEn: string;
    uploadImage: string;
    uploadPdf: string;
    uploading: string;
    replaceCv: string;
    addNew: string;
    edit: string;
    remove: string;
    cancel: string;
    englishField: string;
    amharicField: string;
    unread: string;
    read: string;
    replied: string;
    markRead: string;
    markReplied: string;
    replyEmail: string;
    sendReply: string;
    sendingReply: string;
    replySubject: string;
    replyBody: string;
    replyPlaceholder: string;
    replySuccess: string;
    replyFailed: string;
  };
}

export const UI_TEXT: Record<Language, UiDictionary> = {
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      blog: 'Blog',
      contact: 'Contact',
      hireMe: 'Hire Me',
      adminCms: 'Admin CMS',
    },
    sections: {
      aboutLabel: 'About & Stack',
      aboutHeading: 'Engineering reliable products from database to interface',
      skillsHeading: 'Technical Capabilities',
      projectsLabel: 'Selected Work',
      projectsHeading: 'Projects built for real-world use',
      projectsSub: 'Full-stack applications, REST APIs, and custom content platforms designed for speed, clarity, and maintainability.',
      servicesLabel: 'Services',
      servicesHeading: 'How I can help your team or business',
      timelineLabel: 'Background',
      timelineHeading: 'Education & Experience',
      educationTitle: 'Education',
      experienceTitle: 'Experience',
      certificatesLabel: 'Credentials',
      certificatesHeading: 'Certificates & Training',
      blogLabel: 'Writing',
      blogHeading: 'Engineering notes & tutorials',
      testimonialsLabel: 'Endorsements',
      testimonialsHeading: 'What collaborators say',
      contactLabel: 'Get in Touch',
      quickLinks: 'Navigation',
      connectTitle: 'Connect',
    },
    actions: {
      downloadCv: 'Download CV',
      viewCv: 'Preview CV',
      cvPending: 'CV uploaded via Admin',
      viewProject: 'Case Study',
      sourceCode: 'GitHub',
      liveDemo: 'Live Demo',
      viewCertificate: 'View Certificate',
      verifyCredential: 'Verify Credential',
      downloadPdf: 'Download PDF',
      readArticle: 'Read Article',
      sendMessage: 'Send Message',
      sending: 'Sending...',
      close: 'Close',
      all: 'All',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      switchLang: 'አማርኛ',
      translating: 'Translating...',
      backToPortfolio: 'Public Portfolio',
      signOut: 'Sign Out',
    },
    categories: {
      all: 'All',
      fullStack: 'Full Stack',
      backendApi: 'Backend API',
      frontend: 'Frontend',
      cmsTools: 'CMS & Tools',
      database: 'Database',
      toolsDevOps: 'Tools & DevOps',
    },
    contact: {
      nameLabel: 'Your Name',
      namePlaceholder: 'Abebe Kebede',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Website development inquiry',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project timeline, goals, or role...',
      successTitle: 'Message received',
      successBody: 'Thank you for reaching out. Your message has been saved directly to the portfolio inbox.',
      errorFallback: 'Could not send your message. Please check all fields and try again.',
      emailDirect: 'Email',
      phoneDirect: 'Phone',
      locationDirect: 'Location',
      availabilityLabel: 'Availability',
    },
    modals: {
      technologies: 'Technologies',
      year: 'Year',
      category: 'Category',
      issuedBy: 'Issued by',
      issueDate: 'Date',
      credentialId: 'Credential ID',
      noFileUploaded: 'No PDF uploaded yet. You can upload one from Admin CMS > Resume.',
      noPreviewNote: 'Certificate preview ready — upload an official scan or PDF inside Admin CMS.',
    },
    footer: {
      adminAccess: 'Admin Login',
      language: 'Language',
      allRights: 'All rights reserved.',
    },
    empty: {
      projects: 'No projects in this category yet.',
      certificates: 'No certificates added yet.',
      blog: 'No published articles yet.',
      skills: 'No skills added yet.',
      timeline: 'No timeline entries added yet.',
      social: 'No social links added yet.',
      messages: 'Your inbox is clear. New contact form submissions will appear here.',
    },
    admin: {
      title: 'Portfolio CMS',
      subtitle: 'Manage every section without touching code',
      loginTitle: 'Admin Sign In',
      loginSubtitle: 'Sign in with your email and password to manage portfolio content, uploads, social links, and messages.',
      setupTitle: 'Create Admin Account',
      setupSubtitle: 'Set your email and password once to lock and unlock your private CMS dashboard.',
      email: 'Admin Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      signIn: 'Sign In',
      createAdmin: 'Save & Enter Dashboard',
      saveChanges: 'Save Changes',
      saving: 'Saving...',
      saved: 'Saved live',
      autoTranslateAm: 'Auto-translate to Amharic',
      autoTranslateEn: 'Auto-translate to English',
      uploadImage: 'Upload Image',
      uploadPdf: 'Upload PDF',
      uploading: 'Uploading...',
      replaceCv: 'Replace CV File',
      addNew: 'Add New',
      edit: 'Edit',
      remove: 'Remove',
      cancel: 'Cancel',
      englishField: 'English',
      amharicField: 'Amharic (አማርኛ)',
      unread: 'Unread',
      read: 'Read',
      replied: 'Replied',
      markRead: 'Mark Read',
      markReplied: 'Mark Replied',
      replyEmail: 'Reply via Email',
      sendReply: 'Send Reply',
      sendingReply: 'Sending...',
      replySubject: 'Subject',
      replyBody: 'Reply Message',
      replyPlaceholder: 'Write your reply to the visitor...',
      replySuccess: 'Email sent successfully.',
      replyFailed: 'Failed to send email.',
    },
  },
  am: {
    nav: {
      about: 'ስለ እኔ',
      projects: 'ፕሮጀክቶች',
      experience: 'ልምድ',
      blog: 'ብሎግ',
      contact: 'ያግኙኝ',
      hireMe: 'ይቅጠሩኝ',
      adminCms: 'አስተዳዳሪ',
    },
    sections: {
      aboutLabel: 'ስለ እኔ እና ክህሎት',
      aboutHeading: 'ከዳታቤዝ እስከ የተጠቃሚ ገጽ አስተማማኝ ስርዓቶችን መገንባት',
      skillsHeading: 'የቴክኒክ ክህሎቶች',
      projectsLabel: 'የተመረጡ ስራዎች',
      projectsHeading: 'ለእውነተኛ ዓለም የተገነቡ ፕሮጀክቶች',
      projectsSub: 'ለፍጥነት፣ ግልጽነት እና ቀላል ጥገና የተነደፉ ሙሉ-ስታክ አፕሊኬሽኖች፣ REST API እና CMS ሲስተሞች።',
      servicesLabel: 'አገልግሎቶች',
      servicesHeading: 'ለቡድንዎ ወይም ለድርጅትዎ እንዴት ልረዳ እችላለሁ',
      timelineLabel: 'ዳራ',
      timelineHeading: 'ትምህርት እና የስራ ልምድ',
      educationTitle: 'ትምህርት',
      experienceTitle: 'የስራ ልምድ',
      certificatesLabel: 'ማረጋገጫዎች',
      certificatesHeading: 'የምስክር ወረቀቶች እና ስልጠና',
      blogLabel: 'ጽሁፎች',
      blogHeading: 'የሶፍትዌር ምህንድስና ማስታወሻዎች',
      testimonialsLabel: 'ምስክርነቶች',
      testimonialsHeading: 'ደንበኞች እና ባልደረቦች የሚሉት',
      contactLabel: 'ያግኙኝ',
      quickLinks: 'ማውጫ',
      connectTitle: 'ማህበራዊ ገጾች',
    },
    actions: {
      downloadCv: 'CV ያውርዱ',
      viewCv: 'CV ይመልከቱ',
      cvPending: 'CV በአስተዳዳሪ ይጫናል',
      viewProject: 'ዝርዝር ይመልከቱ',
      sourceCode: 'GitHub',
      liveDemo: 'ቀጥታ ድረ-ገጽ',
      viewCertificate: 'ሰርተፊኬት ይመልከቱ',
      verifyCredential: 'ማረጋገጫ ይክፈቱ',
      downloadPdf: 'PDF ያውርዱ',
      readArticle: 'ጽሁፉን ያንብቡ',
      sendMessage: 'መልዕክት ላክ',
      sending: 'በመላክ ላይ...',
      close: 'ዝጋ',
      all: 'ሁሉም',
      lightMode: 'ብሩህ ገጽታ',
      darkMode: 'ጨለማ ገጽታ',
      switchLang: 'English',
      translating: 'በመተርጎም ላይ...',
      backToPortfolio: 'ወደ ፖርትፎሊዮ',
      signOut: 'ውጣ',
    },
    categories: {
      all: 'ሁሉም',
      fullStack: 'ሙሉ ስታክ',
      backendApi: 'ባክኤንድ API',
      frontend: 'ፍሮንትኤንድ',
      cmsTools: 'CMS እና መሳሪያዎች',
      database: 'ዳታቤዝ',
      toolsDevOps: 'መሳሪያዎች እና DevOps',
    },
    contact: {
      nameLabel: 'ስምዎ',
      namePlaceholder: 'አበበ ከበደ',
      emailLabel: 'ኢሜይል',
      emailPlaceholder: 'you@company.com',
      subjectLabel: 'ርዕስ',
      subjectPlaceholder: 'የድረ-ገጽ ስራ ጥያቄ',
      messageLabel: 'መልዕክት',
      messagePlaceholder: 'ስለ ፕሮጀክትዎ፣ ጊዜዎ ወይም የስራ እድሉ ይንገሩኝ...',
      successTitle: 'መልዕክትዎ ደርሷል',
      successBody: 'ስላገኙን እናመሰግናለን። መልዕክትዎ በቀጥታ ወደ አስተዳዳሪው የመልዕክት ሳጥን ተቀምጧል።',
      errorFallback: 'መልዕክትዎን መላክ አልተቻለም። እባክዎ ሁሉንም ቦታዎች ያረጋግጡ።',
      emailDirect: 'ኢሜይል',
      phoneDirect: 'ስልክ',
      locationDirect: 'አድራሻ',
      availabilityLabel: 'ዝግጁነት',
    },
    modals: {
      technologies: 'ቴክኖሎጂዎች',
      year: 'ዓመት',
      category: 'ምድብ',
      issuedBy: 'የሰጠው ተቋም',
      issueDate: 'ቀን',
      credentialId: 'የማረጋገጫ ቁጥር',
      noFileUploaded: 'እስካሁን PDF አልተጫነም። ከ Admin CMS > Resume መጫን ይችላሉ።',
      noPreviewNote: 'የምስክር ወረቀት ቅድመ-እይታ — በአስተዳዳሪ ገጽ ምስል ወይም PDF መጫን ይችላሉ።',
    },
    footer: {
      adminAccess: 'የአስተዳዳሪ መግቢያ',
      language: 'ቋንቋ',
      allRights: 'መብቱ በህግ የተጠበቀ ነው።',
    },
    empty: {
      projects: 'በዚህ ምድብ ውስጥ እስካሁን ፕሮጀክቶች የሉም።',
      certificates: 'እስካሁን የምስክር ወረቀቶች አልተጨመሩም።',
      blog: 'እስካሁን የታተሙ ጽሁፎች የሉም።',
      skills: 'እስካሁን ክህሎቶች አልተጨመሩም።',
      timeline: 'እስካሁን መረጃ አልተጨመረም።',
      social: 'እስካሁን ማህበራዊ ገጾች አልተጨመሩም።',
      messages: 'የመልዕክት ሳጥንዎ ባዶ ነው። አዲስ መልዕክቶች እዚህ ይታያሉ።',
    },
    admin: {
      title: 'ፖርትፎሊዮ CMS',
      subtitle: 'ኮድ ሳይነኩ ሁሉንም የገጹን ክፍሎች ያስተዳድሩ',
      loginTitle: 'የአስተዳዳሪ መግቢያ',
      loginSubtitle: 'ይዘቶችን፣ ፋይሎችን፣ ማህበራዊ ገጾችን እና መልዕክቶችን ለማስተዳደር በኢሜይል እና በይለፍ ቃል ይግቡ።',
      setupTitle: 'የአስተዳዳሪ መለያ ይፍጠሩ',
      setupSubtitle: 'የግል አስተዳዳሪ ገጽዎን ለመቆለፍ እና ለመጠቀም ኢሜይል እና የይለፍ ቃል አንድ ጊዜ ያስቀምጡ።',
      email: 'የአስተዳዳሪ ኢሜይል',
      password: 'የይለፍ ቃል',
      confirmPassword: 'የይለፍ ቃል ያረጋግጡ',
      signIn: 'ግባ',
      createAdmin: 'አስቀምጥ እና ግባ',
      saveChanges: 'ለውጦችን አስቀምጥ',
      saving: 'በማስቀመጥ ላይ...',
      saved: 'በቀጥታ ተቀምጧል',
      autoTranslateAm: 'ወደ አማርኛ በራስ ተርጉም',
      autoTranslateEn: 'ወደ እንግሊዝኛ በራስ ተርጉም',
      uploadImage: 'ምስል ጫን',
      uploadPdf: 'PDF ጫን',
      uploading: 'በመጫን ላይ...',
      replaceCv: 'CV ፋይል ቀይር',
      addNew: 'አዲስ ጨምር',
      edit: 'አርትዕ',
      remove: 'አስወግድ',
      cancel: 'ሰርዝ',
      englishField: 'እንግሊዝኛ',
      amharicField: 'አማርኛ',
      unread: 'ያልተነበበ',
      read: 'የተነበበ',
      replied: 'መልስ የተሰጠው',
      markRead: 'እንደተነበበ ምልክት አድርግ',
      markReplied: 'መልስ ተሰጥቷል',
      replyEmail: 'በኢሜይል መልስ',
      sendReply: 'መልስ ላክ',
      sendingReply: 'በመላክ ላይ...',
      replySubject: 'ርዕስ',
      replyBody: 'የመልስ መልዕክት',
      replyPlaceholder: 'ለጎብኚው የሚላከውን መልስ እዚህ ይጻፉ...',
      replySuccess: 'ኢሜይሉ በተሳካ ሁኔታ ተልኳል።',
      replyFailed: 'ኢሜይሉን መላክ አልተቻለም።',
    },
  },
};

export function categoryLabel(category: string, lang: Language): string {
  const dict = UI_TEXT[lang].categories;
  switch (category) {
    case 'All':
      return dict.all;
    case 'Full Stack':
      return dict.fullStack;
    case 'Backend API':
      return dict.backendApi;
    case 'Frontend':
      return dict.frontend;
    case 'CMS & Tools':
      return dict.cmsTools;
    case 'Database':
      return dict.database;
    case 'Tools & DevOps':
      return dict.toolsDevOps;
    default:
      return category;
  }
}
