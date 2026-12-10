// ============================================================
// portfolioData.js — Single source of truth for Taherali Tharadara
// Strictly grounded in Taherali_Tharadara_Resume.pdf.
// Edit placeholders below to plug in screenshots, social links, or keys.
// ============================================================

// ------------------------------------------------------------
// VERIFIED LINKS & NAMED PLACEHOLDERS
// ------------------------------------------------------------
export const GITHUB_URL = "https://github.com/TaherAli4429"; // Verified from resume PDF
export const LINKEDIN_URL = "https://linkedin.com/in/taheralitharadara-2321442b9"; // Verified from resume PDF
export const CERTIFICATES_DRIVE_URL =
  "https://drive.google.com/drive/folders/1U-zEZv8El-Xlo1NVv1osoEfC_NizAxJ4?usp=sharing"; // Verified from resume PDF

// Social placeholders (add URLs when available)
export const INSTAGRAM_URL_PLACEHOLDER = ""; // PLACEHOLDER_INSTAGRAM_URL
export const WHATSAPP_URL_PLACEHOLDER = ""; // PLACEHOLDER_WHATSAPP_URL

// Project repository & demo placeholders (fallback to GITHUB_URL when empty)
export const PROJECT_FD_GREENS_REPO_PLACEHOLDER = ""; // PLACEHOLDER_FD_GREENSBYINSPIRE_REPO_URL
export const PROJECT_BBS_ADMIN_REPO_PLACEHOLDER = ""; // PLACEHOLDER_BBS_ADMINPANEL_REPO_URL
export const PROJECT_AI_CAREERSYNC_REPO_PLACEHOLDER = ""; // PLACEHOLDER_AI_CAREERSYNC_REPO_URL

export const PROJECT_FD_GREENS_DEMO_PLACEHOLDER = ""; // PLACEHOLDER_FD_GREENSBYINSPIRE_DEMO_URL
export const PROJECT_BBS_ADMIN_DEMO_PLACEHOLDER = ""; // PLACEHOLDER_BBS_ADMINPANEL_DEMO_URL
export const PROJECT_AI_CAREERSYNC_DEMO_PLACEHOLDER = ""; // PLACEHOLDER_AI_CAREERSYNC_DEMO_URL

// Project screenshot placeholders (null renders sleek phone/device UI mockups)
export const PROJECT_FD_GREENS_SCREENSHOT = null; // PLACEHOLDER_FD_GREENSBYINSPIRE_SCREENSHOT
export const PROJECT_BBS_ADMIN_SCREENSHOT = null; // PLACEHOLDER_BBS_ADMINPANEL_SCREENSHOT
export const PROJECT_AI_CAREERSYNC_SCREENSHOT = null; // PLACEHOLDER_AI_CAREERSYNC_SCREENSHOT

// Certificate card items (add local WebP/PNG certificate images when available)
export const CERTIFICATE_PLACEHOLDERS = [
  {
    id: "cert-drive-archive",
    title: "All Certificates Archive",
    issuer: "Resume Verified Drive Folder",
    year: "Verified",
    image: null, // PLACEHOLDER_CERT_ARCHIVE_IMAGE
    url: CERTIFICATES_DRIVE_URL,
    isPlaceholder: false,
    description:
      "Official Google Drive certificates collection linked directly from my resume PDF.",
  },
  {
    id: "cert-slot-01",
    title: "Certificate Placeholder 01",
    issuer: "PLACEHOLDER_ISSUER_01",
    year: "YYYY",
    image: null, // PLACEHOLDER_CERT_IMAGE_01
    url: "", // PLACEHOLDER_CERT_VERIFY_URL_01
    isPlaceholder: true,
    description:
      "Replace with certificate title, issuer, thumbnail image, and verification URL in portfolioData.js.",
  },
  {
    id: "cert-slot-02",
    title: "Certificate Placeholder 02",
    issuer: "PLACEHOLDER_ISSUER_02",
    year: "YYYY",
    image: null, // PLACEHOLDER_CERT_IMAGE_02
    url: "", // PLACEHOLDER_CERT_VERIFY_URL_02
    isPlaceholder: true,
    description:
      "Replace with certificate title, issuer, thumbnail image, and verification URL in portfolioData.js.",
  },
];

// EmailJS placeholders (falls back to prefilled mailto: draft until configured)
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "", // PLACEHOLDER_VITE_EMAILJS_SERVICE_ID
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "", // PLACEHOLDER_VITE_EMAILJS_TEMPLATE_ID
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "", // PLACEHOLDER_VITE_EMAILJS_PUBLIC_KEY
};

