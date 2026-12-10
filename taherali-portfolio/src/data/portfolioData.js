// ============================================================
// portfolioData.js — Centralized verified data for Taherali Tharadara
// Source of truth: Taherali_Tharadara_Resume.pdf & verified identity details
// ============================================================

export const personalInfo = {
  name: "Taherali Tharadara",
  firstName: "Taherali",
  lastName: "Tharadara",
  brandName: "Taherali",
  initials: "TT",
  title: "Software Engineer | Flutter Developer | Java Developer | Backend Application Developer",
  designations: [
    "Software Engineer",
    "Flutter Developer",
    "Java Developer",
    "Backend Application Developer",
  ],
  location: "Bengaluru, India",
  email: "tharadrataher@gmail.com",
  phone: "+91 7984101767",
  phoneHref: "tel:+917984101767",
  resumeUrl: "/Taherali_Tharadara_Resume.pdf",
  resumeFileName: "Taherali_Tharadara_Resume.pdf",
  summary:
    "Flutter Developer with 1 year 8 months of internship experience building cross-platform mobile applications using Flutter and Dart. Experienced in REST API integration and responsive, user-friendly interfaces, with backend fundamentals in Java, Python, Spring Boot, and MySQL.",
};

export const socialLinks = {
  github: "https://github.com/TaherAli4429",
  linkedin: "https://linkedin.com/in/taheralitharadara-2321442b9",
  email: "mailto:tharadrataher@gmail.com",
  certificatesArchive:
    "https://drive.google.com/drive/folders/1U-zEZv8El-Xlo1NVv1osoEfC_NizAxJ4?usp=sharing",
};

export const navigationLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const heroContent = {
  kicker: "HELLO, I'M",
  name: "TAHERALI THARADARA",
  primaryTitle: "Software Engineer",
  subDesignations: "Flutter Developer | Java Developer | Backend Application Developer",
  statement:
    "I build reliable applications, intuitive digital experiences, and scalable backend solutions.",
  ctaPrimary: { text: "Explore My Work", href: "#projects" },
  ctaResume: { text: "Download Resume", href: "/Taherali_Tharadara_Resume.pdf" },
  ctaConnect: { text: "Let's Connect", href: "#contact" },
  floatingBadges: [
    { label: "1 Yr 8 Mos", sub: "Flutter Internship" },
    { label: "MVVM & REST", sub: "Mobile Architecture" },
    { label: "Java & Spring", sub: "Backend Fundamentals" },
  ],
};

export const aboutContent = {
  badge: "About Me",
  headline: "Engineering mobile fluidity and dependable backend systems.",
  paragraphs: [
    "I am Taherali Tharadara, a Software Engineer and Master of Computer Applications (MCA) candidate at REVA University in Bengaluru, India. My engineering foundation combines 1 year and 8 months of hands-on industry internship experience in cross-platform mobile development with a growing focus on scalable backend architecture.",
    "During my internship as a Flutter Developer Intern at Inspire Software Co., I built responsive, user-friendly mobile applications using Flutter and Dart under MVVM architecture — crafting reusable UI widgets, structuring app navigation and state management, and integrating REST APIs with backend services.",
    "Alongside mobile engineering, I strengthen my software engineering and problem-solving fundamentals across Java, Python, Spring Boot, MySQL, Data Structures, Algorithms, and MVC architecture — approaching every product with clean maintainability, systematic debugging, and attention to performance.",
  ],
  pillars: [
    {
      title: "Mobile Craft",
      description:
        "Cross-platform Flutter & Dart interfaces guided by MVVM architecture, reusable components, and smooth state flow.",
    },
    {
      title: "Backend Foundations",
      description:
        "Server-side logic, relational data modeling, and REST APIs built with Java, Spring Boot, Python, and MySQL.",
    },
    {
      title: "Engineering Rigor",
      description:
        "Grounded in Data Structures, Algorithms, OOP, systematic debugging, and collaborative Git workflows.",
    },
  ],
  coreStack: ["Flutter", "Dart", "Java", "Spring Boot", "Python", "MySQL"],
  interests: [
    "Software Engineering",
    "Backend Systems",
    "Java Development",
    "Scalable Applications",
  ],
};

