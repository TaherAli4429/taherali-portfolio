// ============================================================
// portfolioData.js — Single source of truth for Taherali Tharadara
// Edit ONLY this file to update links, screenshots, or copy.
// All facts strictly match Taherali_Tharadara_Resume.pdf.
// ============================================================

// ------------------------------------------------------------
// VERIFIED LINKS & CLEARLY NAMED PLACEHOLDERS
// ------------------------------------------------------------
export const GITHUB_URL = "https://github.com/TaherAli4429";
export const LINKEDIN_URL = "https://linkedin.com/in/taheralitharadara-2321442b9";
export const CERTIFICATES_DRIVE_URL =
  "https://drive.google.com/drive/folders/1U-zEZv8El-Xlo1NVv1osoEfC_NizAxJ4?usp=sharing";

// Project repository URLs (fill with exact repo URLs when published)
export const PROJECT_FD_GREENSBYINSPIRE_REPO_URL = ""; // Placeholder: e.g. "https://github.com/TaherAli4429/Fd_greensbyinspire"
export const PROJECT_BBS_ADMINPANEL_REPO_URL = ""; // Placeholder: e.g. "https://github.com/TaherAli4429/bbs_adminpanel"
export const PROJECT_AI_CAREERSYNC_REPO_URL = ""; // Placeholder: e.g. "https://github.com/TaherAli4429/AI-CareerSync"

// Project live demo URLs (fill when hosted)
export const PROJECT_FD_GREENSBYINSPIRE_DEMO_URL = ""; // Placeholder
export const PROJECT_BBS_ADMINPANEL_DEMO_URL = ""; // Placeholder
export const PROJECT_AI_CAREERSYNC_DEMO_URL = ""; // Placeholder

// Project screenshot asset paths or imports (null renders clean device wireframe mockups)
export const PROJECT_FD_GREENSBYINSPIRE_SCREENSHOT = null; // Placeholder: e.g. "/screenshots/fd_greensbyinspire.webp"
export const PROJECT_BBS_ADMINPANEL_SCREENSHOT = null; // Placeholder: e.g. "/screenshots/bbs_adminpanel.webp"
export const PROJECT_AI_CAREERSYNC_SCREENSHOT = null; // Placeholder: e.g. "/screenshots/ai_careersync.webp"

// Individual certificate entries (fill when adding per-certificate breakdown alongside CERTIFICATES_DRIVE_URL)
export const CERTIFICATE_ITEMS = [
  // Example placeholder object:
  // { id: "cert-1", title: "PLACEHOLDER_CERT_TITLE", issuer: "PLACEHOLDER_ISSUER", date: "YYYY", url: "PLACEHOLDER_VERIFY_URL" }
];

// EmailJS optional credentials (falls back cleanly to prefilled mailto: when blank)
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "", // Placeholder: VITE_EMAILJS_SERVICE_ID
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "", // Placeholder: VITE_EMAILJS_TEMPLATE_ID
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "", // Placeholder: VITE_EMAILJS_PUBLIC_KEY
};

// ------------------------------------------------------------
// PERSONAL IDENTITY
// ------------------------------------------------------------
export const personalInfo = {
  name: "Taherali Tharadara",
  firstName: "Taherali",
  lastName: "Tharadara",
  initials: "TT",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "tharadrataher@gmail.com",
  phone: "+91 7984101767",
  phoneHref: "tel:+917984101767",
  availability: "Open to internships & full-time roles",
  resumeUrl: "/Taherali_Tharadara_Resume.pdf",
  resumeFileName: "Taherali_Tharadara_Resume.pdf",
  roles: [
    "Flutter Developer",
    "Software Engineer",
    "Java Developer",
    "Backend Application Developer",
  ],
  heroSummary:
    "I build cross-platform Flutter apps and REST-backed applications in Java, Spring Boot, Python, and MySQL.",
};

export const socialLinks = {
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
  email: `mailto:${personalInfo.email}`,
  certificatesArchive: CERTIFICATES_DRIVE_URL,
};

export const navigationLinks = [
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];

// ------------------------------------------------------------
// ABOUT (First-person, grounded strictly in resume)
// ------------------------------------------------------------
export const aboutContent = {
  index: "01",
  label: "About",
  headline: "Mobile engineer grounded in backend systems.",
  paragraphs: [
    "I am Taherali Tharadara, a Flutter Developer and Software Engineer based in Bengaluru, pursuing my Master of Computer Applications (MCA) at REVA University (2025–2027) after completing my BCA from Hemchandracharya North Gujarat University (2022–2025).",
    "Over 1 year and 8 months as a Flutter Developer Intern at Inspire Software Co., I shipped cross-platform mobile applications in Flutter and Dart using MVVM architecture, reusable widget systems, navigation, state management, and REST API integration.",
    "Alongside mobile engineering, I work with Java, Python, Spring Boot, MySQL, Data Structures, Algorithms, and MVC architecture—focusing on predictable code structure, clean debugging, and reliable backend integration.",
  ],
  facts: [
    { label: "Location", value: "Bengaluru, India" },
    { label: "Internship", value: "1 Year 8 Months · Flutter & Dart" },
    { label: "Current Degree", value: "MCA · REVA University (2025–2027)" },
    { label: "Interests", value: "Software Engineering, Backend Systems, Java, Scalable Apps" },
  ],
  metrics: [
    { target: 20, suffix: " mo", label: "Flutter Internship" },
    { target: 3, suffix: "", label: "Featured Projects" },
    { target: 2, suffix: "", label: "CS Degrees (BCA & MCA)" },
  ],
};

