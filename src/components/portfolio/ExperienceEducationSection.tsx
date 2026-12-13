"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  Building,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { IExperience, IEducation } from "@/types";

interface ExperienceEducationProps {
  experiences: IExperience[];
  educations: IEducation[];
}

export default function ExperienceEducationSection({
  experiences,
  educations,
}: ExperienceEducationProps) {
  const sortedExperiences = [...experiences].sort((a, b) => a.displayOrder - b.displayOrder);
  const sortedEducations = [...educations].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section id="experience" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto space-y-16">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Trajectory &amp; Milestones</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Experience &amp; <span className="text-gradient-cyan">Academic Background</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Practical agency engineering experience delivering production Shopify storefronts alongside formal computer science foundation.
          </p>
        </motion.div>

        {/* Two-Column Grid: Left Experience, Right Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          {/* Work Experience Column */}
          <div className="space-y-7">
            <div className="flex items-center gap-3.5 pb-3 border-b border-slate-800/80">
              <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 shadow-md">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Professional Experience</h3>
                <p className="text-xs sm:text-sm text-slate-400 font-medium">Agency &amp; Frontend Engineering</p>
              </div>
            </div>

            <div className="space-y-8 relative pl-7 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-cyan-500 before:to-transparent">
              {sortedExperiences.map((exp, idx) => (
                <motion.div
                  key={exp._id || idx}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative space-y-4"
                >
                  {/* Timeline Dot */}
                  <span className="absolute -left-[32px] top-2 w-3.5 h-3.5 rounded-full bg-cyan-400 ring-4 ring-[#060913] shadow-[0_0_12px_#06b6d4]" />

                  <div className="glow-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-800/80 space-y-4 shadow-xl">
                    <div className="flex flex-wrap items-start justify-between gap-2.5">
                      <div>
                        <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">{exp.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Building className="w-4 h-4 text-cyan-400" />
                          <span className="text-sm font-semibold text-cyan-300">{exp.company}</span>
                        </div>
                      </div>

                      {exp.isCurrentRole && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          Current Role
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span>{exp.startDate} &mdash; {exp.isCurrentRole ? "Present" : exp.endDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Bullet Responsibilities */}
                    {exp.responsibilities && exp.responsibilities.length > 0 && (
                      <ul className="space-y-2 pt-3 border-t border-slate-800/70">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="text-sm sm:text-base text-slate-200 flex items-start gap-2.5 leading-relaxed font-normal">
                            <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2 shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Badges */}
                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-200 text-xs font-mono border border-slate-700/60"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div id="education" className="space-y-7">
            <div className="flex items-center gap-3.5 pb-3 border-b border-slate-800/80">
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Education &amp; Credentials</h3>
                <p className="text-xs sm:text-sm text-slate-400 font-medium">Academic Foundations in Computer Science</p>
              </div>
            </div>

            <div className="space-y-8 relative pl-7 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-teal-500 before:to-transparent">
              {sortedEducations.map((edu, idx) => (
                <motion.div
                  key={edu._id || idx}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative space-y-4"
                >
                  {/* Timeline Dot */}
                  <span className="absolute -left-[32px] top-2 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-4 ring-[#060913] shadow-[0_0_12px_#10b981]" />

                  <div className="glow-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-800/80 space-y-4 shadow-xl">
                    <div className="flex flex-wrap items-start justify-between gap-2.5">
                      <div>
                        <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">{edu.degree}</h4>
                        <p className="text-sm font-semibold text-emerald-300 mt-1">{edu.institution}</p>
                      </div>

                      {edu.isCurrentlyStudying && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          Currently Running
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 font-medium">
                      {(edu.startYear || edu.endYear) && (
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-slate-400" />
                          <span>{edu.startYear} &mdash; {edu.isCurrentlyStudying ? "Present" : edu.endYear}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>{edu.location}</span>
                      </div>
                      {edu.result && (
                        <div className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                          <Award className="w-4 h-4 text-emerald-400" />
                          <span>{edu.result}</span>
                        </div>
                      )}
                    </div>

                    {edu.description && (
                      <p className="text-sm sm:text-base text-slate-200 pt-3 border-t border-slate-800/70 leading-relaxed font-normal">
                        {edu.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
