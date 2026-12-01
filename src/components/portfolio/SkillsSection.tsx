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

import type { ComponentType } from "react";

const CATEGORY_CONFIG: Record<
  SkillCategory,
  {
    icon: ComponentType<{ className?: string }>;
    subtitle: string;
    tag: string;
    accentText: string;
    accentIconBg: string;
  }
> = {
  "Frontend Development": {
    icon: Code2,
    subtitle: "Interactive UI, SSR & Responsive Architecture",
    tag: "Frontend",
    accentText: "text-cyan-400",
    accentIconBg: "bg-cyan-500/10 border-cyan-500/25 text-cyan-400",
  },
  "Shopify Development": {
    icon: ShoppingBag,
    subtitle: "Custom Liquid Themes & Online Store 2.0",
    tag: "E-Commerce",
    accentText: "text-emerald-400",
    accentIconBg: "bg-emerald-500/10 border-emerald-500/25 text-emerald-400",
  },
  "Backend Development": {
    icon: Server,
    subtitle: "RESTful APIs, Auth & Server Engineering",
    tag: "Backend",
    accentText: "text-cyan-400",
    accentIconBg: "bg-cyan-500/10 border-cyan-500/25 text-cyan-400",
  },
  "Tools & Technologies": {
    icon: Wrench,
    subtitle: "Deployment, Media, Validation & Workflow",
    tag: "Tooling",
    accentText: "text-blue-400",
    accentIconBg: "bg-blue-500/10 border-blue-500/25 text-blue-400",
  },
  Database: {
    icon: Database,
    subtitle: "NoSQL Modeling, Atlas & Auth Systems",
    tag: "Data Layer",
    accentText: "text-cyan-400",
    accentIconBg: "bg-cyan-500/10 border-cyan-500/25 text-cyan-400",
  },
  "AI & Automation": {
    icon: Bot,
    subtitle: "Agent Workflows & Practical LLM Integration",
    tag: "AI Frontier",
    accentText: "text-blue-400",
    accentIconBg: "bg-blue-500/10 border-blue-500/25 text-blue-400",
  },
};

// Ordered to pair balanced card heights cleanly across the 2-column grid
const ORDERED_CATEGORIES: SkillCategory[] = [
  "Frontend Development",
  "Shopify Development",
  "Backend Development",
  "Tools & Technologies",
  "Database",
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
  if (lower.includes("ai") || lower.includes("agent")) return <Bot className="w-4 h-4 text-cyan-400 shrink-0" />;

  const Fallback = CATEGORY_CONFIG[category]?.icon || Code2;
  return <Fallback className={`w-4 h-4 ${CATEGORY_CONFIG[category]?.accentText || "text-cyan-400"} shrink-0`} />;
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [activeTab, setActiveTab] = useState<"All" | SkillCategory>("All");

  // Group enabled skills by category
  const groupedSkills = ORDERED_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = skills
        .filter((s) => s.category === cat && s.isEnabled)
        .sort((a, b) => a.displayOrder - b.displayOrder);
      return acc;
    },
    {} as Record<SkillCategory, ISkill[]>
  );

  const displayedCategories = (
    activeTab === "All"
      ? ORDERED_CATEGORIES
      : ORDERED_CATEGORIES.filter((c) => c === activeTab)
  ).filter((cat) => (groupedSkills[cat]?.length || 0) > 0);

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 bg-dot-pattern overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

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

        {/* Categorized Technology Matrix */}
        <div className="space-y-8 pt-2">
          {/* Category Filter Bar */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab("All")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === "All"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 font-semibold"
                  : "bg-[#0a101f] text-slate-300 hover:text-white border border-slate-800 hover:border-cyan-500/40"
              }`}
            >
              All Categories
            </button>
            {ORDERED_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeTab === cat
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 font-semibold"
                    : "bg-[#0a101f] text-slate-300 hover:text-white border border-slate-800 hover:border-cyan-500/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Harmonized 2-Column Matrix (or Single Focused Panel when Filtered) */}
          {displayedCategories.length === 0 ? (
            <div className="p-12 text-center border border-dashed border-slate-800 rounded-3xl max-w-md mx-auto">
              <Cpu className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-300">No skills available in this category</p>
            </div>
          ) : (
            <div
              className={
                activeTab === "All"
                  ? "grid grid-cols-1 lg:grid-cols-2 gap-6"
                  : "max-w-5xl mx-auto"
              }
            >
              <AnimatePresence mode="popLayout">
                {displayedCategories.map((category) => {
                  const categorySkills = groupedSkills[category] || [];
                  const config = CATEGORY_CONFIG[category];
                  const Icon = config.icon;
                  const isFilteredSingle = activeTab !== "All";

                  return (
                    <motion.div
                      key={category}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.3 }}
                      className="glow-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-800/90 hover:border-cyan-500/35 transition-all duration-300 space-y-5"
                    >
                      {/* Clean Header */}
                      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${config.accentIconBg}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
                              {category}
                            </h3>
                            <p className="text-xs text-slate-400 font-medium truncate">
                              {config.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 text-[11px] font-mono font-medium shrink-0">
                          {config.tag}
                        </span>
                      </div>

                      {/* Uniform Dark-Slate Skill Grid Matching Site Palette */}
                      <div
                        className={
                          isFilteredSingle
                            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
                            : "grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                        }
                      >
                        {categorySkills.map((skill) => (
                          <div
                            key={skill._id || skill.name}
                            className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#070b15]/95 border border-slate-800/90 hover:border-cyan-500/40 hover:bg-[#0b1324] transition-all duration-200 group/item min-h-[44px]"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800/90 group-hover/item:border-cyan-500/30 flex items-center justify-center shrink-0 transition-colors">
                                {getSkillIcon(skill.name, category)}
                              </span>
                              <span className="text-xs sm:text-[13px] font-medium text-slate-200 group-hover/item:text-white transition-colors leading-snug truncate">
                                {skill.name}
                              </span>
                            </div>

                            {isFilteredSingle && skill.proficiencyLevel && (
                              <span className="text-[10px] font-mono text-cyan-300/80 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-md shrink-0">
                                {skill.proficiencyLevel}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
