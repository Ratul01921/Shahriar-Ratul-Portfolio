"use client";

import { useEffect, useState, type ComponentType, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Layers,
  Boxes,
  Sliders,
  ShoppingCart,
  Webhook,
  Sparkles,
  Image as ImageIcon,
  Orbit,
} from "lucide-react";
import {
  ShopifyIcon,
  ReactIcon,
  NextJsIcon,
  MongoDbIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  TailwindIcon,
  NodeIcon,
  GitIcon,
} from "@/components/shared/Icons";
import { ISkill } from "@/types";

interface SkillsSectionProps {
  skills: ISkill[];
}

function VercelBrandIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L22 20H2L12 2z" />
    </svg>
  );
}

function ExpressBrandIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 16.5V7.5H10M3.5 12H8.8M3.5 16.5H10" />
      <path d="M13.5 7.5L20.5 16.5M20.5 7.5L13.5 16.5" />
    </svg>
  );
}

interface CuratedSkillItem {
  label: string;
  summary: string;
  matchNames: string[];
  icon: ComponentType<{ className?: string }>;
  colorClass: string;
  glowRgba: string;
}

const CURATED_SKILLS: CuratedSkillItem[] = [
  // Inner Ring (Core 4)
  {
    label: "React.js",
    summary: "Interactive component architectures, state management, and responsive client UI.",
    matchNames: ["react.js", "react"],
    icon: ReactIcon,
    colorClass: "text-cyan-400",
    glowRgba: "rgba(34, 211, 238, 0.45)",
  },
  {
    label: "Shopify Liquid",
    summary: "Custom storefront templates, dynamic sections, and Shopify theme logic.",
    matchNames: ["shopify liquid"],
    icon: ShopifyIcon,
    colorClass: "text-emerald-400",
    glowRgba: "rgba(52, 211, 153, 0.45)",
  },
  {
    label: "Node.js",
    summary: "Scalable server runtime for RESTful backends, auth flows, and integrations.",
    matchNames: ["node.js", "nodejs"],
    icon: NodeIcon,
    colorClass: "text-emerald-400",
    glowRgba: "rgba(52, 211, 153, 0.45)",
  },
  {
    label: "Next.js",
    summary: "App Router applications, server rendering, SEO optimization, and full-stack routes.",
    matchNames: ["next.js", "nextjs"],
    icon: NextJsIcon,
    colorClass: "text-white",
    glowRgba: "rgba(226, 232, 240, 0.36)",
  },
  // Middle Ring (7)
  {
    label: "TypeScript",
    summary: "End-to-end static typing across UI components, API contracts, and data models.",
    matchNames: ["typescript"],
    icon: TypeScriptIcon,
    colorClass: "text-blue-400",
    glowRgba: "rgba(49, 120, 198, 0.48)",
  },
  {
    label: "Custom Theme Development",
    summary: "Tailored Online Store 2.0 themes built for brand identity and usability.",
    matchNames: ["custom theme development"],
    icon: Layers,
    colorClass: "text-emerald-300",
    glowRgba: "rgba(52, 211, 153, 0.38)",
  },
  {
    label: "Express.js",
    summary: "Structured middleware, routing, authentication, and backend API services.",
    matchNames: ["express.js", "express"],
    icon: ExpressBrandIcon,
    colorClass: "text-slate-200",
    glowRgba: "rgba(226, 232, 240, 0.34)",
  },
  {
    label: "MongoDB",
    summary: "Flexible NoSQL document persistence and Atlas cloud database management.",
    matchNames: ["mongodb"],
    icon: MongoDbIcon,
    colorClass: "text-green-400",
    glowRgba: "rgba(74, 222, 128, 0.45)",
  },
  {
    label: "Tailwind CSS",
    summary: "Utility-first responsive design systems, dark UI polish, and clean styling.",
    matchNames: ["tailwind css", "tailwindcss"],
    icon: TailwindIcon,
    colorClass: "text-sky-400",
    glowRgba: "rgba(56, 189, 248, 0.45)",
  },
  {
    label: "AJAX Cart",
    summary: "Instant slide-out cart drawers, quantity updates, and smooth checkout flows.",
    matchNames: ["ajax cart", "ajax cart functionality"],
    icon: ShoppingCart,
    colorClass: "text-emerald-300",
    glowRgba: "rgba(110, 231, 183, 0.38)",
  },
  {
    label: "AI Integration",
    summary: "Practical LLM integrations and AI-assisted development and automation workflows.",
    matchNames: ["ai integration", "ai api integrations", "ai agent workflows"],
    icon: Sparkles,
    colorClass: "text-cyan-300",
    glowRgba: "rgba(96, 165, 250, 0.45)",
  },
  // Outer Ring (9)
  {
    label: "JavaScript",
    summary: "Modern ES6+ client interactivity, DOM orchestration, and async application logic.",
    matchNames: ["javascript", "javascript es6+"],
    icon: JavaScriptIcon,
    colorClass: "text-yellow-400",
    glowRgba: "rgba(247, 223, 30, 0.4)",
  },
  {
    label: "Custom Sections & Blocks",
    summary: "Modular, merchant-configurable schema sections for flexible Shopify merchandising.",
    matchNames: ["custom sections & blocks"],
    icon: Boxes,
    colorClass: "text-teal-400",
    glowRgba: "rgba(45, 212, 191, 0.38)",
  },
  {
    label: "REST API",
    summary: "Clean JSON endpoints, request validation, and third-party API integrations.",
    matchNames: ["rest api", "rest api development", "rest apis"],
    icon: Webhook,
    colorClass: "text-blue-400",
    glowRgba: "rgba(96, 165, 250, 0.4)",
  },
  {
    label: "Git & GitHub",
    summary: "Version control, feature branching, repository synchronization, and release workflows.",
    matchNames: ["git & github", "git"],
    icon: GitIcon,
    colorClass: "text-orange-400",
    glowRgba: "rgba(251, 146, 60, 0.45)",
  },
  {
    label: "Metafields & Metaobjects",
    summary: "Structured custom product and storefront data models inside Shopify admin.",
    matchNames: ["metafields & metaobjects"],
    icon: Sliders,
    colorClass: "text-emerald-400",
    glowRgba: "rgba(52, 211, 153, 0.38)",
  },
  {
    label: "Mongoose",
    summary: "Typed MongoDB schemas, validation rules, indexing, and clean query modeling.",
    matchNames: ["mongoose"],
    icon: MongoDbIcon,
    colorClass: "text-emerald-400",
    glowRgba: "rgba(52, 211, 153, 0.4)",
  },
  {
    label: "Shopify CLI",
    summary: "Local theme development, hot reload previews, and storefront deployment workflows.",
    matchNames: ["shopify cli"],
    icon: ShopifyIcon,
    colorClass: "text-green-400",
    glowRgba: "rgba(74, 222, 128, 0.42)",
  },
  {
    label: "Cloudinary",
    summary: "Optimized media storage, dynamic image delivery, and CDN asset management.",
    matchNames: ["cloudinary"],
    icon: ImageIcon,
    colorClass: "text-sky-400",
    glowRgba: "rgba(56, 189, 248, 0.42)",
  },
  {
    label: "Vercel",
    summary: "Production deployments, edge caching, environment configuration, and CI previews.",
    matchNames: ["vercel"],
    icon: VercelBrandIcon,
    colorClass: "text-white",
    glowRgba: "rgba(226, 232, 240, 0.36)",
  },
];

