"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Sparkles,
  Layers,
  MessageSquare,
  UserCheck,
  Settings,
  ExternalLink,
  LogOut,
  X,
  Shield,
  Bot,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const navSections = [
  {
    group: "Overview",
    items: [{ name: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    group: "Portfolio Modules",
    items: [
      { name: "Projects", href: "/admin/projects", icon: FolderGit2 },
      { name: "Skills", href: "/admin/skills", icon: Cpu },
      { name: "Services", href: "/admin/services", icon: Layers },
      { name: "AI Journey", href: "/admin/ai-journey", icon: Bot },
      { name: "Experience", href: "/admin/experience", icon: Briefcase },
      { name: "Education", href: "/admin/education", icon: GraduationCap },
      { name: "Testimonials", href: "/admin/testimonials", icon: UserCheck },
    ],
  },
  {
    group: "Communications & Settings",
    items: [
      { name: "Messages", href: "/admin/messages", icon: MessageSquare },
      { name: "About & Profile", href: "/admin/about", icon: Sparkles },
      { name: "Website Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

export default function Sidebar({ mobileOpen, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#080d1a] border-r border-slate-800/80 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
              R
            </div>
            <div>
              <div className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <span>MD. S. Ratul</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <div className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Shield className="w-3 h-3 text-cyan-400" />
                <span>Admin Console</span>
              </div>
            </div>
          </Link>

          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/50 lg:hidden cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-6">
          {navSections.map((sec) => (
            <div key={sec.group} className="space-y-1">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                {sec.group}
              </p>
              {sec.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all group cursor-pointer",
                      isActive
                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-600/15 text-cyan-300 border border-cyan-500/35 shadow-[0_0_15px_rgba(6,182,212,0.15)] font-semibold"
                        : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-4 h-4 transition-colors shrink-0",
                        isActive
                          ? "text-cyan-400"
                          : "text-slate-400 group-hover:text-cyan-300"
                      )}
                    />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-3.5 border-t border-slate-800/80 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-cyan-300 hover:bg-slate-800/60 transition border border-slate-800 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span>View Live Portfolio</span>
            </div>
            <span className="text-[10px] bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800/60 font-mono">
              Public
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out of Dashboard</span>
          </button>
        </div>
      </aside>
    </>
  );
}
