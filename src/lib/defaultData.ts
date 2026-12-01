import {
  IAIJourney,
  IEducation,
  IExperience,
  IProject,
  IService,
  ISkill,
  IWebsiteSettings,
} from "@/types";

export const DEFAULT_SECTION_VISIBILITY: IWebsiteSettings["sectionVisibility"] = {
  about: true,
  skills: true,
  experience: true,
  education: true,
  projects: true,
  services: true,
  aiJourney: true,
  testimonials: true,
  contact: true,
};

export const DEFAULT_WEBSITE_SETTINGS: Omit<IWebsiteSettings, "_id" | "updatedAt"> = {
  siteTitle: "Shahriar Ratul | Shopify & MERN Stack Developer",
  siteDescription:
    "Explore the portfolio of MD. Shahriar Ratul, a Shopify and MERN Stack Developer specializing in Shopify theme development, React, Next.js, and modern web applications.",
  headline: "Building for the web. Evolving with AI.",
  subheadline:
    "I build high-performing Shopify storefronts and modern full-stack web applications, while continuously exploring AI-powered applications and intelligent automation.",
  shortBio:
    "Shopify & MERN Stack Developer with 2+ years of experience and 250+ websites built, creating conversion-driven storefronts and scalable web applications.",
  fullBio:
    "I am MD. Shahriar Ratul, a Shopify & MERN Stack Developer with over 2+ years of professional experience and 250+ websites built. I specialize in developing high-converting eCommerce storefronts and building scalable, end-to-end web applications.\n\nThrough my work at Softvence Agency (Betopia Group) and client projects, I engineer bespoke Shopify themes (stores generating 1,000+ sales), alongside full-stack systems using React.js, Next.js, Node.js, Express, and MongoDB. I focus on clean code, practical problem-solving, and integrating modern AI workflows to deliver fast, reliable digital products.",
  profileImage: "",
  profileImagePublicId: "",
  location: "Dhaka, Bangladesh",
  email: "shahriarratul84@gmail.com",
  phone: "",
  githubUrl: "https://github.com/Ratul01921",
  linkedinUrl: "https://bd.linkedin.com/in/shahriarratul",
  resumeUrl: "/MD_Shahriar_Ratul_CV.pdf",
  isAvailableForHire: true,
  availabilityStatusText: "Available for new projects & opportunities",
  seoTitle: "Shahriar Ratul | Shopify & MERN Stack Developer",
  seoDescription:
    "Explore the portfolio of MD. Shahriar Ratul, a Shopify and MERN Stack Developer specializing in Shopify theme development, React, Next.js, and modern web applications.",
  keywords: [
    "Shahriar Ratul",
    "MD. Shahriar Ratul",
    "Shahriar Ratul Developer",
    "Shahriar Ratul Shopify Developer",
    "Shopify Developer Bangladesh",
    "MERN Stack Developer",
    "Next.js Developer",
    "Frontend Developer Bangladesh",
  ],
  sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY },
};

