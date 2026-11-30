"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  ShoppingBag,
  Wrench,
  Bot,
  Cpu,
  CheckCircle,
  ShieldCheck,
  Layers,
  Terminal,
} from "lucide-react";
import {
  ShopifyIcon,
  ReactIcon,
  NextJsIcon,
  MongoDbIcon,
  ExpressIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  TailwindIcon,
  NodeIcon,
  GitIcon,
  FirebaseIcon,
  ReduxIcon,
  FigmaIcon,
} from "@/components/shared/Icons";
import { ISkill, SkillCategory } from "@/types";

interface SkillsSectionProps {
  skills: ISkill[];
}

const CATEGORY_CONFIG: Record<
  SkillCategory,
  {
    icon: any;
    color: string;
    borderColor: string;
    badgeBg: string;
    accentGlow: string;
  }
> = {
  "Frontend Development": {
    icon: Code2,
    color: "text-cyan-400",
    borderColor: "border-cyan-500/30 hover:border-cyan-400/60",
    badgeBg: "bg-cyan-950/40 text-cyan-200 border-cyan-800/50 hover:bg-cyan-900/50 hover:border-cyan-400/50",
    accentGlow: "rgba(6,182,212,0.12)",
  },
  "Backend Development": {
    icon: Server,
    color: "text-blue-400",
    borderColor: "border-blue-500/30 hover:border-blue-400/60",
    badgeBg: "bg-blue-950/40 text-blue-200 border-blue-800/50 hover:bg-blue-900/50 hover:border-blue-400/50",
    accentGlow: "rgba(59,130,246,0.12)",
  },
  Database: {
    icon: Database,
    color: "text-teal-400",
    borderColor: "border-teal-500/30 hover:border-teal-400/60",
    badgeBg: "bg-teal-950/40 text-teal-200 border-teal-800/50 hover:bg-teal-900/50 hover:border-teal-400/50",
    accentGlow: "rgba(20,184,166,0.12)",
  },
  "Shopify Development": {
    icon: ShoppingBag,
    color: "text-emerald-400",
    borderColor: "border-emerald-500/30 hover:border-emerald-400/60",
    badgeBg: "bg-emerald-950/40 text-emerald-200 border-emerald-800/50 hover:bg-emerald-900/50 hover:border-emerald-400/50",
    accentGlow: "rgba(16,185,129,0.12)",
  },
  "Tools & Technologies": {
    icon: Wrench,
    color: "text-amber-400",
    borderColor: "border-amber-500/30 hover:border-amber-400/60",
    badgeBg: "bg-amber-950/40 text-amber-200 border-amber-800/50 hover:bg-amber-900/50 hover:border-amber-400/50",
    accentGlow: "rgba(245,158,11,0.12)",
  },
  "AI & Automation": {
    icon: Bot,
    color: "text-purple-400",
    borderColor: "border-purple-500/30 hover:border-purple-400/60",
    badgeBg: "bg-purple-950/40 text-purple-200 border-purple-800/50 hover:bg-purple-900/50 hover:border-purple-400/50",
    accentGlow: "rgba(168,85,247,0.12)",
  },
};

const ORDERED_CATEGORIES: SkillCategory[] = [
  "Frontend Development",
  "Backend Development",
  "Database",
  "Shopify Development",
  "Tools & Technologies",
  "AI & Automation",
];

// Balanced 8 Core Pillars Showcase with Authentic Brand Icons
const CORE_PILLARS = [
  { name: "React.js", role: "Modern Frontend", icon: ReactIcon, color: "text-cyan-400", glow: "hover:border-cyan-500/50" },
  { name: "Next.js", role: "Full-Stack Web", icon: NextJsIcon, color: "text-white", glow: "hover:border-slate-500/50" },
  { name: "Node.js", role: "Backend Runtime", icon: NodeIcon, color: "text-emerald-400", glow: "hover:border-emerald-500/50" },
  { name: "Express.js", role: "RESTful APIs", icon: ExpressIcon, color: "text-slate-300", glow: "hover:border-slate-400/50" },
  { name: "MongoDB", role: "Database Systems", icon: MongoDbIcon, color: "text-green-400", glow: "hover:border-green-500/50" },
  { name: "Shopify Liquid", role: "Custom Storefronts", icon: ShopifyIcon, color: "text-emerald-400", glow: "hover:border-emerald-500/50" },
  { name: "TypeScript", role: "Type-Safe Code", icon: TypeScriptIcon, color: "text-blue-400", glow: "hover:border-blue-500/50" },
  { name: "Tailwind CSS", role: "Responsive UI", icon: TailwindIcon, color: "text-cyan-400", glow: "hover:border-cyan-500/50" },
];

