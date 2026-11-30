"use client";

import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/Icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-[#050811] border-t border-slate-800/80 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl w-full mx-auto space-y-8">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          {/* Identity & Short Description */}
          <div className="space-y-2 max-w-md">
            <h3 className="text-lg font-bold text-white tracking-tight">
              MD. Shahriar Ratul
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed font-normal">
              Shopify &amp; MERN Stack Developer building modern web applications, high-converting eCommerce storefronts, and automated workflows.
            </p>
          </div>

          {/* Clean Navigation Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-sm text-slate-300 font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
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
          <p>
            &copy; {new Date().getFullYear()} MD. Shahriar Ratul. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Ratul01921"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-[#090e1c] border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://bd.linkedin.com/in/shahriarratul"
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
