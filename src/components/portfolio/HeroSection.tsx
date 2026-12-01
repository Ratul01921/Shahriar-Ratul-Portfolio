"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  FileDown,
  Terminal,
  MapPin,
  CheckCircle2,
  Code2,
  Copy,
  Check,
  Play,
  Briefcase,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, ShopifyIcon, ReactIcon } from "@/components/shared/Icons";
import { IWebsiteSettings } from "@/types";

interface HeroSectionProps {
  settings?: Partial<IWebsiteSettings>;
}

const ROLES = [
  "Shopify Storefront Developer",
  "MERN Stack Developer",
  "Frontend & UI Engineer",
  "AI-Adaptive Developer",
];

// Reusable Smooth Typewriter Component
function TypewriterRole() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = ROLES[currentRoleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && currentText === fullText) {
      // Pause at full word for 2.2 seconds
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && currentText === "") {
      // Switch to next role
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 250);
    } else {
      // Smooth typing and deleting cadence
      const speed = isDeleting ? 38 : 72;
      timeout = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <span className="inline-flex items-center min-h-[1.5em]">
      <span className="text-cyan-300 font-bold font-mono tracking-tight text-base sm:text-xl lg:text-2xl">
        {currentText}
      </span>
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[1.2em] ml-1.5 bg-cyan-400 rounded-full animate-pulse align-middle"
      />
    </span>
  );
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const headline = settings?.headline || "Building for the web. Evolving with AI.";
  const subheadline =
    settings?.subheadline ||
    "I build high-performing, conversion-focused Shopify storefronts and modern full-stack web applications, while continuously exploring AI-powered workflows and intelligent automation.";
  const location = settings?.location || "Dhaka, Bangladesh";
  const isAvailable = settings?.isAvailableForHire !== false;
  const availabilityText =
    settings?.availabilityStatusText || "Available for new projects & opportunities";
  const githubUrl = settings?.githubUrl || "https://github.com/Ratul01921";
  const linkedinUrl = settings?.linkedinUrl || "https://bd.linkedin.com/in/shahriarratul";
  const resumeUrl = settings?.resumeUrl?.trim() || "/MD_Shahriar_Ratul_CV.pdf";

  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [codeOutput, setCodeOutput] = useState<string | null>(null);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyCode = () => {
    const code = `const developer = {
  name: "MD. Shahriar Ratul",
  role: "Shopify & MERN Stack Developer",
  location: "Dhaka, Bangladesh",
  skills: ["Shopify Liquid", "React.js", "Next.js", "Node.js", "MongoDB", "AI Workflows"],
  hireable: () => true
};`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setCodeOutput("✓ Developer status: Ready for high-impact production roles!");
      setTimeout(() => setCodeOutput(null), 3500);
    }, 600);
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center pt-32 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 bg-grid-pattern overflow-hidden"
    >
      {/* Background Ambient Lighting Orbs */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -25, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="glow-aura w-[550px] h-[550px] bg-cyan-500/20 -top-32 -left-32"
      />
      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 20, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="glow-aura w-[600px] h-[600px] bg-blue-600/20 top-1/4 -right-40"
      />
      <div className="glow-aura w-[450px] h-[450px] bg-indigo-600/15 -bottom-24 left-1/4" />

      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Personal Brand Identity */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-7 text-center lg:text-left"
        >
          {/* Welcome Badge & Availability Indicator */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-semibold shadow-[0_0_15px_rgba(6,182,212,0.18)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Welcome to my universe</span>
            </div>

            {isAvailable && (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>{availabilityText}</span>
              </div>
            )}
          </div>

          {/* Main Headline & Typewriter Role */}
          <div className="space-y-3.5">
            <h1 className="fluid-hero font-extrabold text-white tracking-tight leading-[1.08]">
              Hello, I&apos;m <br />
              <span className="text-gradient-cyan">MD. Shahriar Ratul</span>
            </h1>

            {/* Typewriter Animation Display */}
            <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-1">
              <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 shrink-0">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <TypewriterRole />
            </div>

            {/* Core Capability Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
              <span className="px-3.5 py-1.5 rounded-xl bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm">
                <ShopifyIcon className="w-4 h-4 text-emerald-400" />
                Shopify Developer
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-blue-950/80 text-blue-300 border border-blue-800/60 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm">
                <ReactIcon className="w-4 h-4 text-cyan-400" />
                MERN Stack Developer
              </span>
              <span className="px-3.5 py-1.5 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-800/60 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                AI-Adaptive Developer
              </span>
            </div>
          </div>

          {/* Supporting Pitch */}
          <div className="space-y-2">
            <p className="text-sm sm:text-base font-semibold text-cyan-300/90 tracking-wide">
              {headline}
            </p>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {subheadline}
            </p>
          </div>

          {/* Location & Quick Meta */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-300 pt-0.5">
            <span className="flex items-center gap-1.5 font-semibold text-slate-200">
              <MapPin className="w-4 h-4 text-cyan-400" />
              {location}
            </span>
            <span className="text-slate-600 hidden sm:inline">&bull;</span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Code2 className="w-4 h-4 text-blue-400" />
              Liquid Themes &bull; MERN Applications &bull; Intelligent Automation
            </span>
          </div>

          {/* TWO PRIMARY CTA BUTTONS & SOCIAL ICONS */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
            {/* CTA 1: Download CV (Verified Real PDF Download) */}
            <a
              href={resumeUrl}
              target={resumeUrl.startsWith("http") ? "_blank" : undefined}
              rel={resumeUrl.startsWith("http") ? "noreferrer" : undefined}
              download={!resumeUrl.startsWith("http") ? "MD_Shahriar_Ratul_CV.pdf" : undefined}
              className="px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/45 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer min-h-[48px] group"
              title="Download MD. Shahriar Ratul's Official CV (PDF)"
            >
              <FileDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              <span>Download CV</span>
            </a>

            {/* CTA 2: View Projects (Smooth Scroll to #projects) */}
            <button
              onClick={() => scrollTo("projects")}
              className="px-7 py-3.5 sm:py-4 rounded-full bg-[#091124] hover:bg-slate-800/90 border border-cyan-500/40 hover:border-cyan-400 text-slate-100 hover:text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer min-h-[48px] group"
              title="Explore Selected Case Studies"
            >
              <span>View Projects</span>
              <ArrowRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Social Icons with Increased Size & Hover Touch Targets */}
            <div className="flex items-center gap-3 pl-1 sm:pl-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-3.5 sm:p-4 rounded-2xl bg-[#091124] border border-slate-700/80 text-slate-200 hover:text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all hover:scale-110 active:scale-95 shadow-md"
                title="GitHub @Ratul01921"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3.5 sm:p-4 rounded-2xl bg-[#091124] border border-slate-700/80 text-slate-200 hover:text-blue-400 hover:border-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all hover:scale-110 active:scale-95 shadow-md"
                title="LinkedIn @shahriarratul"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: CoderVai-Inspired Interactive Code Editor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex justify-center w-full"
        >
          <div className="relative w-full max-w-lg rounded-2xl sm:rounded-3xl bg-[#080d1a] border border-cyan-500/35 shadow-[0_0_60px_rgba(6,182,212,0.18)] overflow-hidden transition-all hover:border-cyan-400/50">
            {/* Editor Top Bar */}
            <div className="px-4 py-3 bg-[#060a14] border-b border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/90" />
                <span className="w-3 h-3 rounded-full bg-amber-500/90" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/90" />
                <span className="text-xs text-slate-300 font-mono pl-2 font-medium">
                  ratul.profile.ts
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={runCode}
                  disabled={isRunning}
                  aria-label="Run Profile Script"
                  className="px-2.5 py-1 rounded-lg bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-700/60 text-cyan-300 text-xs font-mono flex items-center gap-1.5 transition cursor-pointer"
                  title="Execute Profile Verification"
                >
                  <Play className={`w-3.5 h-3.5 ${isRunning ? "animate-spin text-cyan-400" : ""}`} />
                  <span className="hidden sm:inline font-semibold">Run</span>
                </button>

                <button
                  onClick={copyCode}
                  aria-label="Copy Code Snippet"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
                  title="Copy Profile"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Syntax-Highlighted Code View */}
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm text-slate-200 leading-relaxed overflow-x-auto space-y-1 bg-[#080d1a]">
              <div>
                <span className="text-purple-400 font-semibold">const</span>{" "}
                <span className="text-cyan-300 font-semibold">developer</span>{" "}
                <span className="text-slate-400">=</span> &#123;
              </div>
              <div className="pl-4">
                <span className="text-slate-400">name:</span>{" "}
                <span className="text-emerald-300">&quot;MD. Shahriar Ratul&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">role:</span>{" "}
                <span className="text-emerald-300">&quot;Shopify &amp; MERN Stack Developer&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">location:</span>{" "}
                <span className="text-emerald-300">&quot;Dhaka, Bangladesh&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">skills:</span> [
              </div>
              <div className="pl-8 text-cyan-300">
                &quot;Shopify Liquid&quot;, &quot;Online Store 2.0&quot;, &quot;React.js&quot;,
              </div>
              <div className="pl-8 text-cyan-300">
                &quot;Next.js&quot;, &quot;Node.js&quot;, &quot;MongoDB&quot;, &quot;AI Workflows&quot;
              </div>
              <div className="pl-4">],</div>
              <div className="pl-4">
                <span className="text-slate-400">agencyExperience:</span>{" "}
                <span className="text-cyan-300">&quot;Softvence Agency (Betopia Group)&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">evolvingWithAI:</span>{" "}
                <span className="text-amber-400 font-semibold">true</span>,
              </div>
              <div className="pl-4">
                <span className="text-purple-400 font-semibold">hireable:</span>{" "}
                <span className="text-blue-400">function</span>() &#123;
              </div>
              <div className="pl-8 text-slate-300">
                <span className="text-purple-400">return</span> (
              </div>
              <div className="pl-12 text-slate-200">
                <span className="text-cyan-400">this</span>.evolvingWithAI &amp;&amp;
              </div>
              <div className="pl-12 text-slate-200">
                <span className="text-cyan-400">this</span>.skills.length &gt; 0
              </div>
              <div className="pl-8">);</div>
              <div className="pl-4">&#125;,</div>
              <div>&#125;;</div>
            </div>

            {/* Run Output Display */}
            {codeOutput && (
              <div className="px-4 py-2.5 bg-emerald-950/70 border-t border-emerald-800/60 text-emerald-300 font-mono text-xs animate-in fade-in slide-in-from-bottom-2 duration-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{codeOutput}</span>
              </div>
            )}

            {/* Bottom Status Ribbon */}
            <div className="px-4 py-2.5 bg-[#060a14] border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> TypeScript &bull; UTF-8
              </span>
              <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Production Ready
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
