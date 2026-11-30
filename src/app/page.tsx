import connectToDatabase from "@/lib/mongodb";
import WebsiteSettings from "@/models/WebsiteSettings";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Experience from "@/models/Experience";
import Education from "@/models/Education";
import Service from "@/models/Service";
import AIJourney from "@/models/AIJourney";
import Testimonial from "@/models/Testimonial";

import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ServicesSection from "@/components/portfolio/ServicesSection";
import AIJourneySection from "@/components/portfolio/AIJourneySection";
import ExperienceEducationSection from "@/components/portfolio/ExperienceEducationSection";
import TestimonialsSection from "@/components/portfolio/TestimonialsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import SmoothScrollProvider from "@/components/portfolio/SmoothScrollProvider";
import CustomCursor from "@/components/portfolio/CustomCursor";

// Fallback initial data in case database is in initial setup/offline mode
const fallbackSettings = {
  siteTitle: "MD. Shahriar Ratul — Shopify & MERN Stack Developer",
  headline: "Building for the web. Evolving with AI.",
  subheadline:
    "I build high-performing Shopify storefronts and modern full-stack web applications, while continuously exploring AI-powered applications and intelligent automation.",
  shortBio:
    "Shopify & MERN Stack Developer with 2+ years of experience and 250+ websites built, creating conversion-driven storefronts and scalable web applications.",
  fullBio:
    "I am a Shopify & MERN Stack Developer with over 2 years of professional experience and 250+ websites built. I specialize in custom Shopify Liquid themes, high-converting e-commerce storefronts, and full-stack web applications using React.js, Next.js, Node.js, Express, and MongoDB. Several e-commerce stores I developed are actively operating in the market and generating 1,000+ sales. I am also continuously learning and adapting to AI-powered applications, AI agents, and intelligent automation.",
  location: "Dhaka, Bangladesh",
  email: "shahriarratul84@gmail.com",
  githubUrl: "https://github.com/Ratul01921",
  linkedinUrl: "https://bd.linkedin.com/in/shahriarratul",
  resumeUrl: "/MD_Shahriar_Ratul_CV.pdf",
  isAvailableForHire: true,
  availabilityStatusText: "Available for new projects & opportunities",
  sectionVisibility: {
    about: true,
    skills: true,
    experience: true,
    education: true,
    projects: true,
    services: true,
    aiJourney: true,
    testimonials: true,
    contact: true,
  },
};

const fallbackProjects = [
  {
    _id: "p1",
    title: "SRR Bazar",
    slug: "srr-bazar",
    description:
      "A technology-focused e-commerce platform built using Next.js and TypeScript. Features an extensive admin dashboard, user authentication, registration & login, secure shopping cart and checkout functionality, and an optimized e-commerce product experience.",
    shortDescription:
      "Tech-focused full-stack e-commerce platform with Next.js, TypeScript, and custom Admin Dashboard.",
    category: "Next.js Applications" as const,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "REST APIs"],
    coverImage: "",
    liveDemoUrl: "",
    githubUrl: "https://github.com/Ratul01921",
    isFeatured: true,
    displayOrder: 1,
    isPublished: true,
  },
  {
    _id: "p2",
    title: "Zhexudai Shopify Store",
    slug: "zhexudai-shopify-store",
    description:
      "Comprehensive Shopify storefront development and large-scale product data migration project. Successfully migrated and structured 700+ products and managed over 35,000+ variants using advanced CSV pipelines. Implemented custom Liquid theme sections, navigation restructuring, and mobile responsiveness.",
    shortDescription:
      "Shopify theme customization & large-scale data migration handling 700+ products and 35,000+ variants.",
    category: "Shopify Development" as const,
    technologies: ["Shopify Liquid", "Online Store 2.0", "Theme Customization", "Metafields", "CSV Data Migration"],
    coverImage: "",
    liveDemoUrl: "",
    githubUrl: "",
    isFeatured: true,
    displayOrder: 2,
    isPublished: true,
  },
  {
    _id: "p3",
    title: "Visa Navigator",
    slug: "visa-navigator",
    description:
      "A comprehensive web application developed with React, Firebase Authentication, Node.js, Express.js, and MongoDB. Delivers secure user authentication, user-specific visa application CRUD operations, real-time status tracking, responsive interface, and robust backend API integration.",
    shortDescription:
      "Full-stack Visa application and tracking platform built with React, Express, and MongoDB.",
    category: "MERN Stack" as const,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Firebase Auth", "Tailwind CSS"],
    coverImage: "",
    liveDemoUrl: "",
    githubUrl: "https://github.com/Ratul01921",
    isFeatured: true,
    displayOrder: 3,
    isPublished: true,
  },
  {
    _id: "p4",
    title: "Historical Artifacts Tracker",
    slug: "historical-artifacts-tracker",
    description:
      "A full-stack tracking and discovery application built using React, Node.js, Express.js, MongoDB Atlas, and Firebase Authentication. Highlights include RESTful API development, full CRUD operations, live search and multi-criteria filtering, user contribution galleries, and responsive UI.",
    shortDescription:
      "Artifact exploration and tracking system with search, filtering, and user authentication.",
    category: "MERN Stack" as const,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase Auth", "REST APIs"],
    coverImage: "",
    liveDemoUrl: "",
    githubUrl: "https://github.com/Ratul01921",
    isFeatured: true,
    displayOrder: 4,
    isPublished: true,
  },
];

