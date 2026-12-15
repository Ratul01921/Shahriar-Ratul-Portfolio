"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderGit2,
  ExternalLink,
  Star,
  ArrowRight,
  ArrowLeft,
  Code2,
  X,
  Globe,
  Maximize2,
} from "lucide-react";
import { GithubIcon, ShopifyIcon, NextJsIcon } from "@/components/shared/Icons";
import { IProject } from "@/types";

const INITIAL_VISIBLE_COUNT = 6;

interface ProjectsSectionProps {
  projects: IProject[];
  showAllProjects?: boolean;
}

export default function ProjectsSection({
  projects,
  showAllProjects = false,
}: ProjectsSectionProps) {
  const [modalProject, setModalProject] = useState<IProject | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredProjects = projects.filter((p) => p.isPublished);
  const hasMoreProjects = !showAllProjects && filteredProjects.length > INITIAL_VISIBLE_COUNT;
  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      id="projects"
      className={`relative px-4 sm:px-6 lg:px-8 overflow-hidden ${
        showAllProjects ? "pt-28 sm:pt-32 pb-24" : "py-28 border-t border-slate-800/80"
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-5 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-5 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto space-y-12 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          {showAllProjects && (
            <div className="pb-2">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c1222] hover:bg-slate-800/80 border border-slate-700/80 hover:border-cyan-500/40 text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-300 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
            </div>
          )}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{showAllProjects ? `All Published Work (${filteredProjects.length})` : "Case Studies & Portfolio"}</span>
          </div>
          {showAllProjects ? (
            <h1 className="fluid-h1 font-extrabold text-white tracking-tight">
              All <span className="text-gradient-cyan">Projects &amp; Storefronts</span>
            </h1>
          ) : (
            <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
              Selected <span className="text-gradient-cyan">Projects &amp; Storefronts</span>
            </h2>
          )}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Real-world Shopify storefronts, full-stack MERN platforms, and Next.js applications engineered for high conversion, clean architecture, and fluid user experience. Hover over cards to scroll full page previews.
          </p>
        </motion.div>

        {/* Projects Grid: 3-column layout on desktop */}
        {filteredProjects.length === 0 ? (
          <div className="p-16 text-center border border-dashed border-slate-800 rounded-3xl max-w-md mx-auto">
            <FolderGit2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-base font-medium text-slate-200">No published projects yet</p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Check back soon for new case studies and builds.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {visibleProjects.map((project, idx) => (
                <motion.div
                  key={project._id || idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: Math.min((idx % INITIAL_VISIBLE_COUNT) * 0.06, 0.3) }}
                  className="glow-card rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800/80 group flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-300 shadow-xl"
                >
                <div>
                  {/* Browser Window Header Mockup */}
                  <div className="bg-[#090e1b] px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80" />
                    </div>
                    <div className="px-3 py-0.5 rounded-md bg-[#0d1424] border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center gap-1.5 truncate max-w-[170px]">
                      <Globe className="w-3 h-3 text-cyan-400 shrink-0" />
                      <span className="truncate">{project.slug || project.title.toLowerCase().replace(/\s+/g, "-")}</span>
                    </div>
                    <div className="w-6 flex justify-end">
                      {project.isFeatured && (
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      )}
                    </div>
                  </div>

                  {/* Full-Page Scrolling Screenshot Viewport (nasir369 style) */}
                  <div className="relative h-60 sm:h-64 bg-slate-950 overflow-hidden group/mockup cursor-pointer">
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={`${project.title} — ${project.category} preview`}
                        width={800}
                        height={1200}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="w-full h-auto min-h-full object-cover object-top transition-transform duration-[6500ms] ease-in-out group-hover/mockup:-translate-y-[calc(100%-15rem)]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-[#080d19] via-[#0c152a] to-[#070b16] p-6 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 shadow-lg shadow-cyan-500/10 group-hover:scale-110 transition-transform">
                          {project.category.includes("Shopify") ? (
                            <ShopifyIcon className="w-7 h-7 text-emerald-400" />
                          ) : project.category.includes("Next") ? (
                            <NextJsIcon className="w-7 h-7 text-white" />
                          ) : (
                            <Code2 className="w-7 h-7 text-cyan-400" />
                          )}
                        </div>
                        <p className="text-base font-bold text-slate-100">{project.title}</p>
                        <p className="text-xs text-cyan-400/90 font-mono mt-1 font-medium">{project.category}</p>
                      </div>
                    )}

                    {/* Category Overlay Pill */}
                    <div className="absolute bottom-3 left-3 pointer-events-none">
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#070c18]/90 text-cyan-300 border border-cyan-500/30 backdrop-blur-md shadow-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Quick Expand Button on Image Hover */}
                    <button
                      onClick={() => setModalProject(project)}
                      aria-label="View case details"
                      className="absolute bottom-3 right-3 p-2 rounded-xl bg-[#070c18]/90 text-slate-300 hover:text-white border border-slate-700/80 backdrop-blur-md opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-200 cursor-pointer shadow-md"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors tracking-tight line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal line-clamp-3">
                        {project.shortDescription || project.description}
                      </p>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies?.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-lg bg-slate-800/90 text-slate-200 text-[11px] font-mono border border-slate-700/60"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies && project.technologies.length > 4 && (
                        <span className="px-2 py-0.5 rounded-lg bg-cyan-950/40 text-cyan-300 text-[11px] font-mono border border-cyan-800/40">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Links Bar */}
                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.clientRepoUrl && (
                        <a
                          href={project.clientRepoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Client</span>
                        </a>
                      )}

                      {project.serverRepoUrl && (
                        <a
                          href={project.serverRepoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Server</span>
                        </a>
                      )}

                      {!project.clientRepoUrl && !project.serverRepoUrl && project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setModalProject(project)}
                      className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold transition cursor-pointer flex items-center gap-1 group/btn"
                    >
                      <span>Case Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
              ))}
            </div>

            {hasMoreProjects && (
              <div className="flex justify-center pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold shadow-lg shadow-cyan-500/25 transition-all duration-200 group/see-all"
                >
                  <span>See All Projects ({filteredProjects.length})</span>
                  <ArrowRight className="w-4 h-4 group-hover/see-all:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      {/* Case Details Modal */}
      <AnimatePresence>
        {modalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0c1222] border border-cyan-500/35 rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800/70 font-mono">
                    {modalProject.category}
                  </span>
                  <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white mt-2 tracking-tight">
                    {modalProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setModalProject(null)}
                  aria-label="Close modal"
                  className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Preview Image if Available */}
              {modalProject.coverImage && (
                <div className="relative rounded-2xl overflow-hidden border border-slate-800 max-h-72 bg-slate-950">
                  <Image
                    src={modalProject.coverImage}
                    alt={`${modalProject.title} screenshot`}
                    width={1200}
                    height={900}
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="w-full h-auto object-cover object-top"
                  />
                </div>
              )}

              {/* Full Description */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
                  Project Architecture &amp; Execution
                </h4>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
                  {modalProject.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
                  Technologies &amp; Libraries
                </h4>
                <div className="flex flex-wrap gap-2">
                  {modalProject.technologies?.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-xl bg-slate-800/90 text-slate-200 text-xs font-mono border border-slate-700/80 flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Action Footer */}
              <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {modalProject.liveDemoUrl && (
                    <a
                      href={modalProject.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-cyan-500/25 transition cursor-pointer"
                    >
                      <span>Visit Live Store / App</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {modalProject.clientRepoUrl && (
                    <a
                      href={modalProject.clientRepoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 border border-slate-700 transition cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Client Repo</span>
                    </a>
                  )}

                  {modalProject.serverRepoUrl && (
                    <a
                      href={modalProject.serverRepoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 border border-slate-700 transition cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Server Repo</span>
                    </a>
                  )}

                  {!modalProject.clientRepoUrl && !modalProject.serverRepoUrl && modalProject.githubUrl && (
                    <a
                      href={modalProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 border border-slate-700 transition cursor-pointer"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Repository</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setModalProject(null)}
                  className="text-xs sm:text-sm text-slate-400 hover:text-white transition cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