export const DEFAULT_PROJECTS: Array<Omit<IProject, "_id" | "createdAt" | "updatedAt">> = [
  {
    title: "SRR Bazar",
    slug: "srr-bazar",
    description:
      "A technology-focused e-commerce platform built using Next.js and TypeScript. Features an extensive admin dashboard, user authentication, registration & login, secure shopping cart and checkout functionality, and an optimized e-commerce product experience.",
    shortDescription:
      "Tech-focused full-stack e-commerce platform with Next.js, TypeScript, and custom Admin Dashboard.",
    category: "Next.js Applications",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "REST APIs"],
    coverImage: "",
    coverImagePublicId: "",
    screenshots: [],
    liveDemoUrl: "",
    githubUrl: "https://github.com/Ratul01921",
    isFeatured: true,
    displayOrder: 1,
    isPublished: true,
  },
  {
    title: "Zhexudai Shopify Store",
    slug: "zhexudai-shopify-store",
    description:
      "Comprehensive Shopify storefront development and large-scale product data migration project. Successfully migrated and structured 700+ products and managed over 35,000+ variants using advanced CSV pipelines. Implemented custom Liquid theme sections, navigation restructuring, and mobile responsiveness.",
    shortDescription:
      "Shopify theme customization & large-scale data migration handling 700+ products and 35,000+ variants.",
    category: "Shopify Development",
    technologies: ["Shopify Liquid", "Online Store 2.0", "Theme Customization", "Metafields", "CSV Data Migration"],
    coverImage: "",
    coverImagePublicId: "",
    screenshots: [],
    liveDemoUrl: "",
    githubUrl: "",
    isFeatured: true,
    displayOrder: 2,
    isPublished: true,
  },
  {
    title: "Visa Navigator",
    slug: "visa-navigator",
    description:
      "A comprehensive web application developed with React, Firebase Authentication, Node.js, Express.js, and MongoDB. Delivers secure user authentication, user-specific visa application CRUD operations, real-time status tracking, responsive interface, and robust backend API integration.",
    shortDescription:
      "Full-stack Visa application and tracking platform built with React, Express, and MongoDB.",
    category: "MERN Stack",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Firebase Auth", "Tailwind CSS"],
    coverImage: "",
    coverImagePublicId: "",
    screenshots: [],
    liveDemoUrl: "",
    githubUrl: "https://github.com/Ratul01921",
    isFeatured: true,
    displayOrder: 3,
    isPublished: true,
  },
  {
    title: "Historical Artifacts Tracker",
    slug: "historical-artifacts-tracker",
    description:
      "A full-stack tracking and discovery application built using React, Node.js, Express.js, MongoDB Atlas, and Firebase Authentication. Highlights include RESTful API development, full CRUD operations, live search and multi-criteria filtering, user contribution galleries, and responsive UI.",
    shortDescription:
      "Artifact exploration and tracking system with search, filtering, and user authentication.",
    category: "MERN Stack",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase Auth", "REST APIs"],
    coverImage: "",
    coverImagePublicId: "",
    screenshots: [],
    liveDemoUrl: "",
    githubUrl: "https://github.com/Ratul01921",
    isFeatured: true,
    displayOrder: 4,
    isPublished: true,
  },
];