const fallbackSkills = [
  // Frontend Development (MERN & Web)
  { _id: "s1", name: "React.js", category: "Frontend Development" as const, displayOrder: 1, isEnabled: true },
  { _id: "s2", name: "Next.js", category: "Frontend Development" as const, displayOrder: 2, isEnabled: true },
  { _id: "s3", name: "TypeScript", category: "Frontend Development" as const, displayOrder: 3, isEnabled: true },
  { _id: "s4", name: "JavaScript ES6+", category: "Frontend Development" as const, displayOrder: 4, isEnabled: true },
  { _id: "s5", name: "Tailwind CSS", category: "Frontend Development" as const, displayOrder: 5, isEnabled: true },
  { _id: "s6", name: "Redux Toolkit", category: "Frontend Development" as const, displayOrder: 6, isEnabled: true },
  { _id: "s7", name: "TanStack Query", category: "Frontend Development" as const, displayOrder: 7, isEnabled: true },
  { _id: "s8", name: "React Hook Form", category: "Frontend Development" as const, displayOrder: 8, isEnabled: true },
  { _id: "s9", name: "HTML5 & CSS3", category: "Frontend Development" as const, displayOrder: 9, isEnabled: true },
  { _id: "s10", name: "DaisyUI", category: "Frontend Development" as const, displayOrder: 10, isEnabled: true },
  { _id: "s11", name: "Framer Motion", category: "Frontend Development" as const, displayOrder: 11, isEnabled: true },
  { _id: "s12", name: "Responsive Web Design", category: "Frontend Development" as const, displayOrder: 12, isEnabled: true },

  // Backend Development (MERN & APIs)
  { _id: "s13", name: "Node.js", category: "Backend Development" as const, displayOrder: 1, isEnabled: true },
  { _id: "s14", name: "Express.js", category: "Backend Development" as const, displayOrder: 2, isEnabled: true },
  { _id: "s15", name: "REST API Development", category: "Backend Development" as const, displayOrder: 3, isEnabled: true },
  { _id: "s16", name: "Authentication & Authorization", category: "Backend Development" as const, displayOrder: 4, isEnabled: true },
  { _id: "s17", name: "JWT", category: "Backend Development" as const, displayOrder: 5, isEnabled: true },
  { _id: "s18", name: "API Integration", category: "Backend Development" as const, displayOrder: 6, isEnabled: true },
  { _id: "s19", name: "Server-side Development", category: "Backend Development" as const, displayOrder: 7, isEnabled: true },

  // Database Systems
  { _id: "s20", name: "MongoDB", category: "Database" as const, displayOrder: 1, isEnabled: true },
  { _id: "s21", name: "MongoDB Atlas", category: "Database" as const, displayOrder: 2, isEnabled: true },
  { _id: "s22", name: "Mongoose", category: "Database" as const, displayOrder: 3, isEnabled: true },
  { _id: "s23", name: "Database Design", category: "Database" as const, displayOrder: 4, isEnabled: true },
  { _id: "s24", name: "Firebase Authentication", category: "Database" as const, displayOrder: 5, isEnabled: true },
  { _id: "s25", name: "Database Integration", category: "Database" as const, displayOrder: 6, isEnabled: true },

  // Shopify Storefront Engineering
  { _id: "s26", name: "Shopify Liquid", category: "Shopify Development" as const, displayOrder: 1, isEnabled: true },
  { _id: "s27", name: "Custom Theme Development", category: "Shopify Development" as const, displayOrder: 2, isEnabled: true },
  { _id: "s28", name: "Theme Architecture", category: "Shopify Development" as const, displayOrder: 3, isEnabled: true },
  { _id: "s29", name: "Online Store 2.0", category: "Shopify Development" as const, displayOrder: 4, isEnabled: true },
  { _id: "s30", name: "Custom Sections & Blocks", category: "Shopify Development" as const, displayOrder: 5, isEnabled: true },
  { _id: "s31", name: "JSON Templates & Schemas", category: "Shopify Development" as const, displayOrder: 6, isEnabled: true },
  { _id: "s32", name: "Metafields & Metaobjects", category: "Shopify Development" as const, displayOrder: 7, isEnabled: true },
  { _id: "s33", name: "AJAX Cart Functionality", category: "Shopify Development" as const, displayOrder: 8, isEnabled: true },
  { _id: "s34", name: "Theme Performance Optimization", category: "Shopify Development" as const, displayOrder: 9, isEnabled: true },
  { _id: "s35", name: "Shopify CLI", category: "Shopify Development" as const, displayOrder: 10, isEnabled: true },

  // Tools & Technologies
  { _id: "s36", name: "Git & GitHub", category: "Tools & Technologies" as const, displayOrder: 1, isEnabled: true },
  { _id: "s37", name: "VS Code", category: "Tools & Technologies" as const, displayOrder: 2, isEnabled: true },
  { _id: "s38", name: "Vercel", category: "Tools & Technologies" as const, displayOrder: 3, isEnabled: true },
  { _id: "s39", name: "Render", category: "Tools & Technologies" as const, displayOrder: 4, isEnabled: true },
  { _id: "s40", name: "Cloudinary", category: "Tools & Technologies" as const, displayOrder: 5, isEnabled: true },
  { _id: "s41", name: "Zod", category: "Tools & Technologies" as const, displayOrder: 6, isEnabled: true },
  { _id: "s42", name: "Figma", category: "Tools & Technologies" as const, displayOrder: 7, isEnabled: true },
  { _id: "s43", name: "Chrome DevTools", category: "Tools & Technologies" as const, displayOrder: 8, isEnabled: true },

  // AI & Modern Workflows
  { _id: "s44", name: "AI Agent Workflows", category: "AI & Automation" as const, displayOrder: 1, isEnabled: true },
  { _id: "s45", name: "AI API Integrations", category: "AI & Automation" as const, displayOrder: 2, isEnabled: true },
  { _id: "s46", name: "Workflow Automation", category: "AI & Automation" as const, displayOrder: 3, isEnabled: true },
  { _id: "s47", name: "AI-Assisted Development", category: "AI & Automation" as const, displayOrder: 4, isEnabled: true },
];

