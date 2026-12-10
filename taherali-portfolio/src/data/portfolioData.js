// ============================================================
// portfolioData.js — Single source of truth for Taherali Tharadara
// Strictly grounded in Taherali_Tharadara_Resume.pdf.
// Edit placeholders below to plug in missing links, screenshots, or keys.
// ============================================================

// ------------------------------------------------------------
// VERIFIED LINKS & NAMED PLACEHOLDERS
// ------------------------------------------------------------
export const GITHUB_URL = "https://github.com/TaherAli4429"; // Verified from resume PDF
export const LINKEDIN_URL = "https://linkedin.com/in/taheralitharadara-2321442b9"; // Verified from resume PDF
export const CERTIFICATES_DRIVE_URL =
  "https://drive.google.com/drive/folders/1U-zEZv8El-Xlo1NVv1osoEfC_NizAxJ4?usp=sharing"; // Verified from resume PDF

// Named placeholders for optional / unverified items
export const GITHUB_URL_PLACEHOLDER = GITHUB_URL; // Fallback profile URL
export const LINKEDIN_URL_PLACEHOLDER = LINKEDIN_URL; // Replace if handle updates
export const INSTAGRAM_URL_PLACEHOLDER = ""; // PLACEHOLDER_INSTAGRAM_URL
export const WHATSAPP_URL_PLACEHOLDER = ""; // PLACEHOLDER_WHATSAPP_URL

// Project repository & demo placeholders (fallback cleanly to GITHUB_URL when empty)
export const PROJECT_FD_GREENS_REPO_PLACEHOLDER = ""; // PLACEHOLDER_FD_GREENSBYINSPIRE_REPO_URL
export const PROJECT_BBS_ADMIN_REPO_PLACEHOLDER = ""; // PLACEHOLDER_BBS_ADMINPANEL_REPO_URL
export const PROJECT_AI_CAREERSYNC_REPO_PLACEHOLDER = ""; // PLACEHOLDER_AI_CAREERSYNC_REPO_URL

export const PROJECT_FD_GREENS_DEMO_PLACEHOLDER = ""; // PLACEHOLDER_FD_GREENSBYINSPIRE_DEMO_URL
export const PROJECT_BBS_ADMIN_DEMO_PLACEHOLDER = ""; // PLACEHOLDER_BBS_ADMINPANEL_DEMO_URL
export const PROJECT_AI_CAREERSYNC_DEMO_PLACEHOLDER = ""; // PLACEHOLDER_AI_CAREERSYNC_DEMO_URL

// Project screenshot placeholders (null renders phone/browser device UI mockups)
export const PROJECT_FD_GREENS_SCREENSHOT = null; // PLACEHOLDER_FD_GREENSBYINSPIRE_SCREENSHOT
export const PROJECT_BBS_ADMIN_SCREENSHOT = null; // PLACEHOLDER_BBS_ADMINPANEL_SCREENSHOT
export const PROJECT_AI_CAREERSYNC_SCREENSHOT = null; // PLACEHOLDER_AI_CAREERSYNC_SCREENSHOT

// Certificate slots (replace placeholder thumbnails/links when image files are added)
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
      "Official Google Drive certificates folder linked directly in my resume.",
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
      "Add verified certificate title, issuer, image path, and verification link in portfolioData.js.",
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
      "Add verified certificate title, issuer, image path, and verification link in portfolioData.js.",
  },
];

// EmailJS keys (falls back to prefilled mailto: draft when unset)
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
  tabAwayTitle: "Portfolio Open — Taherali Tharadara",
  tabActiveTitle: "Taherali Tharadara — Flutter Developer & Backend Engineer",
  hireMeClipboardMessage:
    "Hi Taherali, I reviewed your portfolio and would like to connect regarding a software engineering opportunity.",
  heroSubtitle:
    "1 year 8 months building cross-platform Flutter apps, REST APIs, and Java / Spring Boot backend foundations.",
  summary:
    "Flutter developer with 1 year 8 months of internship experience building cross-platform apps with Flutter and Dart, REST API integration, and responsive UIs, paired with backend fundamentals in Java, Python, Spring Boot, and MySQL.",
};

export const socialLinks = {
  github: GITHUB_URL_PLACEHOLDER,
  linkedin: LINKEDIN_URL_PLACEHOLDER,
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
// 01 — ABOUT (Resume facts & real counters only)
// ------------------------------------------------------------
export const aboutContent = {
  index: "01",
  eyebrow: "01 — About",
  heading: "About Me",
  scrubParagraph:
    "I'm Taherali Tharadara, a Flutter Developer and Backend Engineer in Bengaluru pursuing an MCA at REVA University (2025–2027) after completing my BCA at Hemchandracharya North Gujarat University (2022–2025). During 1 year 8 months at Inspire Software Co., I shipped cross-platform Flutter and Dart interfaces with MVVM architecture, state management, and REST APIs alongside Java, Python, Spring Boot, and MySQL.",
  interests: [
    "Software engineering",
    "Backend systems",
    "Java",
    "Scalable applications",
  ],
  floatingTech: ["Flutter", "Dart", "Java", "Spring Boot", "MySQL", "REST APIs"],
  counters: [
    { target: 1.8, decimals: 1, suffix: " yrs", label: "Internship Experience" },
    { target: 3, decimals: 0, suffix: "", label: "Projects Built" },
    { target: 4, decimals: 0, suffix: "", label: "Languages Used" },
  ],
};

// ------------------------------------------------------------
// 02 — SKILLS
// ------------------------------------------------------------
export const skillsContent = {
  index: "02",
  eyebrow: "02 — Skills",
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
      skills: ["Flutter", "Cross-platform", "MVVM", "State Management"],
    },
    {
      id: "backend",
      title: "Backend",
      skills: ["Spring Boot", "REST APIs", "MySQL", "API Integration"],
    },
    {
      id: "tools",
      title: "Tools",
      skills: ["Git", "GitHub", "Postman", "Debugging"],
    },
  ],
  marqueeRowA: ["Flutter", "Dart", "Java", "Spring Boot", "Python", "MySQL"],
  marqueeRowB: ["C", "REST APIs", "MVVM", "DSA", "Git", "GitHub", "Postman"],
};

