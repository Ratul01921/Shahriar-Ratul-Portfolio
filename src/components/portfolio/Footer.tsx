"use client";

import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/Icons";
import { IWebsiteSettings } from "@/types";

interface FooterProps {
  settings?: Partial<IWebsiteSettings>;
}

export default function Footer({ settings }: FooterProps) {
  const pathname = usePathname();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const shortBio =
    settings?.shortBio ||
    "Shopify & MERN Stack Developer building modern web applications, high-converting eCommerce storefronts, and automated workflows.";
  const githubUrl = settings?.githubUrl || "https://github.com/Ratul01921";
  const linkedinUrl = settings?.linkedinUrl || "https://bd.linkedin.com/in/shahriarratul";
  const visibility = settings?.sectionVisibility;

  const navLinks = [
    { name: "About", href: "#about", key: "about" as const },
    { name: "Skills", href: "#skills", key: "skills" as const },
    { name: "Projects", href: "#projects", key: "projects" as const },
    { name: "Services", href: "#services", key: "services" as const },
    { name: "Experience", href: "#experience", key: "experience" as const },
    { name: "Contact", href: "#contact", key: "contact" as const },
  ].filter((link) => !visibility || visibility[link.key] !== false);

  return (
    <footer className="relative bg-[#050811] border-t border-slate-800/80 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl w-full mx-auto space-y-8">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          {/* Identity & Short Description */}
          <div className="space-y-2 max-w-md">
            <p className="text-lg font-bold text-white tracking-tight">
              MD. Shahriar Ratul
            </p>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">
              {shortBio}
            </p>
          </div>

          {/* Clean Navigation Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-sm text-slate-300 font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={pathname === "/" ? link.href : `/${link.href}`}
                className="hover:text-cyan-400 transition-colors"
              >
                {link.name}
              </a>
            ))}

            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              title="Back to Top"
              className="p-2.5 rounded-xl bg-[#090e1c] hover:bg-slate-800 border border-slate-800 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-400 transition cursor-pointer shadow-md ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Socials */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} MD. Shahriar Ratul. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-[#090e1c] border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-[#090e1c] border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 transition"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