// ------------------------------------------------------------
// PERSONAL IDENTITY
// ------------------------------------------------------------
export const personalInfo = {
  name: "Taherali Tharadara",
  firstName: "Taherali",
  lastName: "Tharadara",
  brandName: "Taher",
  role: "Flutter Developer & Backend Engineer",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  phone: "+91 7984101767",
  phoneHref: "tel:+917984101767",
  email: "tharadrataher@gmail.com",
  resumeUrl: "/Taherali_Tharadara_Resume.pdf",
  resumeFileName: "Taherali_Tharadara_Resume.pdf",
  hireMeClipboardMessage:
    "Hi Taherali, I reviewed your portfolio and would like to connect regarding a software engineering opportunity.",
  heroSubtitle:
    "1 yr 8 mo building cross-platform Flutter apps, REST API integrations, and Spring Boot backend foundations.",
  summary:
    "Flutter developer with 1 year 8 months of internship experience building cross-platform mobile apps with Flutter and Dart, REST API integration, responsive UIs; backend fundamentals in Java, Python, Spring Boot, MySQL.",
};

export const socialLinks = {
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
  instagram: INSTAGRAM_URL_PLACEHOLDER,
  whatsapp: WHATSAPP_URL_PLACEHOLDER,
  email: `mailto:${personalInfo.email}`,
  certificatesArchive: CERTIFICATES_DRIVE_URL,
};

export const navigationLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "process", label: "Process", href: "#process" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];

// ------------------------------------------------------------
// ABOUT (Resume facts & real counters only)
// ------------------------------------------------------------
export const aboutContent = {
  heading: "About Me",
  scrubParagraph:
    "I'm Taherali Tharadara, a Flutter Developer and Backend Engineer in Bengaluru pursuing an MCA at REVA University (2025–2027) after completing my BCA at Hemchandracharya North Gujarat University (2022–2025). Over 1 year and 8 months at Inspire Software Co., I built cross-platform Flutter and Dart apps using MVVM, reusable widgets, state management, and REST APIs alongside Java, Python, Spring Boot, and MySQL.",
  interests: [
    "Software engineering",
    "Backend systems",
    "Java",
    "Scalable applications",
  ],
  floatingTech: ["Flutter", "Dart", "Java", "Spring Boot", "MySQL", "REST APIs"],
  counters: [
    { target: 1.8, decimals: 1, suffix: " yrs", label: "Internship Experience" },
    { target: 3, decimals: 0, suffix: "", label: "Resume Projects" },
    { target: 4, decimals: 0, suffix: "", label: "Core Languages" },
  ],
};

// ------------------------------------------------------------
// SKILLS (4 cards + 2 opposing marquees; NO percentage bars)
// ------------------------------------------------------------
export const skillsContent = {
  badge: "Technical Stack",
  heading: "Languages, Mobile & Backend.",
  cards: [
    {
      id: "languages",
      title: "Languages & Core",
      skills: ["Dart", "Java", "Python", "C", "DSA", "OOP", "MVC"],
    },
    {
      id: "mobile",
      title: "Mobile",
      skills: ["Flutter", "Cross-platform Apps", "MVVM", "State Management"],
    },
    {
      id: "backend",
      title: "Backend & Data",
      skills: ["Spring Boot", "REST APIs", "MySQL", "API Integration"],
    },
    {
      id: "tools",
      title: "Tools & Testing",
      skills: ["Git", "GitHub", "Postman", "Debugging"],
    },
  ],
  marqueeRowA: [
    "Flutter",
    "Dart",
    "Java",
    "Spring Boot",
    "Python",
    "MySQL",
  ],
  marqueeRowB: [
    "C",
    "REST APIs",
    "MVVM",
    "DSA",
    "Git",
    "GitHub",
    "Postman",
  ],
};

// ------------------------------------------------------------
// MY PROCESS (Numbered tag cards along scroll-drawn SVG path)
// ------------------------------------------------------------
export const processContent = {
  badge: "My Process",
  heading: "From architecture to shipped mobile builds.",
  steps: [
    {
      number: "01",
      tag: "Flow & Spec",
      title: "Understand",
      description:
        "Clarify user flows, screen states, and data requirements before writing application logic.",
    },
    {
      number: "02",
      tag: "MVVM / MySQL",
      title: "Design",
      description:
        "Structure MVVM or MVC modules, relational MySQL schemas, and clean API payload contracts.",
    },
    {
      number: "03",
      tag: "Dart & Widgets",
      title: "Build Flutter UI",
      description:
        "Compose responsive Dart screens using reusable widgets, smooth navigation, and predictable state.",
    },
    {
      number: "04",
      tag: "REST & Postman",
      title: "Integrate APIs",
      description:
        "Connect mobile clients to Spring Boot / REST endpoints and validate requests using Postman.",
    },
    {
      number: "05",
      tag: "Debug & Git",
      title: "Test & Ship",
      description:
        "Debug runtime edge cases, optimize widget performance, and collaborate cleanly via Git & GitHub.",
    },
  ],
};