export const DEFAULT_SKILLS: Array<Omit<ISkill, "_id" | "createdAt" | "updatedAt">> = [
  // Frontend Development
  { name: "React.js", category: "Frontend Development", icon: "Code2", proficiencyLevel: "Advanced", displayOrder: 1, isEnabled: true },
  { name: "Next.js", category: "Frontend Development", icon: "Layers", proficiencyLevel: "Advanced", displayOrder: 2, isEnabled: true },
  { name: "TypeScript", category: "Frontend Development", icon: "FileCode", proficiencyLevel: "Proficient", displayOrder: 3, isEnabled: true },
  { name: "JavaScript ES6+", category: "Frontend Development", icon: "Code", proficiencyLevel: "Advanced", displayOrder: 4, isEnabled: true },
  { name: "Tailwind CSS", category: "Frontend Development", icon: "Palette", proficiencyLevel: "Advanced", displayOrder: 5, isEnabled: true },
  { name: "Redux Toolkit", category: "Frontend Development", icon: "Boxes", proficiencyLevel: "Proficient", displayOrder: 6, isEnabled: true },
  { name: "TanStack Query", category: "Frontend Development", icon: "Network", proficiencyLevel: "Proficient", displayOrder: 7, isEnabled: true },
  { name: "React Hook Form", category: "Frontend Development", icon: "CheckCircle", proficiencyLevel: "Proficient", displayOrder: 8, isEnabled: true },
  { name: "HTML5 & CSS3", category: "Frontend Development", icon: "Layout", proficiencyLevel: "Advanced", displayOrder: 9, isEnabled: true },
  { name: "DaisyUI", category: "Frontend Development", icon: "Component", proficiencyLevel: "Proficient", displayOrder: 10, isEnabled: true },
  { name: "Framer Motion", category: "Frontend Development", icon: "Sparkles", proficiencyLevel: "Advanced", displayOrder: 11, isEnabled: true },
  { name: "Responsive Web Design", category: "Frontend Development", icon: "Smartphone", proficiencyLevel: "Advanced", displayOrder: 12, isEnabled: true },

  // Backend Development
  { name: "Node.js", category: "Backend Development", icon: "Server", proficiencyLevel: "Proficient", displayOrder: 1, isEnabled: true },
  { name: "Express.js", category: "Backend Development", icon: "Cpu", proficiencyLevel: "Proficient", displayOrder: 2, isEnabled: true },
  { name: "REST API Development", category: "Backend Development", icon: "Network", proficiencyLevel: "Advanced", displayOrder: 3, isEnabled: true },
  { name: "Authentication & Authorization", category: "Backend Development", icon: "Shield", proficiencyLevel: "Advanced", displayOrder: 4, isEnabled: true },
  { name: "JWT", category: "Backend Development", icon: "Key", proficiencyLevel: "Advanced", displayOrder: 5, isEnabled: true },
  { name: "API Integration", category: "Backend Development", icon: "Webhook", proficiencyLevel: "Advanced", displayOrder: 6, isEnabled: true },
  { name: "Server-side Development", category: "Backend Development", icon: "Terminal", proficiencyLevel: "Proficient", displayOrder: 7, isEnabled: true },

  // Database Systems
  { name: "MongoDB", category: "Database", icon: "Database", proficiencyLevel: "Proficient", displayOrder: 1, isEnabled: true },
  { name: "MongoDB Atlas", category: "Database", icon: "Cloud", proficiencyLevel: "Proficient", displayOrder: 2, isEnabled: true },
  { name: "Mongoose", category: "Database", icon: "Table", proficiencyLevel: "Proficient", displayOrder: 3, isEnabled: true },
  { name: "Database Design", category: "Database", icon: "HardDrive", proficiencyLevel: "Proficient", displayOrder: 4, isEnabled: true },
  { name: "Firebase Authentication", category: "Database", icon: "Flame", proficiencyLevel: "Proficient", displayOrder: 5, isEnabled: true },
  { name: "Database Integration", category: "Database", icon: "Share2", proficiencyLevel: "Proficient", displayOrder: 6, isEnabled: true },

  // Shopify Storefront Engineering
  { name: "Shopify Liquid", category: "Shopify Development", icon: "ShoppingBag", proficiencyLevel: "Advanced", displayOrder: 1, isEnabled: true },
  { name: "Custom Theme Development", category: "Shopify Development", icon: "Brush", proficiencyLevel: "Advanced", displayOrder: 2, isEnabled: true },
  { name: "Theme Architecture", category: "Shopify Development", icon: "Layers", proficiencyLevel: "Advanced", displayOrder: 3, isEnabled: true },
  { name: "Online Store 2.0", category: "Shopify Development", icon: "Store", proficiencyLevel: "Advanced", displayOrder: 4, isEnabled: true },
  { name: "Custom Sections & Blocks", category: "Shopify Development", icon: "Boxes", proficiencyLevel: "Advanced", displayOrder: 5, isEnabled: true },
  { name: "JSON Templates & Schemas", category: "Shopify Development", icon: "FileCode", proficiencyLevel: "Advanced", displayOrder: 6, isEnabled: true },
  { name: "Metafields & Metaobjects", category: "Shopify Development", icon: "Sliders", proficiencyLevel: "Advanced", displayOrder: 7, isEnabled: true },
  { name: "AJAX Cart Functionality", category: "Shopify Development", icon: "ShoppingCart", proficiencyLevel: "Advanced", displayOrder: 8, isEnabled: true },
  { name: "Theme Performance Optimization", category: "Shopify Development", icon: "Zap", proficiencyLevel: "Advanced", displayOrder: 9, isEnabled: true },
  { name: "Shopify CLI", category: "Shopify Development", icon: "Terminal", proficiencyLevel: "Proficient", displayOrder: 10, isEnabled: true },

  // Tools & Technologies
  { name: "Git & GitHub", category: "Tools & Technologies", icon: "GitBranch", proficiencyLevel: "Advanced", displayOrder: 1, isEnabled: true },
  { name: "VS Code", category: "Tools & Technologies", icon: "Terminal", proficiencyLevel: "Advanced", displayOrder: 2, isEnabled: true },
  { name: "Vercel", category: "Tools & Technologies", icon: "CloudUpload", proficiencyLevel: "Proficient", displayOrder: 3, isEnabled: true },
  { name: "Render", category: "Tools & Technologies", icon: "Server", proficiencyLevel: "Proficient", displayOrder: 4, isEnabled: true },
  { name: "Cloudinary", category: "Tools & Technologies", icon: "Image", proficiencyLevel: "Proficient", displayOrder: 5, isEnabled: true },
  { name: "Zod", category: "Tools & Technologies", icon: "ShieldCheck", proficiencyLevel: "Proficient", displayOrder: 6, isEnabled: true },
  { name: "Figma", category: "Tools & Technologies", icon: "Figma", proficiencyLevel: "Proficient", displayOrder: 7, isEnabled: true },
  { name: "Chrome DevTools", category: "Tools & Technologies", icon: "Inspect", proficiencyLevel: "Advanced", displayOrder: 8, isEnabled: true },

  // AI & Modern Workflows
  { name: "AI Agent Workflows", category: "AI & Automation", icon: "Bot", proficiencyLevel: "Evolving / Active Learner", displayOrder: 1, isEnabled: true },
  { name: "AI API Integrations", category: "AI & Automation", icon: "Sparkles", proficiencyLevel: "Evolving / Active Learner", displayOrder: 2, isEnabled: true },
  { name: "Workflow Automation", category: "AI & Automation", icon: "Workflow", proficiencyLevel: "Active Exploration", displayOrder: 3, isEnabled: true },
  { name: "AI-Assisted Development", category: "AI & Automation", icon: "Wand2", proficiencyLevel: "Daily Practice", displayOrder: 4, isEnabled: true },
];