export const technicalSkills = {
  badge: "Technical Skills",
  heading: "Tools, languages & core foundations.",
  subheading:
    "A curated overview of the programming languages, frameworks, architectural patterns, and engineering tools from my work and academic background.",
  categories: [
    {
      id: "languages",
      group: "core",
      title: "Programming Languages",
      subtitle: "Core syntax & multi-paradigm fluency",
      skills: ["Python", "Dart", "Java", "C"],
    },
    {
      id: "backend",
      group: "backend",
      title: "Backend Development & Databases",
      subtitle: "APIs, server logic & relational storage",
      skills: ["Spring Boot", "REST APIs", "MySQL"],
    },
    {
      id: "mobile",
      group: "mobile",
      title: "Mobile Development",
      subtitle: "Cross-platform engineering & UI architecture",
      skills: ["Flutter", "Cross-platform App Development", "MVVM Architecture"],
    },
    {
      id: "concepts",
      group: "core",
      title: "Core Concepts",
      subtitle: "Computer science & architectural principles",
      skills: ["Data Structures", "Algorithms", "OOP", "MVC Architecture"],
    },
    {
      id: "tools",
      group: "tools",
      title: "Tools",
      subtitle: "Version control & API verification",
      skills: ["Git", "GitHub", "Postman"],
    },
    {
      id: "additional",
      group: "backend",
      title: "Additional Skills",
      subtitle: "Integration & software quality",
      skills: ["API Integration", "Debugging"],
    },
  ],
};

export const engineeringWorkflow = {
  badge: "Engineering Approach",
  heading: "From architecture to polished execution.",
  subheading:
    "A disciplined workflow shaped by cross-platform Flutter delivery and structured backend fundamentals.",
  steps: [
    {
      number: "01",
      title: "Understand & Architect",
      description:
        "Break down product requirements, plan clean MVVM or MVC module boundaries, and structure relational data models in MySQL.",
    },
    {
      number: "02",
      title: "Craft Responsive Interfaces",
      description:
        "Build modular, reusable Flutter and Dart widgets with smooth navigation, consistent typography, and responsive layouts.",
    },
    {
      number: "03",
      title: "Develop Backend Services",
      description:
        "Implement structured backend logic and REST API endpoints using Java, Spring Boot, and Python fundamentals.",
    },
    {
      number: "04",
      title: "Integrate & Verify APIs",
      description:
        "Connect mobile clients with backend services, validate request/response lifecycles in Postman, and maintain predictable state.",
    },
    {
      number: "05",
      title: "Debug, Optimize & Ship",
      description:
        "Diagnose edge cases, refine runtime responsiveness, and collaborate cleanly through Git and GitHub reviews.",
    },
  ],
};

export const experienceList = [
  {
    id: "inspire-software-co",
    organization: "Inspire Software Co.",
    role: "Flutter Developer Intern",
    location: "Siddhpur, Gujarat, India",
    duration: "March 2024 – October 2025",
    tenure: "1 Year 8 Months",
    summary:
      "Contributed across the full mobile lifecycle building cross-platform Flutter applications, integrating RESTful backend services, and enhancing runtime UX.",
    responsibilities: [
      "Developed cross-platform mobile applications using Flutter and Dart.",
      "Followed MVVM architecture for clean separation of UI, state, and business logic.",
      "Built responsive interfaces using reusable widgets.",
      "Implemented application navigation and state management.",
      "Integrated REST APIs for seamless communication with backend services.",
      "Debugged and tested applications to resolve functional and UI issues.",
      "Improved application performance and overall user experience.",
      "Collaborated closely with the development team in a structured delivery workflow.",
    ],
    tech: [
      "Flutter",
      "Dart",
      "MVVM Architecture",
      "REST APIs",
      "State Management",
      "Reusable Widgets",
      "Debugging",
      "Git",
    ],
  },
];

