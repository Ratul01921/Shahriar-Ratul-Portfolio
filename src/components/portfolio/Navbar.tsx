"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  Layers,
  Bot,
  Mail,
  Menu,
  X,
  FileDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { IWebsiteSettings } from "@/types";

interface NavbarProps {
  resumeUrl?: string;
  sectionVisibility?: IWebsiteSettings["sectionVisibility"];
}

const navLinks = [
  { name: "Home", href: "#home", icon: Home, visibilityKey: null },
  { name: "About", href: "#about", icon: User, visibilityKey: "about" },
  { name: "Skills", href: "#skills", icon: Cpu, visibilityKey: "skills" },
  { name: "Projects", href: "#projects", icon: FolderGit2, visibilityKey: "projects" },
  { name: "Services", href: "#services", icon: Layers, visibilityKey: "services" },
  { name: "AI Journey", href: "#ai-journey", icon: Bot, visibilityKey: "aiJourney" },
  { name: "Experience", href: "#experience", icon: Briefcase, visibilityKey: "experience" },
  { name: "Contact", href: "#contact", icon: Mail, visibilityKey: "contact" },
] as const;

export default function Navbar({ resumeUrl, sectionVisibility }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const cvHref = resumeUrl?.trim() || "/MD_Shahriar_Ratul_CV.pdf";
  const visibleLinks = navLinks.filter((link) => {
    if (!link.visibilityKey || !sectionVisibility) return true;
    return sectionVisibility[link.visibilityKey] !== false;
  });
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const effectiveActive = pathname === "/projects" ? "projects" : activeSection;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
      if (pathname !== "/") return;

      const sections = navLinks
        .filter((link) => !link.visibilityKey || !sectionVisibility || sectionVisibility[link.visibilityKey] !== false)
        .map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionVisibility, pathname]);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-3 sm:p-5 pointer-events-none">
      {/* Centered Floating Pill Navigation Bar (No Branding/Logo) */}
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "pointer-events-auto flex items-center justify-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all duration-300 shadow-2xl backdrop-blur-2xl mx-auto",
          isScrolled
            ? "bg-[#070c1a]/92 border-cyan-500/35 shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
            : "bg-[#091124]/85 border-slate-700/70 shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
        )}
      >
        {/* Desktop Nav Items — Balanced & Centered */}
        <div className="hidden lg:flex items-center gap-1.5">
          {visibleLinks.map((link) => {
            const Icon = link.icon;
            const isActive = effectiveActive === link.href.substring(1);

            return (
              <a
                key={link.name}
                href={pathname === "/" ? link.href : `/${link.href}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={cn(
                  "relative flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap",
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/25 to-blue-600/20 text-cyan-300 border border-cyan-400/50 shadow-[0_0_20px_rgba(6,182,212,0.3)] font-bold"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                )}
              >
                <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-cyan-400" : "text-slate-400")} />
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Mobile / Tablet View: Essential Jump Icons & Toggle */}
        <div className="flex lg:hidden items-center gap-1">
          {visibleLinks.slice(0, 5).map((link) => {
            const Icon = link.icon;
            const isActive = effectiveActive === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={pathname === "/" ? link.href : `/${link.href}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={cn(
                  "p-2.5 rounded-full text-xs font-semibold transition cursor-pointer",
                  isActive
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.25)]"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                )}
                title={link.name}
                aria-label={link.name}
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Drawer"
            className="p-2.5 text-slate-200 hover:text-white rounded-full hover:bg-slate-800/70 transition cursor-pointer ml-1"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer with Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="pointer-events-auto fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto fixed top-20 left-4 right-4 z-50 bg-[#080d1c]/95 backdrop-blur-2xl border border-cyan-500/30 rounded-3xl p-5 shadow-2xl lg:hidden flex flex-col gap-3"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 font-mono">
                  Navigation
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {visibleLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = effectiveActive === link.href.substring(1);

                  return (
                    <a
                      key={link.name}
                      href={pathname === "/" ? link.href : `/${link.href}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition cursor-pointer",
                        isActive
                          ? "bg-gradient-to-r from-cyan-500/25 to-blue-600/20 text-cyan-300 border border-cyan-500/40 font-bold"
                          : "text-slate-200 hover:bg-slate-800/70"
                      )}
                    >
                      <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{link.name}</span>
                    </a>
                  );
                })}
              </div>

              {/* Quick CV Download in Mobile Drawer */}
              <div className="pt-2 border-t border-slate-800/80">
                <a
                  href={cvHref}
                  target={cvHref.startsWith("http") ? "_blank" : undefined}
                  rel={cvHref.startsWith("http") ? "noreferrer" : undefined}
                  download={!cvHref.startsWith("http") ? "MD_Shahriar_Ratul_CV.pdf" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
