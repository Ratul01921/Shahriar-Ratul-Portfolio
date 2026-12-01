"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, UserCheck } from "lucide-react";
import { ITestimonial } from "@/types";

interface TestimonialsSectionProps {
  testimonials: ITestimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const published = testimonials.filter((t) => t.isPublished);

  // If there are no published testimonials, return null (never show fake reviews)
  if (published.length === 0) return null;

  return (
    <section id="testimonials" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Colleague &amp; Client Feedback</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Client &amp; Partner <span className="text-gradient-cyan">Endorsements</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Direct feedback from agency colleagues and store owners on project execution and technical delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {published.map((t, idx) => (
            <motion.div
              key={t._id || idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glow-card rounded-2xl sm:rounded-3xl p-8 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 text-amber-400">
                  {Array.from({ length: t.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-base text-slate-200 italic leading-relaxed font-normal">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-5 border-t border-slate-800/80 flex items-center gap-3.5">
                {t.clientPhoto ? (
                  <Image
                    src={t.clientPhoto}
                    alt={`${t.clientName}${t.company ? `, ${t.company}` : ""}`}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-full object-cover border-2 border-cyan-500/40 shadow-md"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-cyan-500/10 border-2 border-cyan-500/40 text-cyan-400 flex items-center justify-center font-bold text-sm shadow-md">
                    {t.clientName.charAt(0)}
                  </div>
                )}

                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">{t.clientName}</h4>
                  <p className="text-xs text-slate-400 font-medium">
                    {t.designation} {t.company && `&bull; ${t.company}`}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