const AMBIENT_PARTICLES = [
  { left: "8%", top: "20%", size: 4, duration: 5.2, delay: 0, color: "bg-cyan-400/55" },
  { left: "18%", top: "78%", size: 3, duration: 6.0, delay: 0.4, color: "bg-blue-400/50" },
  { left: "46%", top: "14%", size: 3, duration: 4.8, delay: 0.7, color: "bg-cyan-300/45" },
  { left: "66%", top: "16%", size: 3, duration: 6.2, delay: 0.9, color: "bg-cyan-400/50" },
  { left: "78%", top: "82%", size: 4, duration: 5.0, delay: 0.5, color: "bg-blue-400/45" },
  { left: "90%", top: "28%", size: 3, duration: 5.6, delay: 0.8, color: "bg-cyan-300/50" },
  { left: "93%", top: "72%", size: 4, duration: 4.9, delay: 0.2, color: "bg-sky-400/50" },
];

interface OrbitRingConfig {
  id: string;
  sizeClass: string;
  direction: "cw" | "ccw";
  durationSeconds: number;
  borderClass: string;
  tracerColorClass: string;
  angleOffsetDeg: number;
  items: CuratedSkillItem[];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [isMobileOrbit, setIsMobileOrbit] = useState(false);
  const [activeSkillLabel, setActiveSkillLabel] = useState<string | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobileOrbit(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Respect DB toggle state when an exact matching skill is explicitly disabled
  const dbStatusByName = new Map(
    skills.map((s) => [s.name.trim().toLowerCase(), s.isEnabled])
  );

  const visibleSkills = CURATED_SKILLS.filter((item) => {
    const matchedEntries = item.matchNames
      .map((name) => dbStatusByName.get(name))
      .filter((status): status is boolean => status !== undefined);
    if (matchedEntries.length === 0) return true;
    return matchedEntries.some(Boolean);
  });

  const activeSkill = activeSkillLabel
    ? visibleSkills.find((s) => s.label === activeSkillLabel) || null
    : null;
  const ActiveSkillIcon = activeSkill?.icon;

  // Desktop/Tablet: 3 concentric rings (4 / 7 / 9); Mobile (<640px): 2 compact concentric rings (8 / 12)
  const rings: OrbitRingConfig[] = isMobileOrbit
    ? [
        {
          id: "mobile-inner",
          sizeClass: "w-[180px] h-[180px]",
          direction: "cw",
          durationSeconds: 30,
          borderClass: "border-cyan-400/25",
          tracerColorClass: "bg-cyan-400 shadow-[0_0_10px_#22d3ee]",
          angleOffsetDeg: -90,
          items: visibleSkills.slice(0, 8),
        },
        {
          id: "mobile-outer",
          sizeClass: "w-[296px] h-[296px]",
          direction: "ccw",
          durationSeconds: 44,
          borderClass: "border-blue-400/22",
          tracerColorClass: "bg-blue-400 shadow-[0_0_10px_#60a5fa]",
          angleOffsetDeg: -75,
          items: visibleSkills.slice(8),
        },
      ]
    : [
        {
          id: "orbit-inner",
          sizeClass: "w-[244px] h-[244px] xl:w-[272px] xl:h-[272px]",
          direction: "cw",
          durationSeconds: 26,
          borderClass: "border-cyan-400/28",
          tracerColorClass: "bg-cyan-400 shadow-[0_0_12px_#22d3ee]",
          angleOffsetDeg: -45,
          items: visibleSkills.slice(0, 4),
        },
        {
          id: "orbit-middle",
          sizeClass: "w-[392px] h-[392px] xl:w-[444px] xl:h-[444px]",
          direction: "ccw",
          durationSeconds: 38,
          borderClass: "border-blue-400/22",
          tracerColorClass: "bg-blue-400 shadow-[0_0_12px_#60a5fa]",
          angleOffsetDeg: -90,
          items: visibleSkills.slice(4, 11),
        },
        {
          id: "orbit-outer",
          sizeClass: "w-[540px] h-[540px] xl:w-[608px] xl:h-[608px]",
          direction: "cw",
          durationSeconds: 50,
          borderClass: "border-cyan-500/20",
          tracerColorClass: "bg-sky-300 shadow-[0_0_12px_#7dd3fc]",
          angleOffsetDeg: -70,
          items: visibleSkills.slice(11),
        },
      ];

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 bg-dot-pattern overflow-hidden"
    >
      {/* Background atmospheric glow */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.45, 0.78, 0.45],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute top-1/2 left-1/2 lg:left-[62%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[680px] sm:h-[680px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.14)_0%,rgba(59,130,246,0.07)_42%,transparent_72%)] blur-2xl pointer-events-none"
      />

