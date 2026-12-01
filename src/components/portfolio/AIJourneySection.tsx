"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { IAIJourney } from "@/types";

interface AIJourneySectionProps {
  items: IAIJourney[];
}

export default function AIJourneySection({ items }: AIJourneySectionProps) {
  const publishedItems = items
    .filter((i) => i.isPublished)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  if (publishedItems.length === 0) return null;

  return (
    <section id="ai-journey" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 bg-grid-pattern overflow-hidden">
      <div className="max-w-7xl w-full mx-auto space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <Bot className="w-3.5 h-3.5" />
            <span>Modern Development Frontier</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Evolving With <span className="text-gradient-purple">AI &amp; Modern Workflows</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Actively adapting to modern software workflows through AI agents, intelligent automations, and practical API integrations.
          </p>
        </motion.div>

        {/* Narrative Perspective Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto p-7 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-900 border border-purple-500/30 text-center space-y-3 shadow-2xl"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-purple-300 font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Engineering Perspective on AI</span>
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
            I approach AI not as marketing hype, but as a practical engineering accelerator. By integrating language models, agent-based prompt orchestration, and intelligent automations into everyday development, I build faster, write cleaner code, and deliver more resilient user experiences.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {publishedItems.map((item, idx) => (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glow-card rounded-2xl sm:rounded-3xl p-7 border border-purple-500/25 hover:border-purple-400/50 transition-all duration-300 flex flex-col justify-between group shadow-xl"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/90 text-purple-200 border border-purple-800/70 font-mono">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {item.imageUrl && (
                  <div className="relative h-40 rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                    <Image
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.category}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-purple-300 transition-colors tracking-tight">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  {item.description}
                </p>

                {/* Technologies */}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/70">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-200 text-xs font-mono border border-slate-700/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action / Source */}
              <div className="pt-5 border-t border-slate-800/70 mt-6 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">
                  Milestone #{item.displayOrder || idx + 1}
                </span>

                {item.externalLink && (
                  <a
                    href={item.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-purple-400 hover:text-purple-300 transition"
                  >
                    <span>View Prototype</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
