// ============================================================
// portfolioData.js — Centralized configuration & copy for Taherali Tharadara
// Strictly grounded in Taherali_Tharadara_Resume.pdf.
// Edit fields below (including optional heroVideoSrc, LinkedIn URL, or certificates).
// ============================================================

export const personalInfo = {
  name: "Taherali Tharadara",
  firstName: "Taherali",
  brandName: "Taherali",
  title: "Software Engineer | Flutter & Java Developer",
  location: "Bengaluru, India",
  phone: "+91 7984101767",
  phoneHref: "tel:+917984101767",
  emails: {
    primary: "tharadrataher@gmail.com",
    secondary: "",
  },
  summary:
    "Flutter Developer with 1 year 8 months of internship experience building cross-platform mobile applications using Flutter and Dart. Experienced in REST API integration and responsive, user-friendly interfaces, with backend fundamentals in Java, Python, Spring Boot, and MySQL, and strong software engineering and problem-solving skills.",
  resumeUrl: "/Taherali_Tharadara_Resume.pdf",
  resumeFileName: "Taherali_Tharadara_Resume.pdf",
  hireMeClipboardMessage:
    "Hello Taherali, I came across your portfolio and would like to connect with you regarding a software engineering opportunity.",
  portraitAlt: "Taherali Tharadara portrait",
};

export const socialLinks = {
  github: "https://github.com/TaherAli4429",
  // Verified from attached resume PDF hyperlink — replace with custom URL if desired
  linkedin: "https://linkedin.com/in/taheralitharadara-2321442b9",
  whatsapp:
    "https://wa.me/917984101767?text=Hello%20Taherali%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity.",
  email: "tharadrataher@gmail.com",
};

export const navData = {
  brandDot: ".",
  links: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "process", label: "Process" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "certificates", label: "Certificates" },
    { id: "contact", label: "Contact" },
  ],
  hireButtonLabel: "Hire Me",
  openMenuLabel: "Open navigation menu",
  closeMenuLabel: "Close navigation menu",
  toastCopied: "Message copied! Opening LinkedIn…",
  fallbackTitle: "Copy message to connect",
  fallbackDescription:
    "Your browser blocked clipboard auto-copy. Copy the note below and send it on LinkedIn:",
  fallbackActionLabel: "Open LinkedIn",
  fallbackCloseLabel: "Close",
};

export const preloaderData = {
  eyebrow: "Welcome to",
  headline: "My Portfolio",
  displayName: "TAHERALI THARADARA",
  locationTag: "Bengaluru, India",
  skipLabel: "Skip",
};

export const heroContent = {
  greeting: "Hi, I'm Taherali Tharadara",
  titleHighlight: "Software Engineer | Flutter & Java Developer",
  subtitle:
    "Flutter Developer with 1 year 8 months of internship experience building cross-platform apps, REST APIs, and Spring Boot / MySQL backend systems.",
  // Add a video file path here when available; Play Reel shows automatically when non-null
  videoSrc: null,
  playLabel: "Play Reel",
  pauseLabel: "Pause",
  videoUnsupportedText: "Your browser does not support video playback.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: { text: "Hire Me" },
  ctaResume: { text: "Download Resume", href: "/Taherali_Tharadara_Resume.pdf" },
  scrollAriaLabel: "Scroll to About section",
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, I'm Taherali Tharadara, a Software Engineer, Flutter & Java Developer, and MCA candidate based in Bengaluru, India. With 1 year 8 months of internship experience building cross-platform Flutter and Dart applications, I focus on MVVM architecture, responsive interfaces, REST API integration, and backend fundamentals in Java, Python, Spring Boot, and MySQL.`,
  interestsLabel: "Technical Focus",
  interests: [
    "Software Engineering",
    "Backend Systems",
    "Java Development",
    "Scalable Applications",
  ],
  badgeRoleTag: "Flutter & Backend",
  badgeDragHint: "Drag ID card",
  stackIcons: ["Flutter", "Dart", "Java", "Python", "Spring Boot"],
};

