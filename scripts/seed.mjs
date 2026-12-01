import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadEnv() {
  const envPath = path.resolve(__dirname, "../.env.local");
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, "utf-8").split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const idx = trimmed.indexOf("=");
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim();
        const value = trimmed.slice(idx + 1).trim();
        if (!process.env[key]) {
          process.env[key] = value.replace(/(^["']|["']$)/g, "");
        }
      }
    }
  }
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

loadEnv();

const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "shahriarratul84@gmail.com").toLowerCase().trim();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "AdminSecureRatul2026!";

async function runSeed() {
  if (!MONGODB_URI) {
    console.error("❌ MONGODB_URI not found in environment variables");
    process.exit(1);
  }

  const maskedUri = MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, "//***:***@");
  console.log("🌱 Running Non-Destructive Idempotent Portfolio Seed / Migration...");
  console.log(`📡 Connecting to MongoDB at: ${maskedUri} ...`);

  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    console.log("✅ Connected to MongoDB");

    const db = mongoose.connection.db;
    const now = new Date();

    // 1. Admin Setup (preserve existing admin account & password if already present)
    console.log("👤 Checking Admin Account...");
    const adminCollection = db.collection("admins");
    const existingAdmin = await adminCollection.findOne({ email: ADMIN_EMAIL });
    if (existingAdmin) {
      console.log(`ℹ️ Existing admin preserved: ${ADMIN_EMAIL}`);
    } else {
      const anyAdmin = await adminCollection.findOne({});
      if (anyAdmin) {
        console.log("ℹ️ Existing admin account already present in database; skipping creation.");
      } else {
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, salt);
        await adminCollection.insertOne({
          email: ADMIN_EMAIL,
          password: hashedPassword,
          name: "MD. Shahriar Ratul",
          role: "admin",
          createdAt: now,
          updatedAt: now,
        });
        console.log(`✅ Initial admin created: ${ADMIN_EMAIL}`);
      }
    }

    // 2. Website Settings (preserve existing settings; only backfill missing fields)
    console.log("⚙️ Checking Website Settings...");
    const settingsCollection = db.collection("websitesettings");
    const defaultSettings = {
      siteTitle: "MD. Shahriar Ratul — Shopify & MERN Stack Developer",
      siteDescription:
        "Personal portfolio of MD. Shahriar Ratul, specializing in modern Shopify storefronts, full-stack MERN applications, and intelligent AI workflows.",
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
      seoTitle: "MD. Shahriar Ratul | Shopify & MERN Stack Developer",
      seoDescription:
        "Official portfolio of MD. Shahriar Ratul: Shopify Storefronts, MERN Stack Applications, and AI integrations.",
      keywords: [
        "Shopify Developer",
        "MERN Stack Developer",
        "React",
        "Next.js",
        "Liquid",
        "Frontend Developer",
        "Full-Stack Developer",
        "AI-Adaptive Developer",
      ],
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

    const existingSettings = await settingsCollection.findOne({});
    if (!existingSettings) {
      await settingsCollection.insertOne({
        ...defaultSettings,
        createdAt: now,
        updatedAt: now,
      });
      console.log("✅ Website settings inserted");
    } else {
      const backfill = {};
      for (const [k, v] of Object.entries(defaultSettings)) {
        if (existingSettings[k] === undefined || existingSettings[k] === null) {
          backfill[k] = v;
        }
      }
      if (Object.keys(backfill).length > 0) {
        await settingsCollection.updateOne({ _id: existingSettings._id }, { $set: backfill });
        console.log(`✅ Backfilled missing website settings fields: ${Object.keys(backfill).join(", ")}`);
      } else {
        console.log("ℹ️ Existing website settings preserved");
      }
    }

    // 3. Projects (match by slug or title; never delete or overwrite existing)
    console.log("🚀 Checking Projects...");
    const projectsCollection = db.collection("projects");
    const initialProjects = [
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
    let projInserted = 0;
    for (const proj of initialProjects) {
      const exists = await projectsCollection.findOne({
        $or: [
          { slug: proj.slug },
          { title: { $regex: new RegExp(`^${escapeRegex(proj.title)}$`, "i") } },
        ],
      });
      if (!exists) {
        await projectsCollection.insertOne({ ...proj, createdAt: now, updatedAt: now });
        projInserted += 1;
      }
    }
    console.log(`✅ Projects checked (${projInserted} inserted, ${initialProjects.length - projInserted} preserved)`);

    // 4. Skills (match by name + category; never delete or overwrite existing)
    console.log("⚡ Checking Skills...");
    const skillsCollection = db.collection("skills");
    const initialSkills = [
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

      { name: "Node.js", category: "Backend Development", icon: "Server", proficiencyLevel: "Proficient", displayOrder: 1, isEnabled: true },
      { name: "Express.js", category: "Backend Development", icon: "Cpu", proficiencyLevel: "Proficient", displayOrder: 2, isEnabled: true },
      { name: "REST API Development", category: "Backend Development", icon: "Network", proficiencyLevel: "Advanced", displayOrder: 3, isEnabled: true },
      { name: "Authentication & Authorization", category: "Backend Development", icon: "Shield", proficiencyLevel: "Advanced", displayOrder: 4, isEnabled: true },
      { name: "JWT", category: "Backend Development", icon: "Key", proficiencyLevel: "Advanced", displayOrder: 5, isEnabled: true },
      { name: "API Integration", category: "Backend Development", icon: "Webhook", proficiencyLevel: "Advanced", displayOrder: 6, isEnabled: true },
      { name: "Server-side Development", category: "Backend Development", icon: "Terminal", proficiencyLevel: "Proficient", displayOrder: 7, isEnabled: true },

      { name: "MongoDB", category: "Database", icon: "Database", proficiencyLevel: "Proficient", displayOrder: 1, isEnabled: true },
      { name: "MongoDB Atlas", category: "Database", icon: "Cloud", proficiencyLevel: "Proficient", displayOrder: 2, isEnabled: true },
      { name: "Mongoose", category: "Database", icon: "Table", proficiencyLevel: "Proficient", displayOrder: 3, isEnabled: true },
      { name: "Database Design", category: "Database", icon: "HardDrive", proficiencyLevel: "Proficient", displayOrder: 4, isEnabled: true },
      { name: "Firebase Authentication", category: "Database", icon: "Flame", proficiencyLevel: "Proficient", displayOrder: 5, isEnabled: true },
      { name: "Database Integration", category: "Database", icon: "Share2", proficiencyLevel: "Proficient", displayOrder: 6, isEnabled: true },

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

      { name: "Git & GitHub", category: "Tools & Technologies", icon: "GitBranch", proficiencyLevel: "Advanced", displayOrder: 1, isEnabled: true },
      { name: "VS Code", category: "Tools & Technologies", icon: "Terminal", proficiencyLevel: "Advanced", displayOrder: 2, isEnabled: true },
      { name: "Vercel", category: "Tools & Technologies", icon: "CloudUpload", proficiencyLevel: "Proficient", displayOrder: 3, isEnabled: true },
      { name: "Render", category: "Tools & Technologies", icon: "Server", proficiencyLevel: "Proficient", displayOrder: 4, isEnabled: true },
      { name: "Cloudinary", category: "Tools & Technologies", icon: "Image", proficiencyLevel: "Proficient", displayOrder: 5, isEnabled: true },
      { name: "Zod", category: "Tools & Technologies", icon: "ShieldCheck", proficiencyLevel: "Proficient", displayOrder: 6, isEnabled: true },
      { name: "Figma", category: "Tools & Technologies", icon: "Figma", proficiencyLevel: "Proficient", displayOrder: 7, isEnabled: true },
      { name: "Chrome DevTools", category: "Tools & Technologies", icon: "Inspect", proficiencyLevel: "Advanced", displayOrder: 8, isEnabled: true },

      { name: "AI Agent Workflows", category: "AI & Automation", icon: "Bot", proficiencyLevel: "Evolving / Active Learner", displayOrder: 1, isEnabled: true },
      { name: "AI API Integrations", category: "AI & Automation", icon: "Sparkles", proficiencyLevel: "Evolving / Active Learner", displayOrder: 2, isEnabled: true },
      { name: "Workflow Automation", category: "AI & Automation", icon: "Workflow", proficiencyLevel: "Active Exploration", displayOrder: 3, isEnabled: true },
      { name: "AI-Assisted Development", category: "AI & Automation", icon: "Wand2", proficiencyLevel: "Daily Practice", displayOrder: 4, isEnabled: true },
    ];
    let skillInserted = 0;
    for (const s of initialSkills) {
      const exists = await skillsCollection.findOne({
        name: { $regex: new RegExp(`^${escapeRegex(s.name)}$`, "i") },
        category: s.category,
      });
      if (!exists) {
        await skillsCollection.insertOne({ ...s, createdAt: now, updatedAt: now });
        skillInserted += 1;
      }
    }
    console.log(`✅ Skills checked (${skillInserted} inserted, ${initialSkills.length - skillInserted} preserved)`);

    // 5. Experience
    console.log("💼 Checking Experience...");
    const experienceCollection = db.collection("experiences");
    const initialExperience = [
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
    let expInserted = 0;
    for (const exp of initialExperience) {
      const exists = await experienceCollection.findOne({
        title: { $regex: new RegExp(`^${escapeRegex(exp.title)}$`, "i") },
        company: { $regex: new RegExp(`^${escapeRegex(exp.company)}$`, "i") },
      });
      if (!exists) {
        await experienceCollection.insertOne({ ...exp, createdAt: now, updatedAt: now });
        expInserted += 1;
      }
    }
    console.log(`✅ Experience checked (${expInserted} inserted, ${initialExperience.length - expInserted} preserved)`);

    // 6. Education
    console.log("🎓 Checking Education...");
    const educationCollection = db.collection("educations");
    const initialEducation = [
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
    let eduInserted = 0;
    for (const edu of initialEducation) {
      const exists = await educationCollection.findOne({
        degree: { $regex: new RegExp(`^${escapeRegex(edu.degree)}$`, "i") },
        institution: { $regex: new RegExp(`^${escapeRegex(edu.institution)}$`, "i") },
      });
      if (!exists) {
        await educationCollection.insertOne({ ...edu, createdAt: now, updatedAt: now });
        eduInserted += 1;
      }
    }
    console.log(`✅ Education checked (${eduInserted} inserted, ${initialEducation.length - eduInserted} preserved)`);

    // 7. Services
    console.log("🛠️ Checking Services...");
    const servicesCollection = db.collection("services");
    const initialServices = [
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
    let srvInserted = 0;
    for (const srv of initialServices) {
      const exists = await servicesCollection.findOne({
        title: { $regex: new RegExp(`^${escapeRegex(srv.title)}$`, "i") },
      });
      if (!exists) {
        await servicesCollection.insertOne({ ...srv, createdAt: now, updatedAt: now });
        srvInserted += 1;
      }
    }
    console.log(`✅ Services checked (${srvInserted} inserted, ${initialServices.length - srvInserted} preserved)`);

    // 8. AI Journey
    console.log("🤖 Checking AI Journey...");
    const aiJourneyCollection = db.collection("aijourneys");
    const initialAIJourney = [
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
    let aiInserted = 0;
    for (const ai of initialAIJourney) {
      const exists = await aiJourneyCollection.findOne({
        title: { $regex: new RegExp(`^${escapeRegex(ai.title)}$`, "i") },
      });
      if (!exists) {
        await aiJourneyCollection.insertOne({ ...ai, createdAt: now, updatedAt: now });
        aiInserted += 1;
      }
    }
    console.log(`✅ AI Journey checked (${aiInserted} inserted, ${initialAIJourney.length - aiInserted} preserved)`);

    // Record migration completion marker so deleted defaults aren't re-inserted automatically
    await db.collection("migrations").updateOne(
      { key: "portfolio_defaults_v1" },
      { $set: { key: "portfolio_defaults_v1", completedAt: now } },
      { upsert: true }
    );

    console.log("🎉 Non-destructive migration / seed completed successfully!");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
}

runSeed();
