// ============================================================
// portfolioData.js — Centralized configuration & placeholders for Taherali Tharadara
// Edit ONLY this file to update links, screenshots, certificates, or text.
// Every fact is derived strictly from Taherali_Tharadara_Resume.pdf.
// ============================================================

// ------------------------------------------------------------
// VERIFIED LINKS & NAMED PLACEHOLDERS
// ------------------------------------------------------------
export const GITHUB_URL = "https://github.com/TaherAli4429";
export const LINKEDIN_URL = "https://linkedin.com/in/taheralitharadara-2321442b9";
export const CERTIFICATES_DRIVE_URL =
  "https://drive.google.com/drive/folders/1U-zEZv8El-Xlo1NVv1osoEfC_NizAxJ4?usp=sharing";

// Optional social placeholders (add URLs when you want them shown in SocialDock)
export const INSTAGRAM_URL = ""; // PLACEHOLDER_INSTAGRAM_URL
export const WHATSAPP_URL = ""; // PLACEHOLDER_WHATSAPP_URL

// Project repository URLs (fill with exact repo links when published; falls back to GITHUB_URL)
export const PROJECT_FD_GREENSBYINSPIRE_REPO_URL = ""; // PLACEHOLDER_FD_GREENSBYINSPIRE_REPO
export const PROJECT_BBS_ADMINPANEL_REPO_URL = ""; // PLACEHOLDER_BBS_ADMINPANEL_REPO
export const PROJECT_AI_CAREERSYNC_REPO_URL = ""; // PLACEHOLDER_AI_CAREERSYNC_REPO

// Project live demo URLs (fill when hosted)
export const PROJECT_FD_GREENSBYINSPIRE_DEMO_URL = ""; // PLACEHOLDER_FD_GREENSBYINSPIRE_DEMO
export const PROJECT_BBS_ADMINPANEL_DEMO_URL = ""; // PLACEHOLDER_BBS_ADMINPANEL_DEMO
export const PROJECT_AI_CAREERSYNC_DEMO_URL = ""; // PLACEHOLDER_AI_CAREERSYNC_DEMO

// Project screenshot asset URLs/imports (null renders device mockup frames)
export const PROJECT_FD_GREENSBYINSPIRE_SCREENSHOT = null; // PLACEHOLDER_FD_GREENSBYINSPIRE_SCREENSHOT
export const PROJECT_BBS_ADMINPANEL_SCREENSHOT = null; // PLACEHOLDER_BBS_ADMINPANEL_SCREENSHOT
export const PROJECT_AI_CAREERSYNC_SCREENSHOT = null; // PLACEHOLDER_AI_CAREERSYNC_SCREENSHOT

// Certificate entries (populate with local images/PDFs when ready alongside CERTIFICATES_DRIVE_URL)
export const CERTIFICATE_ITEMS = [
  {
    id: "cert-archive-drive",
    title: "All Certificates Archive",
    issuer: "Google Drive Folder (Resume Link)",
    year: "Verified",
    image: null, // PLACEHOLDER_CERT_IMAGE_1
    url: CERTIFICATES_DRIVE_URL,
    isPlaceholder: false,
    note: "Complete collection of verified certificates linked directly from my resume.",
  },
  {
    id: "cert-slot-1",
    title: "Certificate Slot 01",
    issuer: "PLACEHOLDER_ISSUER",
    year: "YYYY",
    image: null, // PLACEHOLDER_CERT_IMAGE_2
    url: "", // PLACEHOLDER_CERT_URL_2
    isPlaceholder: true,
    note: "Add certificate image path and verification URL in src/data/portfolioData.js.",
  },
  {
    id: "cert-slot-2",
    title: "Certificate Slot 02",
    issuer: "PLACEHOLDER_ISSUER",
    year: "YYYY",
    image: null, // PLACEHOLDER_CERT_IMAGE_3
    url: "", // PLACEHOLDER_CERT_URL_3
    isPlaceholder: true,
    note: "Add certificate image path and verification URL in src/data/portfolioData.js.",
  },
];

// EmailJS optional keys (contact form opens prefilled mailto: draft until filled)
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
  title: "Flutter Developer & Backend Engineer",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  phone: "+91 7984101767",
  phoneHref: "tel:+917984101767",
  email: "tharadrataher@gmail.com",
  resumeUrl: "/Taherali_Tharadara_Resume.pdf",
  resumeFileName: "Taherali_Tharadara_Resume.pdf",
  heroSummary:
    "Flutter apps, REST APIs, and Spring Boot backends — 1 year 8 months shipping cross-platform mobile products.",
  summary:
    "Flutter Developer with 1 year 8 months of internship experience building cross-platform mobile apps with Flutter and Dart. Experienced in REST API integration and responsive UIs, with backend fundamentals in Java, Python, Spring Boot and MySQL.",
};

