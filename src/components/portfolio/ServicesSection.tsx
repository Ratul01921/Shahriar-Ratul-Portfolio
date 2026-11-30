"use client";

import { motion } from "framer-motion";
import {
  Layers,
  ShoppingBag,
  Sliders,
  Database,
  Zap,
  Smartphone,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Bot,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { ShopifyIcon } from "@/components/shared/Icons";
import { IService } from "@/types";

interface ServicesSectionProps {
  services: IService[];
}

const ICON_MAP: Record<string, any> = {
  ShoppingBag: ShoppingBag,
  Sliders: Sliders,
  Database: Database,
  Layers: Layers,
  Zap: Zap,
  Smartphone: Smartphone,
  Bot: Bot,
};

export default function ServicesSection({ services }: ServicesSectionProps) {
  const publishedServices = services
    .filter((s) => s.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <Layers className="w-3.5 h-3.5" />
            <span>Core Deliverables</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Commercial Services &amp; <span className="text-gradient-cyan">Capabilities</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            High-converting Shopify storefronts, full-stack MERN platforms, and intelligent automation systems tailored for real commercial business value.
          </p>
        </motion.div>

        {/* Value Proposition Metric Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-[#090e1c] border border-cyan-500/20 text-center space-y-1 shadow-md">
            <p className="text-xl sm:text-2xl font-bold text-cyan-400">100% Custom Code</p>
            <p className="text-xs text-slate-400 font-medium">No fragile page-builder bloat</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#090e1c] border border-blue-500/20 text-center space-y-1 shadow-md">
            <p className="text-xl sm:text-2xl font-bold text-blue-400">Conversion-Centric</p>
            <p className="text-xs text-slate-400 font-medium">Engineered for sales velocity</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#090e1c] border border-emerald-500/20 text-center space-y-1 shadow-md">
            <p className="text-xl sm:text-2xl font-bold text-emerald-400">Future-Ready</p>
            <p className="text-xs text-slate-400 font-medium">Integrated with modern AI tooling</p>
          </div>
        </div>

        {/* Services Grid (3-columns on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {publishedServices.map((service, idx) => {
            const Icon = ICON_MAP[service.icon || ""] || Layers;

            return (
              <motion.div
                key={service._id || idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="glow-card rounded-2xl sm:rounded-3xl p-7 sm:p-8 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-5">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500/15 via-blue-600/15 to-transparent border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/60 transition-transform shadow-lg shadow-cyan-500/10">
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title & Desc */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>

                  {/* Features List */}
                  {service.features && service.features.length > 0 && (
                    <ul className="space-y-2.5 pt-4 border-t border-slate-800/80">
                      {service.features.map((feature, i) => (
                        <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-center gap-2.5">
                          <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">
                    Deliverable #{service.displayOrder || idx + 1}
                  </span>

                  <button
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition cursor-pointer group/link"
                  >
                    <span>Discuss Project</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