// Process Data (Rewritten for mobile + backend workflow; maps to Services.jsx #process)
export const processContent = {
  badge: "My Process",
  heading: "Building Reliable Mobile & Backend Systems",
  description:
    "A structured five-step workflow connecting Flutter mobile architecture with RESTful Java backend services.",
  cards: [
    {
      number: "01",
      title: "Understand & Scope",
      text: "Analyze feature requirements, screen flows, and edge cases before implementing mobile or backend logic.",
    },
    {
      number: "02",
      title: "Design Architecture & DB",
      text: "Structure clean MVVM/MVC layers, relational MySQL schemas, and predictable JSON contracts.",
    },
    {
      number: "03",
      title: "Build Flutter UI & State",
      text: "Craft responsive cross-platform Flutter layouts using reusable Dart widgets, navigation, and state management.",
    },
    {
      number: "04",
      title: "Integrate REST APIs",
      text: "Connect Flutter clients to Spring Boot services through REST APIs and verify requests cleanly with Postman.",
    },
    {
      number: "05",
      title: "Test, Debug & Ship",
      text: "Profile runtime edge cases, optimize UI responsiveness, and collaborate cleanly with Git & GitHub.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills (Resume categories only — zero percentage bars)
export const technicalSkills = {
  badge: "Technical Stack",
  heading: "My Skillset",
  subtitle:
    "Verified languages, mobile architectures, backend frameworks, core fundamentals, and engineering tools from my resume.",
  marqueeRowA: ["Flutter", "Dart", "Java", "Spring Boot", "Python", "MySQL"],
  marqueeRowB: ["C", "REST APIs", "MVVM Architecture", "MVC Architecture", "Git", "GitHub", "Postman"],
  categories: [
    {
      title: "Programming Languages",
      skills: ["Python", "Dart", "Java", "C"],
    },
    {
      title: "Backend Development & Databases",
      skills: ["Spring Boot", "REST APIs", "MySQL"],
    },
    {
      title: "Mobile App Development",
      skills: ["Flutter", "Cross-platform App Development", "MVVM Architecture"],
    },
    {
      title: "Core Concepts",
      skills: ["Data Structures", "Algorithms", "OOP", "MVC Architecture"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Postman"],
    },
    {
      title: "Additional Skills",
      skills: ["API Integration", "Debugging"],
    },
  ],
};

// Projects Data (Resume projects only; zero invented metrics or fake repo URLs)
export const projectsData = {
  badge: "Featured Projects",
  headingLine1: "Work that speaks",
  headingLine2: "for itself",
  subtitle:
    "Mobile applications and an AI-powered career platform demonstrating Flutter engineering, REST integration, and scalable design.",
  githubProfileLabel: "View GitHub Profile",
  githubRepoLabel: "GitHub Repo",
  demoLabel: "Live Demo",
  exploreAllLabel: "Explore All My Repositories",
  items: [
    {
      id: "fd-greensbyinspire",
      number: "01",
      badge: "Flutter Grocery Delivery App",
      title: "FD Greens (Fd_greensbyinspire)",
      description:
        "Grocery delivery mobile application built using Flutter. Users can search products, add items to cart, manage delivery addresses, and place orders with backend integration, modern UI design, and persistent cart management.",
      techTags: [
        "Flutter",
        "Dart",
        "REST APIs",
        "Persistent Cart",
        "Backend Integration",
      ],
      links: {
        github: null,
        githubProfile: "https://github.com/TaherAli4429",
        demo: null,
      },
      isFlagship: false,
    },
    {
      id: "bbs-adminpanel",
      number: "02",
      badge: "Cross-Platform Banquet System",
      title: "Banquet Booking System (bbs_adminpanel)",
      description:
        "Cross-platform Flutter application that streamlines finding and reserving banquet halls for weddings, parties, and corporate events. Features a user-friendly interface to browse venues, inspect details, and manage bookings with performance and scalability in mind.",
      techTags: [
        "Flutter",
        "Dart",
        "Cross-Platform UI",
        "Venue Booking",
        "Scalable Architecture",
      ],
      links: {
        github: null,
        githubProfile: "https://github.com/TaherAli4429",
        demo: null,
      },
      isFlagship: false,
    },
    {
      id: "ai-careersync",
      number: "03",
      badge: "Flagship · Google Gemini AI",
      title: "AI CareerSync",
      description:
        "Career development platform powered by Google Gemini AI, providing intelligent resume analysis, personalized career coaching, skill gap analytics, and AI-driven job matching.",
      techTags: [
        "Google Gemini AI",
        "Resume Analysis",
        "Career Coaching",
        "Skill-Gap Analytics",
        "AI Job Matching",
      ],
      links: {
        github: null,
        githubProfile: "https://github.com/TaherAli4429",
        demo: null,
      },
      isFlagship: true,
    },
  ],
};

// Experience Data (Resume-only; no fabricated companies or Back Builder card)
export const experienceData = {
  heading: "Work Experience",
  subtitle:
    "Mobile engineering internship shipping cross-platform Flutter applications and REST integrations.",
  technologiesTitle: "Technologies practiced:",
  responsibilitiesTitle: "Key responsibilities:",
  list: [
    {
      organization: "Inspire Software Co.",
      role: "Flutter Developer Intern",
      duration: "March 2024 – October 2025 (1 Year 8 Months)",
      location: "Siddhpur, Gujarat, India",
      responsibilities: [
        "Developed cross-platform mobile applications using Flutter and Dart, following the MVVM architecture.",
        "Built responsive, user-friendly interfaces using reusable widgets, app navigation, and state management.",
        "Integrated REST APIs to enable communication between mobile applications and backend services.",
        "Debugged, tested, and resolved issues to improve app performance and user experience.",
        "Collaborated with the development team in a professional, responsible manner.",
      ],
      tech: [
        "Flutter",
        "Dart",
        "MVVM Architecture",
        "State Management",
        "REST APIs",
        "Debugging",
      ],
    },
  ],
};

// Education Data (Resume-only)
export const educationData = {
  badge: "Academic Journey",
  heading: "Education",
  subtitle: "Academic computer applications training and current postgraduate study.",
  statusLabel: "Status",
  list: [
    {
      institution: "REVA University",
      degree: "Master of Computer Applications (MCA)",
      duration: "2025 – 2027",
      location: "Bengaluru, India",
      status: "Pursuing",
      isPursuing: true,
    },
    {
      institution: "Hemchandracharya North Gujarat University",
      degree: "Bachelor of Computer Applications (BCA)",
      duration: "2022 – 2025",
      location: "Gujarat, India",
      status: "Completed",
      isPursuing: false,
    },
  ],
};

// Certificates Data
// Leave items as [] to hide the Certificates section until you paste individual names & links:
// Example item: { name: "Certificate Title", issuer: "Issuer", link: "https://...", verifyLink: "https://...", desc: "Summary" }
export const certificatesData = {
  heading: "Certifications",
  subtitle: "Verified credentials and technical certifications.",
  archiveUrl:
    "https://drive.google.com/drive/folders/1U-zEZv8El-Xlo1NVv1osoEfC_NizAxJ4?usp=sharing",
  previewLabel: "Inspect Certificate",
  openUrlLabel: "Open Certificate",
  verifyUrlLabel: "Verify Online",
  closeLabel: "Close Preview",
  items: [],
};

// Contact Data
export const contactData = {
  availabilityBadge: "Open to software roles",
  headingPrefix: "Let's work ",
  headingKeyword: "together",
  subtitle:
    "Looking for a Flutter developer or software engineer in Bengaluru or remote? Reach out via any channel or send a message below.",
  locationLabel: "Location",
  locationValue: "Bengaluru, India",
  localTimeLabel: "Local Time",
  copyLabel: "Copy",
  copiedLabel: "Copied!",
  responseNote:
    "Your message routes directly to my inbox. I typically respond within 24 hours.",
  cardLabels: {
    email: "Email",
    call: "Call",
    whatsapp: "WhatsApp",
    whatsappSub: "Chat on WhatsApp",
    github: "GitHub",
    githubSub: "github.com/TaherAli4429",
    linkedin: "LinkedIn",
    linkedinSub: "Connect on LinkedIn",
  },
  firstNameLabel: "First Name",
  lastNameLabel: "Last Name",
  emailLabel: "Email Address",
  messageLabel: "Message",
  permissionLabel: "I give permission to contact me back at this email address.",
  sendLabel: "Send Message",
  sendingLabel: "Sending...",
  sentLabel: "Message Sent!",
  draftOpenedLabel: "Email Draft Opened",
  errorFailedLabel: "Delivery failed — please email me directly using the Email card.",
  fieldErrors: {
    firstNameRequired: "Please enter your first name.",
    emailRequired: "Please enter your email address.",
    emailInvalid: "Please enter a valid email address.",
    messageRequired: "Please enter a short message.",
    permissionRequired: "Please confirm contact permission before sending.",
  },
};

// Footer Data
export const footerData = {
  taglines: [
    "Flutter & Dart Mobile Engineering",
    "Java, Spring Boot & MySQL Backends",
    "REST API Integration & Clean Architecture",
  ],
  credential: "MCA Candidate · REVA University",
  workLinkLabel: "View Work",
  availabilityText: "Bengaluru, India · Open to Software Roles",
  giantName: "taherali tharadara",
  contactLabel: "Contact",
  githubExploreLabel: "Explore GitHub",
  copyright: `© ${new Date().getFullYear()} Taherali Tharadara.`,
};

// EmailJS Configuration from Vite .env
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "",
};