export const socialLinks = {
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
  instagram: INSTAGRAM_URL,
  whatsapp: WHATSAPP_URL,
  email: `mailto:${personalInfo.email}`,
  certificatesArchive: CERTIFICATES_DRIVE_URL,
};

export const navigationLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];

// ------------------------------------------------------------
// ABOUT (Resume-only facts & real counters)
// ------------------------------------------------------------
export const aboutContent = {
  badge: "About Me",
  headline: "Flutter developer building mobile UIs and backend foundations.",
  paragraphs: [
    "I'm Taherali Tharadara, a Flutter Developer and Backend Engineer based in Bengaluru, pursuing my Master of Computer Applications (MCA) at REVA University (2025–2027) after completing my BCA at Hemchandracharya North Gujarat University (2022–2025).",
    "Across 1 year and 8 months as a Flutter Developer Intern at Inspire Software Co., I built cross-platform mobile apps with Flutter and Dart following MVVM architecture—crafting reusable widgets, navigation, state management, and REST API communication.",
    "Outside mobile UIs, I work with Java, Python, Spring Boot, MySQL, Data Structures, Algorithms, and MVC architecture—focusing on software engineering, backend systems, and scalable applications.",
  ],
  highlights: ["Flutter & Dart", "MVVM", "REST APIs", "Java", "Spring Boot", "MySQL"],
  interests: ["Software engineering", "Backend systems", "Java", "Scalable applications"],
  counters: [
    { target: 1.8, decimals: 1, suffix: " yr", label: "Internship Experience" },
    { target: 3, decimals: 0, suffix: "", label: "Featured Projects" },
    { target: 4, decimals: 0, suffix: "", label: "Core Languages" },
  ],
};

// ------------------------------------------------------------
// SKILLS (Grouped cards + two marquee rows; NO percentage bars)
// ------------------------------------------------------------
export const skillsContent = {
  badge: "Technical Skills",
  headline: "Stack & fundamentals.",
  groups: [
    {
      id: "mobile",
      title: "Mobile",
      skills: ["Flutter", "Dart", "Cross-platform Development", "MVVM Architecture"],
    },
    {
      id: "backend",
      title: "Backend & Data",
      skills: ["Spring Boot", "REST APIs", "MySQL", "API Integration"],
    },
    {
      id: "languages",
      title: "Languages & CS",
      skills: ["Dart", "Java", "Python", "C", "DSA", "OOP", "MVC Architecture"],
    },
    {
      id: "tools",
      title: "Tools & Quality",
      skills: ["Git", "GitHub", "Postman", "Debugging"],
    },
  ],
  marqueeRowA: [
    { id: "flutter", label: "Flutter" },
    { id: "dart", label: "Dart" },
    { id: "java", label: "Java" },
    { id: "springboot", label: "Spring Boot" },
    { id: "python", label: "Python" },
    { id: "mysql", label: "MySQL" },
  ],
  marqueeRowB: [
    { id: "c", label: "C" },
    { id: "rest", label: "REST APIs" },
    { id: "mvvm", label: "MVVM" },
    { id: "git", label: "Git" },
    { id: "github", label: "GitHub" },
    { id: "postman", label: "Postman" },
  ],
};

// ------------------------------------------------------------
// PROCESS (Scroll-drawn SVG workflow)
// ------------------------------------------------------------
export const processContent = {
  badge: "Engineering Approach",
  headline: "How I build applications.",
  steps: [
    {
      number: "01",
      title: "Model Data & Requirements",
      description:
        "Map screen flows, relational MySQL tables, and clear MVVM/MVC responsibilities before writing widgets.",
    },
    {
      number: "02",
      title: "Compose Reusable Flutter UI",
      description:
        "Build responsive cross-platform layouts in Dart with modular widgets, navigation routes, and state management.",
    },
    {
      number: "03",
      title: "Build & Connect REST APIs",
      description:
        "Pair Spring Boot / Java backend fundamentals with reliable HTTP integration and Postman verification.",
    },
    {
      number: "04",
      title: "Debug, Test & Refine",
      description:
        "Resolve edge cases, profile widget rebuilds for smooth frame rates, and collaborate cleanly via Git & GitHub.",
    },
  ],
};