export const DEFAULT_EXPERIENCES: Array<Omit<IExperience, "_id" | "createdAt" | "updatedAt">> = [
  {
    title: "Front End Developer",
    company: "Softvence Agency (Betopia Group)",
    employmentType: "Full-time",
    location: "Dhaka, Bangladesh",
    startDate: "October 2025",
    endDate: "Present",
    isCurrentRole: true,
    responsibilities: [
      "Developing responsive, high-converting Shopify storefronts adhering to modern UX standards.",
      "Customizing Shopify themes using Liquid, HTML5, CSS3/Tailwind, and modern JavaScript.",
      "Building reusable, configurable custom sections and blocks for Online Store 2.0.",
      "Translating complex client designs and agency requirements into pixel-perfect storefronts.",
      "Managing bulk product variants, collection architectures, metafields, and automated CSV imports.",
      "Troubleshooting and fixing frontend performance, accessibility, and cross-browser responsive issues.",
    ],
    technologies: ["Shopify Liquid", "Online Store 2.0", "JavaScript", "HTML5", "CSS3", "Metafields", "Git"],
    displayOrder: 1,
  },
];

export const DEFAULT_EDUCATIONS: Array<Omit<IEducation, "_id" | "createdAt" | "updatedAt">> = [
  {
    degree: "Bachelor of Science (BSc) in Computer Science & Engineering",
    institution: "Northern University Bangladesh",
    location: "Dhaka, Bangladesh",
    startYear: "2024",
    endYear: "Present",
    isCurrentlyStudying: true,
    result: "Currently Running",
    description:
      "Focusing on core computer science subjects, algorithms, software engineering principles, and distributed systems.",
    displayOrder: 1,
  },
  {
    degree: "Diploma in Computer Science & Technology",
    institution: "Magura Polytechnic Institute",
    location: "Magura, Bangladesh",
    startYear: "2022",
    endYear: "2026",
    isCurrentlyStudying: false,
    result: "CGPA: 3.59 / 4.00",
    description:
      "Completed comprehensive technical diploma in computer science with a focus on web development, database management, and programming foundations.",
    displayOrder: 2,
  },
];