      {/* Floating ambient micro-particles */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {AMBIENT_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [0, -16, 0],
                opacity: [0.2, 0.72, 0.2],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute rounded-full ${p.color} blur-[0.5px]`}
            />
          ))}
        </div>
      )}

      {/* Full max-w-7xl container matching Hero, About, and Projects */}
      <div className="max-w-7xl w-full mx-auto space-y-10 sm:space-y-12 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center space-y-2.5"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technology Ecosystem</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Core Stack &amp; <span className="text-gradient-cyan">Orbital Ecosystem</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            An interactive, unified technology universe powering custom Shopify storefronts and scalable full-stack MERN applications.
          </p>
        </motion.div>

        {/* Full-Width 12-Column Balanced Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Ecosystem Telemetry & Live Node Spotlight */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative rounded-2xl bg-[#091122]/85 border border-cyan-500/25 p-6 sm:p-7 shadow-[0_0_50px_rgba(6,182,212,0.09)] overflow-hidden space-y-6">
              {/* Soft corner glow accent */}
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"
              />

              {/* Live Ecosystem Status Bar */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      activeSkill
                        ? "bg-amber-400 shadow-[0_0_10px_#fbbf24]"
                        : "bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-pulse"
                    }`}
                  />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                    {activeSkill ? "Orbit Paused • Inspecting" : "Live Orbital Ecosystem"}
                  </span>
                </div>
                <Orbit className="w-4 h-4 text-cyan-400/70" />
              </div>

              {/* Active / Default Spotlight */}
              <div className="min-h-[132px] flex flex-col justify-center">
                {activeSkill && ActiveSkillIcon ? (
                  <motion.div
                    key={activeSkill.label}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-[#0e1930] border border-cyan-400/40 shadow-[0_0_24px_rgba(34,211,238,0.28)] shrink-0">
                        <ActiveSkillIcon className={`w-6 h-6 ${activeSkill.colorClass}`} />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                          {activeSkill.label}
                        </h3>
                        <span className="text-xs font-mono text-cyan-300/80">
                          Core Production Stack
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeSkill.summary}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default-overview"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="space-y-3"
                  >
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Shopify &amp; <span className="text-gradient-cyan">MERN Stack</span>
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                      Every orbiting technology works together across custom Shopify Online Store 2.0 storefronts, Next.js interfaces, Express APIs, MongoDB persistence, and AI-assisted workflows.
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Concise Ecosystem Summary Specs (no divided categories) */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-center">
                <div className="rounded-xl bg-[#0d162a]/80 border border-slate-800/80 py-2.5 px-2">
                  <div className="text-base sm:text-lg font-extrabold text-white">
                    {visibleSkills.length}
                  </div>
                  <div className="text-[11px] text-slate-400">Core Skills</div>
                </div>
                <div className="rounded-xl bg-[#0d162a]/80 border border-slate-800/80 py-2.5 px-2">
                  <div className="text-base sm:text-lg font-extrabold text-cyan-300">
                    360°
                  </div>
                  <div className="text-[11px] text-slate-400">Live Orbit</div>
                </div>
                <div className="rounded-xl bg-[#0d162a]/80 border border-slate-800/80 py-2.5 px-2">
                  <div className="text-base sm:text-lg font-extrabold text-emerald-400">
                    1+ Yr
                  </div>
                  <div className="text-[11px] text-slate-400">Experience</div>
                </div>
              </div>

              <p className="text-xs text-slate-400 text-center">
                Hover or tap any orbiting technology icon to pause its ring and inspect details.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Unified 360° Concentric Orbit Stage */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative flex items-center justify-center w-[336px] h-[350px] sm:w-[580px] sm:h-[580px] xl:w-[650px] xl:h-[650px]">
              {/* Subtle sci-fi constellation crosshair axes */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-500/15 to-transparent pointer-events-none"
              />

              {/* Central Focal Planet Core */}
              <div className="relative z-20 flex flex-col items-center justify-center text-center w-[98px] h-[98px] sm:w-[138px] sm:h-[138px] xl:w-[154px] xl:h-[154px] rounded-full bg-gradient-to-br from-[#0e1b33] via-[#081020] to-[#050914] border border-cyan-400/45 shadow-[0_0_55px_rgba(6,182,212,0.34),inset_0_0_24px_rgba(34,211,238,0.16)] px-2.5">
                {!prefersReducedMotion && (
                  <span
                    aria-hidden="true"
                    style={{ "--orbit-duration": "18s" } as CSSProperties}
                    className="absolute -inset-2 rounded-full border border-dashed border-cyan-400/25 orbit-ring-cw pointer-events-none"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22)_0%,transparent_70%)] blur-md pointer-events-none"
                />
                <span className="relative text-[11px] sm:text-sm xl:text-[15px] font-extrabold text-white leading-tight tracking-tight">
                  Shopify &amp;{" "}
                  <span className="text-gradient-cyan block sm:inline">MERN Stack</span>
                </span>
                <span className="relative mt-1 text-[9px] sm:text-[11px] font-medium text-cyan-200/85 tracking-wide">
                  Full-Stack Developer
                </span>
              </div>

              {/* Concentric Orbital Rings */}
              {rings.map((ring) => {
                if (ring.items.length === 0) return null;
                const ringSpinClass = prefersReducedMotion
                  ? ""
                  : ring.direction === "cw"
                    ? "orbit-ring-cw"
                    : "orbit-ring-ccw";

                const ringStyle = {
                  "--orbit-duration": `${ring.durationSeconds}s`,
                } as CSSProperties;

                return (
                  <div
                    key={ring.id}
                    style={ringStyle}
                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed sm:border-solid ${ring.borderClass} ${ring.sizeClass} ${ringSpinClass} pointer-events-none`}
                  >
                    {/* Glowing orbital tracer satellites on ring circumference */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${ring.tracerColorClass} pointer-events-none`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full opacity-70 ${ring.tracerColorClass} pointer-events-none`}
                    />

                    {ring.items.map((item, idx) => {
                      const Icon = item.icon;
                      const angleDeg = ring.angleOffsetDeg + (360 * idx) / ring.items.length;
                      const rad = (angleDeg * Math.PI) / 180;
                      const xPct = (50 + 50 * Math.cos(rad)).toFixed(3);
                      const yPct = (50 + 50 * Math.sin(rad)).toFixed(3);
                      const isHovered = activeSkillLabel === item.label;

                      return (
                        <div
                          key={item.label}
                          style={{ left: `${xPct}%`, top: `${yPct}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 hover:z-40 pointer-events-none"
                        >
                          {/* Counter-rotating wrapper keeps icon and label upright at 0deg */}
                          <div className={prefersReducedMotion ? "" : "orbit-upright"}>
                            <button
                              type="button"
                              data-skill-node={item.label}
                              onMouseEnter={() => setActiveSkillLabel(item.label)}
                              onMouseLeave={() =>
                                setActiveSkillLabel((curr) => (curr === item.label ? null : curr))
                              }
                              onFocus={() => setActiveSkillLabel(item.label)}
                              onBlur={() =>
                                setActiveSkillLabel((curr) => (curr === item.label ? null : curr))
                              }
                              onClick={() =>
                                setActiveSkillLabel((curr) => (curr === item.label ? null : item.label))
                              }
                              aria-label={`${item.label}: ${item.summary}`}
                              className="group relative flex flex-col items-center justify-center text-center pointer-events-auto cursor-pointer select-none focus:outline-none"
                            >
                              <div
                                className={`relative flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-full bg-[#0a1428]/95 backdrop-blur-sm border transition-all duration-300 ${
                                  isHovered
                                    ? "border-cyan-300/85 shadow-[0_0_28px_rgba(34,211,238,0.7)] scale-125 -translate-y-1"
                                    : "border-cyan-400/25 group-hover:border-cyan-300/85 shadow-[0_0_18px_rgba(6,182,212,0.18)] group-hover:shadow-[0_0_28px_rgba(34,211,238,0.7)] group-hover:scale-125 group-hover:-translate-y-1"
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`absolute -inset-1.5 rounded-full blur-md transition-opacity duration-300 pointer-events-none ${
                                    isHovered
                                      ? "opacity-100"
                                      : "opacity-45 group-hover:opacity-100"
                                  }`}
                                  style={{
                                    background: `radial-gradient(circle, ${item.glowRgba} 0%, transparent 72%)`,
                                  }}
                                />
                                <Icon
                                  className={`relative z-10 w-4 h-4 sm:w-5.5 sm:h-5.5 xl:w-6 xl:h-6 ${item.colorClass} transition-transform duration-300`}
                                />
                              </div>

                              <span
                                data-skill-label={item.label}
                                className={`mt-1 sm:mt-1.5 text-[9px] sm:text-[11px] font-medium transition-colors duration-200 leading-tight max-w-[68px] sm:max-w-[96px] drop-shadow-[0_1px_5px_rgba(6,9,19,0.98)] ${
                                  isHovered
                                    ? "text-cyan-200"
                                    : "text-slate-200 group-hover:text-cyan-200"
                                }`}
                              >
                                {item.label}
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