export const projects = [
  {
    id: "fd-greensbyinspire",
    number: "01",
    codeName: "FD_GREENSBYINSPIRE",
    title: "FD_GREENSBYINSPIRE",
    category: "Grocery Delivery Application",
    tagline: "End-to-end Flutter commerce flow with persistent cart & address workflows",
    description:
      "A grocery delivery mobile application built using Flutter. Users can search products, add items to cart, manage delivery addresses, and place orders with seamless backend integration and persistent cart state.",
    features: [
      "Product search across grocery catalog",
      "Interactive shopping cart workflow",
      "Delivery address management",
      "End-to-end order placement",
      "Backend REST API integration",
      "Persistent cart management",
    ],
    techTags: [
      "Flutter",
      "Dart",
      "REST APIs",
      "Backend Integration",
      "Persistent Cart",
      "Modern UI",
    ],
    accent: "lime",
    links: {
      githubProfile: "https://github.com/TaherAli4429",
      repoUrl: null,
      demoUrl: null,
    },
  },
  {
    id: "bbs-adminpanel",
    number: "02",
    codeName: "BBS_ADMINPANEL",
    title: "BBS_ADMINPANEL",
    category: "Banquet Booking System",
    tagline: "Cross-platform event venue discovery and reservation management",
    description:
      "A cross-platform Flutter application designed to streamline finding and reserving banquet halls for weddings, parties, and corporate events — crafted with performance, scalability, and clean booking administration in mind.",
    features: [
      "Browse curated banquet venues",
      "Detailed venue inspection views",
      "Streamlined reservation & booking management",
      "User-friendly responsive interface",
      "Performance-oriented application architecture",
    ],
    techTags: [
      "Flutter",
      "Dart",
      "Cross-platform App",
      "Venue Discovery",
      "Booking Management",
    ],
    accent: "violet",
    links: {
      githubProfile: "https://github.com/TaherAli4429",
      repoUrl: null,
      demoUrl: null,
    },
  },
  {
    id: "ai-careersync",
    number: "03",
    codeName: "AI CAREERSYNC",
    title: "AI CAREERSYNC",
    category: "AI-Powered Career Platform",
    tagline: "Intelligent career intelligence powered by Google Gemini AI",
    description:
      "A career development platform powered by Google Gemini AI that helps candidates evaluate resumes, receive personalized career coaching, uncover skill gaps, and align with AI-driven job matching.",
    features: [
      "Intelligent resume analysis",
      "Personalized career coaching",
      "Skill gap analytics",
      "AI-driven job matching",
    ],
    techTags: [
      "Google Gemini AI",
      "Resume Analysis",
      "Career Coaching",
      "Skill Gap Analytics",
      "Job Matching",
    ],
    accent: "lime",
    links: {
      githubProfile: "https://github.com/TaherAli4429",
      repoUrl: null,
      demoUrl: null,
    },
  },
];

export const educationList = [
  {
    id: "reva-mca",
    number: "01",
    institution: "REVA University, Bengaluru",
    degree: "Master of Computer Applications (MCA)",
    duration: "2025 – 2027",
    status: "Pursuing",
    location: "Bengaluru, Karnataka, India",
    focus: "Advanced Software Engineering, Backend Systems & Application Architecture",
  },
  {
    id: "hngu-bca",
    number: "02",
    institution: "Hemchandracharya North Gujarat University",
    degree: "Bachelor of Computer Applications (BCA)",
    duration: "2022 – 2025",
    status: "Completed",
    location: "Gujarat, India",
    focus: "Programming Foundations, Data Structures, OOP & Database Management",
  },
];

// Certifications Data
// Populating `entries` with verified credentials `{ id, title, issuer, date, fileUrl, verifyUrl }`
// will render individual interactive cards automatically. No entries are fabricated.
export const certificationsData = {
  badge: "Certifications",
  heading: "Verified Credentials & Archive",
  subheading:
    "My resume links to a curated certificate archive. Individual credential cards will populate here as verified documents are added to the repository.",
  archiveLink:
    "https://drive.google.com/drive/folders/1U-zEZv8El-Xlo1NVv1osoEfC_NizAxJ4?usp=sharing",
  archiveTitle: "All Certificates Archive",
  archiveDescription:
    "Official Google Drive collection referenced directly on Taherali Tharadara's resume containing verified academic and technical certificates.",
  entries: [],
};

export const contactContent = {
  badge: "Get In Touch",
  heading: "Let's build something reliable together.",
  invitation:
    "Open to Software Engineer, Flutter Developer, Java Developer, and Backend Application Developer roles or collaborative engineering opportunities.",
  responseNote: "Typically responds within 24 hours.",
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
};