// ------------------------------------------------------------
// PROJECTS (Resume-only)
// ------------------------------------------------------------
export const projectsContent = {
  badge: "Selected Work",
  heading: "Featured Projects",
  projects: [
    {
      id: "fd-greensbyinspire",
      number: "01",
      title: "Fd_greensbyinspire",
      category: "Grocery Delivery App",
      deviceType: "phone",
      isFlagship: false,
      description:
        "Grocery delivery Flutter application where users search products, manage a persistent shopping cart, configure delivery addresses, and place orders with full backend REST integration.",
      highlights: [
        "Product search & browse",
        "Persistent cart state",
        "Delivery addresses & orders",
      ],
      tags: ["Flutter", "Dart", "REST APIs", "Backend Integration", "Persistent Cart"],
      githubUrl: PROJECT_FD_GREENS_REPO_PLACEHOLDER || GITHUB_URL,
      isProfileFallback: !PROJECT_FD_GREENS_REPO_PLACEHOLDER,
      liveUrl: PROJECT_FD_GREENS_DEMO_PLACEHOLDER || null,
      screenshot: PROJECT_FD_GREENS_SCREENSHOT,
    },
    {
      id: "bbs-adminpanel",
      number: "02",
      title: "bbs_adminpanel",
      category: "Banquet Booking System",
      deviceType: "phone",
      isFlagship: false,
      description:
        "Cross-platform Flutter application designed to browse venues, inspect hall details, and reserve banquet halls for weddings, parties, and corporate events with performance and scalability in mind.",
      highlights: [
        "Browse & view banquet halls",
        "Manage event bookings",
        "Cross-platform scalable UI",
      ],
      tags: ["Flutter", "Dart", "Cross-Platform", "Booking System", "Performance"],
      githubUrl: PROJECT_BBS_ADMIN_REPO_PLACEHOLDER || GITHUB_URL,
      isProfileFallback: !PROJECT_BBS_ADMIN_REPO_PLACEHOLDER,
      liveUrl: PROJECT_BBS_ADMIN_DEMO_PLACEHOLDER || null,
      screenshot: PROJECT_BBS_ADMIN_SCREENSHOT,
    },
    {
      id: "ai-careersync",
      number: "03",
      title: "AI CareerSync",
      category: "Flagship · Google Gemini AI",
      deviceType: "browser",
      isFlagship: true,
      description:
        "Career development platform powered by Google Gemini AI providing intelligent resume analysis, personalized career coaching, skill-gap analytics, and AI-driven job matching.",
      highlights: [
        "Gemini resume analysis",
        "Skill-gap analytics",
        "AI coaching & job matching",
      ],
      tags: ["Google Gemini AI", "Resume Analysis", "Career Coaching", "Skill-Gap Analytics"],
      githubUrl: PROJECT_AI_CAREERSYNC_REPO_PLACEHOLDER || GITHUB_URL,
      isProfileFallback: !PROJECT_AI_CAREERSYNC_REPO_PLACEHOLDER,
      liveUrl: PROJECT_AI_CAREERSYNC_DEMO_PLACEHOLDER || null,
      screenshot: PROJECT_AI_CAREERSYNC_SCREENSHOT,
    },
  ],
};

// ------------------------------------------------------------
// EXPERIENCE (Resume-only)
// ------------------------------------------------------------
export const experienceContent = {
  badge: "Experience",
  heading: "Work Experience",
  entries: [
    {
      id: "inspire-software-co",
      role: "Flutter Developer Intern",
      organization: "Inspire Software Co.",
      location: "Siddhpur, Gujarat, India",
      duration: "Mar 2024 – Oct 2025",
      tenure: "1 yr 8 mo",
      bullets: [
        "Developed cross-platform mobile apps in Flutter and Dart following MVVM architecture.",
        "Built responsive UIs with reusable widgets, app navigation, and state management.",
        "Integrated REST APIs to connect mobile applications with backend services.",
        "Debugged and tested applications to improve performance and reliability.",
        "Collaborated with the development team across feature delivery.",
      ],
      tech: ["Flutter", "Dart", "MVVM", "State Management", "REST APIs", "Debugging"],
    },
  ],
  shippedHighlights: [
    { label: "Architecture", value: "MVVM & Reusable Widgets" },
    { label: "Connectivity", value: "REST API Integration" },
    { label: "Quality", value: "Performance Debugging & Testing" },
  ],
};

// ------------------------------------------------------------
// EDUCATION (Resume-only)
// ------------------------------------------------------------
export const educationContent = {
  badge: "Education",
  heading: "Academic Foundation",
  degrees: [
    {
      id: "reva-mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "REVA University",
      location: "Bengaluru, India",
      duration: "2025 – 2027",
      status: "Pursuing",
      isPursuing: true,
    },
    {
      id: "hngu-bca",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Hemchandracharya North Gujarat University",
      location: "Gujarat, India",
      duration: "2022 – 2025",
      status: "Completed",
      isPursuing: false,
    },
  ],
};