// MERN & Full-Stack Capabilities
const MERN_CAPABILITIES = [
  { title: "React & Next.js Architecture", desc: "Component-driven interfaces, App Router, SSR/SSG, and optimized state management." },
  { title: "Node & Express REST APIs", desc: "Scalable backend routing, JWT authentication, middleware pipelines, and error handling." },
  { title: "MongoDB Atlas & Mongoose", desc: "Schema design, relational population, aggregation pipelines, and indexing." },
  { title: "Full-Stack Security & Auth", desc: "Bcrypt password hashing, secure HTTP-only cookies, role-based authorization." },
];

// Advanced Shopify Capabilities
const SHOPIFY_CAPABILITIES = [
  { title: "Custom Liquid Themes", desc: "Bespoke storefront development adhering to Shopify Liquid standards and best practices." },
  { title: "Online Store 2.0 & Blocks", desc: "Configurable JSON templates, dynamic sections, and merchant-friendly customization controls." },
  { title: "Metafields & Dynamic Data", desc: "Extending product schemas with structured metaobjects, custom attributes, and tags." },
  { title: "Cart & Checkout UX", desc: "AJAX slide-out carts, quick add-to-cart workflows, and friction-free purchase flows." },
];

// Helper to render recognizable brand icons
function getSkillIcon(name: string, category: SkillCategory) {
  const lower = name.toLowerCase();
  if (lower.includes("react hook") || lower.includes("redux")) return <ReduxIcon className="w-4 h-4 text-purple-400 shrink-0" />;
  if (lower.includes("react")) return <ReactIcon className="w-4 h-4 text-cyan-400 shrink-0" />;
  if (lower.includes("next")) return <NextJsIcon className="w-4 h-4 text-white shrink-0" />;
  if (lower.includes("express")) return <ExpressIcon className="w-4 h-4 text-slate-300 shrink-0" />;
  if (lower.includes("node")) return <NodeIcon className="w-4 h-4 text-emerald-400 shrink-0" />;
  if (lower.includes("mongo")) return <MongoDbIcon className="w-4 h-4 text-green-400 shrink-0" />;
  if (lower.includes("shopify") || lower.includes("liquid") || lower.includes("store")) return <ShopifyIcon className="w-4 h-4 text-emerald-400 shrink-0" />;
  if (lower.includes("typescript")) return <TypeScriptIcon className="w-4 h-4 text-blue-400 shrink-0" />;
  if (lower.includes("javascript")) return <JavaScriptIcon className="w-4 h-4 text-yellow-400 shrink-0" />;
  if (lower.includes("tailwind")) return <TailwindIcon className="w-4 h-4 text-cyan-400 shrink-0" />;
  if (lower.includes("git")) return <GitIcon className="w-4 h-4 text-orange-400 shrink-0" />;
  if (lower.includes("firebase")) return <FirebaseIcon className="w-4 h-4 text-amber-400 shrink-0" />;
  if (lower.includes("figma")) return <FigmaIcon className="w-4 h-4 text-pink-400 shrink-0" />;
  if (lower.includes("ai") || lower.includes("agent")) return <Bot className="w-4 h-4 text-purple-400 shrink-0" />;

  const Fallback = CATEGORY_CONFIG[category]?.icon || Code2;
  return <Fallback className={`w-4 h-4 ${CATEGORY_CONFIG[category]?.color || "text-cyan-400"} shrink-0`} />;
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [activeTab, setActiveTab] = useState<"All" | SkillCategory>("All");

  // Group skills by category
  const groupedSkills = ORDERED_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = skills
        .filter((s) => s.category === cat && s.isEnabled)
        .sort((a, b) => a.displayOrder - b.displayOrder);
      return acc;
    },
    {} as Record<SkillCategory, ISkill[]>
  );

  const displayedCategories =
    activeTab === "All"
      ? ORDERED_CATEGORIES
      : ORDERED_CATEGORIES.filter((c) => c === activeTab);

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 bg-dot-pattern overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto space-y-16 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Core Capabilities &amp; <span className="text-gradient-cyan">Technology Stack</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A balanced engineering foundation spanning full-stack MERN web architectures and high-converting Shopify storefront solutions.
          </p>
        </motion.div>

        {/* 8 Core Pillars Showcase Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CORE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.name}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`p-3.5 rounded-2xl bg-[#090e1c] border border-slate-800 ${pillar.glow} transition-all text-center space-y-2 shadow-lg group`}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center mx-auto group-hover:scale-110 group-hover:border-slate-700 transition-transform shadow-inner">
                  <Icon className={`w-5 h-5 ${pillar.color}`} />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight leading-tight">
                    {pillar.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{pillar.role}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Balanced Dual Architecture Showcase: MERN vs Shopify */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: MERN Stack & Full-Stack Systems */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl sm:rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-[#0c1426] via-[#091020] to-[#070d1a] border border-cyan-500/35 shadow-xl space-y-5"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Code2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    MERN &amp; Full-Stack Systems
                  </h3>
                  <p className="text-xs text-cyan-300 font-medium">
                    React &bull; Next.js &bull; Node &bull; Express &bull; MongoDB
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-semibold">
                Architecture
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {MERN_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="p-3.5 rounded-xl bg-[#080d19]/80 border border-slate-800/80 hover:border-cyan-500/35 transition-colors space-y-1"
                >
                  <p className="text-xs sm:text-sm font-bold text-cyan-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>{cap.title}</span>
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Advanced Shopify Storefronts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl sm:rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-[#0c1424] via-[#091122] to-[#070d1a] border border-emerald-500/35 shadow-xl space-y-5"
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShopifyIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Shopify Storefront Engineering
                  </h3>
                  <p className="text-xs text-emerald-300 font-medium">
                    Shopify Liquid &bull; Online Store 2.0 &bull; AJAX Cart
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold">
                Storefronts
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SHOPIFY_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="p-3.5 rounded-xl bg-[#080d19]/80 border border-slate-800/80 hover:border-emerald-500/35 transition-colors space-y-1"
                >
                  <p className="text-xs sm:text-sm font-bold text-emerald-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{cap.title}</span>
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Category Filter Pills (No counts displayed) */}
        <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
          <button
            onClick={() => setActiveTab("All")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
              activeTab === "All"
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 font-semibold"
                : "bg-[#0c1222] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700"
            }`}
          >
            All Categories
          </button>
          {ORDERED_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                activeTab === cat
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 font-semibold"
                  : "bg-[#0c1222] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedCategories.map((category) => {
              const categorySkills = groupedSkills[category] || [];
              if (categorySkills.length === 0) return null;

              const config = CATEGORY_CONFIG[category];
              const Icon = config.icon;

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className={`glow-card rounded-2xl p-6 sm:p-7 border ${config.borderColor} transition-all duration-300 flex flex-col justify-between`}
                >
                  <div className="space-y-5">
                    {/* Category Header (No count indicator) */}
                    <div className="flex items-center gap-3.5 pb-2 border-b border-slate-800/80">
                      <div className="p-3 rounded-xl bg-[#0a0f1d] border border-slate-800 shrink-0">
                        <Icon className={`w-5 h-5 ${config.color}`} />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                          {category}
                        </h3>
                        <p className="text-xs text-slate-400 font-medium">
                          Production Verified
                        </p>
                      </div>
                    </div>

                    {/* Skills Pills List with Real SVG Icons */}
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {categorySkills.map((skill) => (
                        <span
                          key={skill._id || skill.name}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${config.badgeBg}`}
                        >
                          {getSkillIcon(skill.name, category)}
                          <span>{skill.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-3.5 border-t border-slate-800/70 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-medium text-slate-300">Competence</span>
                    <span className="text-cyan-400 font-mono flex items-center gap-1.5 font-medium">
                      <CheckCircle className="w-3.5 h-3.5" /> Production Ready
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