// ------------------------------------------------------------
// 03 — MY PROCESS
// ------------------------------------------------------------
export const processContent = {
  index: "03",
  eyebrow: "03 — Process",
  badge: "My Process",
  heading: "From architecture to shipped mobile builds.",
  steps: [
    {
      number: "01",
      tag: "Flow & Spec",
      title: "Understand",
      description:
        "Break down feature requirements, user journeys, and screen states before writing application code.",
    },
    {
      number: "02",
      tag: "MVVM / MySQL",
      title: "Design",
      description:
        "Structure clean MVVM or MVC layers, MySQL tables, and predictable API response payloads.",
    },
    {
      number: "03",
      tag: "Dart & Widgets",
      title: "Build Flutter UI",
      description:
        "Assemble responsive Flutter layouts with reusable Dart widgets, smooth navigation, and state management.",
    },
    {
      number: "04",
      tag: "REST & Postman",
      title: "Integrate APIs",
      description:
        "Wire mobile views to Spring Boot / REST endpoints and verify payloads cleanly with Postman.",
    },
    {
      number: "05",
      tag: "Debug & Git",
      title: "Test & Ship",
      description:
        "Profile runtime bugs, refine frame responsiveness, and ship collaboratively through Git & GitHub.",
    },
  ],
};

// ------------------------------------------------------------
// 04 — PROJECTS (Resume-only)
// ------------------------------------------------------------
export const projectsContent = {
  index: "04",
  eyebrow: "04 — Projects",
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
        "A grocery delivery application in Flutter where users search items, keep a persistent shopping cart, manage delivery addresses, and place orders backed by REST integration.",
      highlights: [
        "Product search & discovery",
        "Persistent cart management",
        "Delivery addresses & orders",
      ],
      tags: ["Flutter", "Dart", "REST APIs", "Persistent Cart", "Backend"],
      githubUrl: PROJECT_FD_GREENS_REPO_PLACEHOLDER || GITHUB_URL_PLACEHOLDER,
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
        "Cross-platform Flutter application for finding, inspecting, and reserving banquet halls across weddings, parties, and corporate events with performance-minded UI flows.",
      highlights: [
        "Browse banquet venues",
        "Inspect venue details",
        "Reserve halls & manage bookings",
      ],
      tags: ["Flutter", "Dart", "Cross-Platform", "Booking Flows", "Performance"],
      githubUrl: PROJECT_BBS_ADMIN_REPO_PLACEHOLDER || GITHUB_URL_PLACEHOLDER,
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
        "Career development platform powered by Google Gemini AI offering resume analysis, personalized coaching, skill-gap analytics, and AI-driven job matching.",
      highlights: [
        "Gemini resume analysis",
        "Skill-gap analytics",
        "AI coaching & job matching",
      ],
      tags: ["Google Gemini", "Resume Analysis", "Career Coaching", "Skill-Gap Analytics"],
      githubUrl: PROJECT_AI_CAREERSYNC_REPO_PLACEHOLDER || GITHUB_URL_PLACEHOLDER,
      isProfileFallback: !PROJECT_AI_CAREERSYNC_REPO_PLACEHOLDER,
      liveUrl: PROJECT_AI_CAREERSYNC_DEMO_PLACEHOLDER || null,
      screenshot: PROJECT_AI_CAREERSYNC_SCREENSHOT,
    },
  ],
};

// ------------------------------------------------------------
// 05 — EXPERIENCE (Resume-only)
// ------------------------------------------------------------
export const experienceContent = {
  index: "05",
  eyebrow: "05 — Experience",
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
        "Built cross-platform mobile applications with Flutter and Dart using MVVM architecture.",
        "Implemented responsive interfaces via reusable widgets, navigation, and state management.",
        "Connected mobile screens to backend endpoints through REST API integration.",
        "Debugged issues and tested application builds to improve stability and speed.",
        "Collaborated closely with teammates across iterative product updates.",
      ],
      tech: ["Flutter", "Dart", "MVVM", "State Management", "REST APIs", "Debugging"],
    },
  ],
  shippedHighlights: [
    { label: "Architecture", value: "MVVM & Reusable Widgets" },
    { label: "Backend Sync", value: "REST API Integration" },
    { label: "Stability", value: "Debugging & Performance Testing" },
  ],
};

// ------------------------------------------------------------
// 06 — EDUCATION (Resume-only)
// ------------------------------------------------------------
export const educationContent = {
  index: "06",
  eyebrow: "06 — Education",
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

// ------------------------------------------------------------
// 07 — CERTIFICATES & 08 — CONTACT EYEBROWS
// ------------------------------------------------------------
export const certificatesContent = {
  index: "07",
  eyebrow: "07 — Certificates",
  badge: "Certifications",
  heading: "Archive & Credentials",
};

export const contactContent = {
  index: "08",
  eyebrow: "08 — Contact",
};
