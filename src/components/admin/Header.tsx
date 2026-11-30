"use client";

import { Menu, Globe, Bell, Sparkles, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  onMenuClick: () => void;
  title?: string;
}

export default function Header({ onMenuClick, title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-16 bg-[#080d1a]/90 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar menu"
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
            <span>{title || "Admin Dashboard"}</span>
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* System Status Pill */}
        <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>MongoDB Atlas Connected</span>
        </div>

        {/* View Portfolio Button */}
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition"
        >
          <Globe className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Live Website</span>
        </Link>

        {/* Profile Avatar Chip */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-extrabold shadow-md shadow-cyan-500/20">
            SR
          </div>
          <div className="hidden md:block text-left text-xs">
            <p className="font-semibold text-slate-100">MD. Shahriar Ratul</p>
            <p className="text-[11px] text-slate-400">Shopify &amp; MERN Dev</p>
          </div>
        </div>
      </div>
    </header>
  );
}