const fallbackExperience = [
  {
    _id: "exp1",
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

const fallbackEducation = [
  {
    _id: "edu1",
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
    _id: "edu2",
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

const fallbackServices = [
  {
    _id: "srv1",
    title: "Shopify Store Development",
    description:
      "End-to-end Shopify store setup and custom theme creation built for speed, high conversions, and seamless mobile purchasing experience.",
    icon: "ShoppingBag",
    features: ["Custom Theme Setup", "Mobile-First Design", "Conversion Rate Optimization", "App Integration", "Speed Optimization"],
    displayOrder: 1,
    isPublished: true,
  },
  {
    _id: "srv2",
    title: "Shopify Theme Customization",
    description:
      "Tailoring existing Shopify themes to match brand identity, adding custom Liquid sections, interactive product galleries, and custom UI components.",
    icon: "Sliders",
    features: ["Liquid Custom Sections", "Header & Navigation Styling", "Custom Product Badges", "Cart Drawer Enhancements"],
    displayOrder: 2,
    isPublished: true,
  },
  {
    _id: "srv3",
    title: "Shopify Product & Store Migration",
    description:
      "Seamless migration of large-scale product catalogs, thousands of complex variants, customer data, and order history into Shopify without downtime.",
    icon: "Database",
    features: ["CSV Data Pipelines", "35k+ Variant Handling", "Metafield Mapping", "Zero Data Loss", "SEO Redirection Planning"],
    displayOrder: 3,
    isPublished: true,
  },
  {
    _id: "srv4",
    title: "MERN Stack Web Application Development",
    description:
      "Full-stack custom web applications powered by MongoDB, Express.js, React, and Node.js with secure authentication and real-time features.",
    icon: "Layers",
    features: ["RESTful API Architecture", "Secure JWT / Cookie Auth", "Role-based Access Control", "Dynamic Database Integration"],
    displayOrder: 4,
    isPublished: true,
  },
  {
    _id: "srv5",
    title: "Next.js Modern Web Applications",
    description:
      "Modern web development using Next.js App Router, TypeScript, and Server Components for blazingly fast load times and top SEO rankings.",
    icon: "Zap",
    features: ["Server Components & SSR", "TypeScript Type Safety", "Tailwind CSS Styling", "API Route Handlers"],
    displayOrder: 5,
    isPublished: true,
  },
  {
    _id: "srv6",
    title: "Responsive Frontend Engineering",
    description:
      "Pixel-perfect translation of Figma designs into clean, semantic, and accessible code that looks stunning on every device and viewport.",
    icon: "Smartphone",
    features: ["Mobile & Tablet Optimization", "Accessible Semantic HTML", "Smooth CSS & Framer Motion Animations", "Cross-Browser Testing"],
    displayOrder: 6,
    isPublished: true,
  },
];

const fallbackAIJourney = [
  {
    _id: "ai1",
    title: "Exploring AI API Integrations in Modern Web Apps",
    description:
      "Integrating LLM APIs and modern multimodal models into web applications to provide contextual assistance, automated categorization, and intelligent search capabilities.",
    category: "API Integrations" as const,
    technologies: ["Next.js", "OpenAI API", "Gemini API", "TypeScript"],
    imageUrl: "",
    externalLink: "https://github.com/Ratul01921",
    date: "2026 - Ongoing",
    isPublished: true,
    displayOrder: 1,
  },
  {
    _id: "ai2",
    title: "AI Agent Workflows & Developer Productivity",
    description:
      "Investigating autonomous agent architectures, tool execution patterns, and prompt engineering strategies to accelerate development cycles and automate repetitive tasks.",
    category: "AI Agent Workflows" as const,
    technologies: ["AI Agents", "Automations", "CLI Tooling", "Workflow Scripts"],
    imageUrl: "",
    externalLink: "https://github.com/Ratul01921",
    date: "2026 - Active",
    isPublished: true,
    displayOrder: 2,
  },
  {
    _id: "ai3",
    title: "Intelligent Automation for E-Commerce Data",
    description:
      "Experimenting with automated product data classification, attribute extraction, and bulk variant description generation to streamline Shopify store operations.",
    category: "Intelligent Automation" as const,
    technologies: ["Shopify Liquid", "Node.js", "CSV Pipelines", "AI Workflows"],
    imageUrl: "",
    externalLink: "",
    date: "2025 - 2026",
    isPublished: true,
    displayOrder: 3,
  },
];

async function getPortfolioData() {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return {
        settings: fallbackSettings,
        projects: fallbackProjects,
        skills: fallbackSkills,
        experiences: fallbackExperience,
        educations: fallbackEducation,
        services: fallbackServices,
        aiJourney: fallbackAIJourney,
        testimonials: [],
      };
    }

    const [
      dbSettings,
      dbProjects,
      dbSkills,
      dbExperiences,
      dbEducations,
      dbServices,
      dbAIJourney,
      dbTestimonials,
    ] = await Promise.all([
      WebsiteSettings.findOne().lean(),
      Project.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Skill.find({ isEnabled: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(),
      Experience.find().sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Education.find().sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Service.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(),
      AIJourney.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
      Testimonial.find({ isPublished: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
    ]);

    const rawData = {
      settings: (dbSettings as any) || fallbackSettings,
      projects: (dbProjects && dbProjects.length > 0 ? (dbProjects as any) : fallbackProjects),
      skills: (dbSkills && dbSkills.length > 0 ? (dbSkills as any) : fallbackSkills),
      experiences: (dbExperiences && dbExperiences.length > 0 ? (dbExperiences as any) : fallbackExperience),
      educations: (dbEducations && dbEducations.length > 0 ? (dbEducations as any) : fallbackEducation),
      services: (dbServices && dbServices.length > 0 ? (dbServices as any) : fallbackServices),
      aiJourney: (dbAIJourney && dbAIJourney.length > 0 ? (dbAIJourney as any) : fallbackAIJourney),
      testimonials: (dbTestimonials as any) || [],
    };

    return JSON.parse(JSON.stringify(rawData));
  } catch (error) {
    console.warn("Portfolio data fetch error, rendering with fallback data:", error);
    return {
      settings: fallbackSettings,
      projects: fallbackProjects,
      skills: fallbackSkills,
      experiences: fallbackExperience,
      educations: fallbackEducation,
      services: fallbackServices,
      aiJourney: fallbackAIJourney,
      testimonials: [],
    };
  }
}

export default async function HomePage() {
  const data = await getPortfolioData();
  const {
    settings,
    projects,
    skills,
    experiences,
    educations,
    services,
    aiJourney,
    testimonials,
  } = data;

  const visibility = settings?.sectionVisibility || fallbackSettings.sectionVisibility;

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <div className="relative min-h-screen bg-[#060913] text-[#e2e8f0]">
        <Navbar />

        <main>
          <HeroSection settings={settings} />

          {visibility.about !== false && <AboutSection settings={settings} />}

          {visibility.skills !== false && <SkillsSection skills={skills} />}

          {visibility.projects !== false && <ProjectsSection projects={projects} />}

          {visibility.services !== false && <ServicesSection services={services} />}

          {visibility.aiJourney !== false && <AIJourneySection items={aiJourney} />}

          {visibility.experience !== false && (
            <ExperienceEducationSection
              experiences={experiences}
              educations={educations}
            />
          )}

          {visibility.testimonials !== false && (
            <TestimonialsSection testimonials={testimonials} />
          )}

          {visibility.contact !== false && <ContactSection settings={settings} />}
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