// ------------------------------------------------------------
// SKILLS (Grouped + Marquee — NO percentage bars)
// ------------------------------------------------------------
export const skillsContent = {
  index: "02",
  label: "Capabilities",
  headline: "Languages, frameworks & engineering tools.",
  intro:
    "Every technology below comes directly from my internship work, academic coursework, and shipped application projects.",
  groups: [
    {
      id: "mobile",
      title: "Mobile",
      summary: "Cross-platform mobile UI, state flow, and MVVM separation.",
      items: [
        { name: "Flutter", note: "Cross-platform UI framework" },
        { name: "Dart", note: "Primary mobile application language" },
        { name: "Cross-platform App Development", note: "Shared mobile codebase" },
        { name: "MVVM Architecture", note: "Model-View-ViewModel separation" },
      ],
    },
    {
      id: "backend",
      title: "Backend & Data",
      summary: "Server-side fundamentals, API integration, and relational storage.",
      items: [
        { name: "Spring Boot", note: "Java backend framework" },
        { name: "REST APIs", note: "Client-server JSON communication" },
        { name: "MySQL", note: "Relational schema & queries" },
        { name: "API Integration", note: "Mobile-to-backend integration" },
      ],
    },
    {
      id: "languages",
      title: "Languages & Core CS",
      summary: "Multi-language foundations and computer science fundamentals.",
      items: [
        { name: "Java", note: "Backend & OOP language" },
        { name: "Python", note: "Application & scripting logic" },
        { name: "C", note: "Procedural & memory fundamentals" },
        { name: "Data Structures", note: "Problem solving & collections" },
        { name: "Algorithms", note: "Complexity & logic design" },
        { name: "OOP", note: "Object-oriented design" },
        { name: "MVC Architecture", note: "Controller & model separation" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Workflow",
      summary: "Version control, API verification, and runtime debugging.",
      items: [
        { name: "Git", note: "Distributed version control" },
        { name: "GitHub", note: "Repositories & collaboration" },
        { name: "Postman", note: "REST endpoint testing" },
        { name: "Debugging", note: "Issue diagnosis & stability" },
      ],
    },
  ],
  marqueeItems: [
    { id: "flutter", label: "Flutter" },
    { id: "dart", label: "Dart" },
    { id: "java", label: "Java" },
    { id: "springboot", label: "Spring Boot" },
    { id: "python", label: "Python" },
    { id: "mysql", label: "MySQL" },
    { id: "c", label: "C" },
    { id: "git", label: "Git" },
    { id: "github", label: "GitHub" },
    { id: "postman", label: "Postman" },
    { id: "rest", label: "REST APIs" },
    { id: "mvvm", label: "MVVM" },
  ],
};

// ------------------------------------------------------------
// PROJECTS (Resume-only, with device frame type)
// ------------------------------------------------------------
export const projectsContent = {
  index: "03",
  label: "Selected Work",
  headline: "Projects built & shipped.",
  projects: [
    {
      id: "fd-greensbyinspire",
      number: "01",
      title: "Fd_greensbyinspire",
      category: "Grocery Delivery Mobile App",
      role: "Flutter Developer",
      deviceType: "phone",
      problem:
        "Grocery shoppers needed a single mobile flow to search daily essentials, maintain a persistent cart across screens, manage delivery addresses, and place orders.",
      solution:
        "Built a complete Flutter application connected to backend REST services with modern responsive UI screens, address management, and persistent cart state.",
      stackSummary: "Flutter · Dart · REST APIs · Persistent Cart",
      tags: ["Flutter", "Dart", "REST APIs", "Backend Integration", "Persistent Cart"],
      highlights: [
        "Product search across grocery items",
        "Add/update items with persistent cart management",
        "Delivery address selection & order placement",
      ],
      repoUrl: PROJECT_FD_GREENSBYINSPIRE_REPO_URL || GITHUB_URL,
      repoIsProfileFallback: !PROJECT_FD_GREENSBYINSPIRE_REPO_URL,
      demoUrl: PROJECT_FD_GREENSBYINSPIRE_DEMO_URL || null,
      screenshot: PROJECT_FD_GREENSBYINSPIRE_SCREENSHOT,
    },
    {
      id: "bbs-adminpanel",
      number: "02",
      title: "bbs_adminpanel",
      category: "Banquet Booking System",
      role: "Cross-Platform Flutter Developer",
      deviceType: "browser",
      problem:
        "Finding, inspecting, and managing banquet hall reservations for weddings, parties, and corporate events often breaks down across disjointed tools.",
      solution:
        "Developed a cross-platform Flutter application with a clear interface to browse venues, inspect hall details, and manage bookings with scalability and speed in mind.",
      stackSummary: "Flutter · Dart · Cross-Platform UI · Booking Management",
      tags: ["Flutter", "Dart", "Cross-Platform", "Booking Management", "Admin Panel"],
      highlights: [
        "Venue browsing & detailed hall views",
        "Booking workflow for weddings, parties & corporate events",
        "Performance- and scalability-oriented UI structure",
      ],
      repoUrl: PROJECT_BBS_ADMINPANEL_REPO_URL || GITHUB_URL,
      repoIsProfileFallback: !PROJECT_BBS_ADMINPANEL_REPO_URL,
      demoUrl: PROJECT_BBS_ADMINPANEL_DEMO_URL || null,
      screenshot: PROJECT_BBS_ADMINPANEL_SCREENSHOT,
    },
    {
      id: "ai-careersync",
      number: "03",
      title: "AI CareerSync",
      category: "AI-Powered Career Platform",
      role: "Application Developer",
      deviceType: "phone",
      problem:
        "Job seekers struggle to turn raw resumes into actionable skill-gap insights and targeted role matches.",
      solution:
        "Built a career development platform powered by Google Gemini AI delivering intelligent resume analysis, personalized coaching, skill-gap analytics, and AI-driven job matching.",
      stackSummary: "Google Gemini AI · Resume Analysis · Career Analytics",
      tags: ["Google Gemini AI", "Resume Analysis", "Career Coaching", "Skill Gap Analytics"],
      highlights: [
        "Intelligent resume analysis powered by Google Gemini AI",
        "Personalized career coaching & skill gap analytics",
        "AI-driven job matching workflows",
      ],
      repoUrl: PROJECT_AI_CAREERSYNC_REPO_URL || GITHUB_URL,
      repoIsProfileFallback: !PROJECT_AI_CAREERSYNC_REPO_URL,
      demoUrl: PROJECT_AI_CAREERSYNC_DEMO_URL || null,
      screenshot: PROJECT_AI_CAREERSYNC_SCREENSHOT,
    },
  ],
};

// ------------------------------------------------------------
// EXPERIENCE (Resume-only)
// ------------------------------------------------------------
export const experienceContent = {
  index: "04",
  label: "Experience",
  headline: "1 year 8 months of production mobile engineering.",
  entries: [
    {
      id: "inspire-software-co",
      role: "Flutter Developer Intern",
      organization: "Inspire Software Co.",
      location: "Siddhpur, Gujarat, India",
      duration: "March 2024 – October 2025",
      tenure: "1 Year 8 Months",
      bullets: [
        "Developed cross-platform mobile applications using Flutter and Dart, following the MVVM architecture.",
        "Built responsive, user-friendly interfaces using reusable widgets, app navigation, and state management.",
        "Integrated REST APIs to enable communication between mobile applications and backend services.",
        "Debugged, tested, and resolved issues to improve app performance and user experience.",
        "Collaborated with the development team in a professional, responsible manner.",
      ],
      tags: ["Flutter", "Dart", "MVVM", "REST APIs", "State Management", "Debugging"],
    },
  ],
};

// ------------------------------------------------------------
// EDUCATION & CERTIFICATES (Resume-only)
// ------------------------------------------------------------
export const educationContent = {
  index: "05",
  label: "Education & Credentials",
  headline: "Academic foundation & verified certificates.",
  degrees: [
    {
      id: "reva-mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "REVA University, Bengaluru",
      duration: "2025 – 2027",
      status: "Pursuing",
      location: "Bengaluru, India",
    },
    {
      id: "hngu-bca",
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Hemchandracharya North Gujarat University",
      duration: "2022 – 2025",
      status: "Completed",
      location: "Gujarat, India",
    },
  ],
  certificates: {
    archiveLabel: "All Certificates (Google Drive)",
    archiveUrl: CERTIFICATES_DRIVE_URL,
    note: "Verified certificate files referenced on my resume are accessible in the linked folder.",
    items: CERTIFICATE_ITEMS,
  },
};

// ------------------------------------------------------------
// CONTACT & FOOTER
// ------------------------------------------------------------
export const contactContent = {
  index: "06",
  label: "Contact",
  headline: "Let's build something reliable.",
  subline:
    "Available for Flutter, Java, and backend software engineering roles or internships in Bengaluru and remote.",
};
