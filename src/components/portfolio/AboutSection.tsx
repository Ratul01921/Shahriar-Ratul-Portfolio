"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShoppingBag,
  Code2,
  Bot,
  MapPin,
  Award,
  Quote,
  CheckCircle2,
} from "lucide-react";
import { IWebsiteSettings } from "@/types";

interface AboutSectionProps {
  settings?: Partial<IWebsiteSettings>;
}

export default function AboutSection({ settings }: AboutSectionProps) {
  const profileImage = settings?.profileImage;
  const location = settings?.location || "Dhaka, Bangladesh";
  const bioParagraphs = settings?.fullBio
    ? settings.fullBio
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  const stats = [
    {
      label: "Professional Experience",
      value: "2+ Years",
      icon: Award,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
    },
    {
      label: "Websites Built",
      value: "250+",
      icon: Code2,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      label: "Live Store Sales",
      value: "1,000+",
      icon: ShoppingBag,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      label: "Continuous Exploration",
      value: "AI & Agents",
      icon: Bot,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
  ];

  const highlights = [
    "Shopify Liquid & Online Store 2.0",
    "Full-Stack MERN & Next.js Systems",
    "Conversion & Checkout Optimization",
    "AI Agent Workflows & Automation",
  ];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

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
            <Sparkles className="w-3.5 h-3.5" />
            <span>Professional Narrative</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Developer, Designer, <span className="text-gradient-cyan">Creator, Innovator</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Crafting high-converting Shopify storefronts and scalable full-stack MERN applications with modern engineering practices.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              {/* Outer Glowing Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-3xl blur-xl opacity-35 group-hover:opacity-70 transition duration-500" />

              <div className="relative rounded-2xl overflow-hidden bg-[#0c1322] border border-cyan-500/35 p-2.5 shadow-2xl">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center">
                  {profileImage ? (
                    <Image
                      src={profileImage}
                      alt="MD. Shahriar Ratul — Shopify & MERN Stack Developer"
                      fill
                      sizes="(max-width: 1024px) 100vw, 448px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0a1224] to-[#0f172a] p-8 text-center">
                      <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white text-3xl font-extrabold shadow-xl shadow-cyan-500/30 mb-4 border-2 border-cyan-400/40">
                        SR
                      </div>
                      <h3 className="text-xl font-bold text-white">MD. Shahriar Ratul</h3>
                      <p className="text-sm text-cyan-400 font-medium mt-1">Shopify &amp; MERN Stack Developer</p>
                      <div className="flex items-center gap-1.5 text-xs text-slate-300 mt-3 font-medium">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        <span>{location}</span>
                      </div>
                    </div>
                  )}

                  {/* Corner Accent Badge */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-xl bg-[#090d19]/92 border border-slate-700/80 backdrop-blur-md flex items-center justify-between text-xs shadow-lg">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-slate-100 font-semibold">Front End Developer</span>
                    </div>
                    <span className="text-cyan-400 font-mono text-xs font-medium">Softvence Agency</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Concise Narrative (Database-Driven via WebsiteSettings.fullBio) */}
            <div className="space-y-3.5 text-slate-200 text-base sm:text-lg leading-relaxed">
              {bioParagraphs.length > 0 ? (
                bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))
              ) : (
                <>
                  <p>
                    I am <strong className="text-white font-semibold">MD. Shahriar Ratul</strong>, a <span className="text-cyan-300 font-medium">Shopify &amp; MERN Stack Developer</span> with over <strong className="text-white font-semibold">2+ years of professional experience</strong> and <span className="text-cyan-300 font-semibold">250+ websites built</span>. I specialize in developing high-converting eCommerce storefronts and building scalable, end-to-end web applications.
                  </p>
                  <p>
                    Through my work at <strong className="text-white font-medium">Softvence Agency (Betopia Group)</strong> and client projects, I engineer bespoke Shopify themes (stores generating <span className="text-emerald-300 font-semibold">1,000+ sales</span>), alongside full-stack systems using <strong className="text-white font-medium">React.js, Next.js, Node.js, Express, and MongoDB</strong>. I focus on clean code, practical problem-solving, and integrating modern AI workflows to deliver fast, reliable digital products.
                  </p>
                </>
              )}
            </div>

            {/* Core Capability Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Concise Quote Box */}
            <div className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0a1224] to-[#0d162a] border-l-4 border-cyan-400 border-y border-r border-slate-800 shadow-xl space-y-2">
              <Quote className="w-5 h-5 text-cyan-400/40 absolute top-4 right-4" />
              <p className="text-base text-slate-200 italic leading-relaxed pr-6">
                &ldquo;I build modern web applications and high-converting storefronts with an engineering mindset, clean architecture, and practical problem-solving.&rdquo;
              </p>
              <p className="text-xs sm:text-sm text-cyan-400 font-semibold tracking-wide uppercase pt-0.5">
                MD. Shahriar Ratul &bull; Shopify &amp; MERN Stack Developer
              </p>
            </div>

            {/* 4 Key Metric Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-1">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className={`p-4 rounded-xl bg-[#090e1c] border ${stat.border} hover:border-cyan-400/60 transition-all text-center space-y-1.5 shadow-md group`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center mx-auto group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">{stat.value}</p>
                    <p className="text-xs text-slate-400 font-medium leading-tight">{stat.label}</p>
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