export const DEFAULT_SERVICES: Array<Omit<IService, "_id" | "createdAt" | "updatedAt">> = [
  {
    title: "Shopify Store Development",
    description:
      "End-to-end Shopify store setup and custom theme creation built for speed, high conversions, and seamless mobile purchasing experience.",
    icon: "ShoppingBag",
    features: ["Custom Theme Setup", "Mobile-First Design", "Conversion Rate Optimization", "App Integration", "Speed Optimization"],
    displayOrder: 1,
    isPublished: true,
  },
  {
    title: "Shopify Theme Customization",
    description:
      "Tailoring existing Shopify themes to match brand identity, adding custom Liquid sections, interactive product galleries, and custom UI components.",
    icon: "Sliders",
    features: ["Liquid Custom Sections", "Header & Navigation Styling", "Custom Product Badges", "Cart Drawer Enhancements"],
    displayOrder: 2,
    isPublished: true,
  },
  {
    title: "Shopify Product & Store Migration",
    description:
      "Seamless migration of large-scale product catalogs, thousands of complex variants, customer data, and order history into Shopify without downtime.",
    icon: "Database",
    features: ["CSV Data Pipelines", "35k+ Variant Handling", "Metafield Mapping", "Zero Data Loss", "SEO Redirection Planning"],
    displayOrder: 3,
    isPublished: true,
  },
  {
    title: "MERN Stack Web Application Development",
    description:
      "Full-stack custom web applications powered by MongoDB, Express.js, React, and Node.js with secure authentication and real-time features.",
    icon: "Layers",
    features: ["RESTful API Architecture", "Secure JWT / Cookie Auth", "Role-based Access Control", "Dynamic Database Integration"],
    displayOrder: 4,
    isPublished: true,
  },
  {
    title: "Next.js Modern Web Applications",
    description:
      "Modern web development using Next.js App Router, TypeScript, and Server Components for blazingly fast load times and top SEO rankings.",
    icon: "Zap",
    features: ["Server Components & SSR", "TypeScript Type Safety", "Tailwind CSS Styling", "API Route Handlers"],
    displayOrder: 5,
    isPublished: true,
  },
  {
    title: "Responsive Frontend Engineering",
    description:
      "Pixel-perfect translation of Figma designs into clean, semantic, and accessible code that looks stunning on every device and viewport.",
    icon: "Smartphone",
    features: ["Mobile & Tablet Optimization", "Accessible Semantic HTML", "Smooth CSS & Framer Motion Animations", "Cross-Browser Testing"],
    displayOrder: 6,
    isPublished: true,
  },
];

export const DEFAULT_AI_JOURNEY: Array<Omit<IAIJourney, "_id" | "createdAt" | "updatedAt">> = [
  {
    title: "Exploring AI API Integrations in Modern Web Apps",
    description:
      "Integrating LLM APIs and modern multimodal models into web applications to provide contextual assistance, automated categorization, and intelligent search capabilities.",
    category: "API Integrations",
    technologies: ["Next.js", "OpenAI API", "Gemini API", "TypeScript"],
    imageUrl: "",
    imagePublicId: "",
    externalLink: "https://github.com/Ratul01921",
    date: "2026 - Ongoing",
    isPublished: true,
    displayOrder: 1,
  },
  {
    title: "AI Agent Workflows & Developer Productivity",
    description:
      "Investigating autonomous agent architectures, tool execution patterns, and prompt engineering strategies to accelerate development cycles and automate repetitive tasks.",
    category: "AI Agent Workflows",
    technologies: ["AI Agents", "Automations", "CLI Tooling", "Workflow Scripts"],
    imageUrl: "",
    imagePublicId: "",
    externalLink: "https://github.com/Ratul01921",
    date: "2026 - Active",
    isPublished: true,
    displayOrder: 2,
  },
  {
    title: "Intelligent Automation for E-Commerce Data",
    description:
      "Experimenting with automated product data classification, attribute extraction, and bulk variant description generation to streamline Shopify store operations.",
    category: "Intelligent Automation",
    technologies: ["Shopify Liquid", "Node.js", "CSV Pipelines", "AI Workflows"],
    imageUrl: "",
    imagePublicId: "",
    externalLink: "",
    date: "2025 - 2026",
    isPublished: true,
    displayOrder: 3,
  },
];