// ------------------------------------------------------------
// PROJECTS (Resume-only)
// ------------------------------------------------------------
export const projectsContent = {
  badge: "Featured Work",
  headline: "Selected projects.",
  projects: [
    {
      id: "fd-greensbyinspire",
      number: "01",
      title: "Fd_greensbyinspire",
      category: "Grocery Delivery App",
      role: "Flutter Developer",
      deviceType: "phone",
      description:
        "Complete Flutter grocery delivery mobile application with backend integration, modern UI design, and persistent cart management—allowing users to search products, manage carts, configure delivery addresses, and place orders.",
      highlights: [
        "Product search & catalog browsing",
        "Persistent shopping cart management",
        "Delivery address management & order placement",
      ],
      tags: ["Flutter", "Dart", "REST APIs", "Backend Integration", "Persistent Cart"],
      githubUrl: PROJECT_FD_GREENSBYINSPIRE_REPO_URL || GITHUB_URL,
      isProfileFallback: !PROJECT_FD_GREENSBYINSPIRE_REPO_URL,
      liveUrl: PROJECT_FD_GREENSBYINSPIRE_DEMO_URL || null,
      screenshot: PROJECT_FD_GREENSBYINSPIRE_SCREENSHOT,
    },
    {
      id: "bbs-adminpanel",
      number: "02",
      title: "bbs_adminpanel",
      category: "Banquet Booking System",
      role: "Cross-Platform Flutter Developer",
      deviceType: "phone",
      description:
        "Cross-platform Flutter application designed to streamline finding and reserving banquet halls for weddings, parties, and corporate events—built with a user-friendly interface to browse venues, inspect details, and manage bookings at scale.",
      highlights: [
        "Browse banquet venues & view full details",
        "Reserve halls for weddings, parties & corporate events",
        "Designed for performance and scalability",
      ],
      tags: ["Flutter", "Dart", "Cross-Platform", "Booking Management", "Scalable UI"],
      githubUrl: PROJECT_BBS_ADMINPANEL_REPO_URL || GITHUB_URL,
      isProfileFallback: !PROJECT_BBS_ADMINPANEL_REPO_URL,
      liveUrl: PROJECT_BBS_ADMINPANEL_DEMO_URL || null,
      screenshot: PROJECT_BBS_ADMINPANEL_SCREENSHOT,
    },
    {
      id: "ai-careersync",
      number: "03",
      title: "AI CareerSync",
      category: "AI-Powered Career Platform",
      role: "Application Developer",
      deviceType: "browser",
      description:
        "Career development platform powered by Google Gemini AI providing intelligent resume analysis, personalized career coaching, skill-gap analytics, and AI-driven job matching.",
      highlights: [
        "Intelligent resume analysis with Google Gemini AI",
        "Personalized career coaching & skill-gap analytics",
        "AI-driven job matching workflows",
      ],
      tags: ["Google Gemini AI", "Resume Analysis", "Skill-Gap Analytics", "Job Matching"],
      githubUrl: PROJECT_AI_CAREERSYNC_REPO_URL || GITHUB_URL,
      isProfileFallback: !PROJECT_AI_CAREERSYNC_REPO_URL,
      liveUrl: PROJECT_AI_CAREERSYNC_DEMO_URL || null,
      screenshot: PROJECT_AI_CAREERSYNC_SCREENSHOT,
    },
  ],
};

// ------------------------------------------------------------
// EXPERIENCE (Resume-only)
// ------------------------------------------------------------
export const experienceContent = {
  badge: "Experience",
  headline: "Professional experience.",
  entries: [
    {
      id: "inspire-software-co",
      role: "Flutter Developer Intern",
      organization: "Inspire Software Co.",
      location: "Siddhpur, Gujarat, India",
      duration: "Mar 2024 – Oct 2025",
      tenure: "1 yr 8 mo",
      bullets: [
        "Developed cross-platform mobile apps with Flutter and Dart following MVVM architecture.",
        "Built responsive UIs using reusable widgets, app navigation, and state management.",
        "Integrated REST APIs to connect mobile applications with backend services.",
        "Debugged and tested applications to improve runtime performance and user experience.",
        "Collaborated closely with the development team in a professional delivery workflow.",
      ],
      tags: ["Flutter", "Dart", "MVVM", "REST APIs", "State Management", "Debugging"],
    },
  ],
};

// ------------------------------------------------------------
// EDUCATION (Resume-only, with completion ratio for ring animation)
// ------------------------------------------------------------
export const educationContent = {
  badge: "Education",
  headline: "Academic background.",
  degrees: [
    {
      id: "reva-mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "REVA University",
      location: "Bengaluru, India",
      duration: "2025 – 2027",
      status: "Pursuing",
      progressPercent: 50,
    },
    {
      id: "hngu-bca",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Hemchandracharya North Gujarat University",
      location: "Gujarat, India",
      duration: "2022 – 2025",
      status: "Completed",
      progressPercent: 100,
    },
  ],
};
