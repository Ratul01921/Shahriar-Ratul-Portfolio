"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FolderGit2,
  Cpu,
  Briefcase,
  Layers,
  MessageSquare,
  Bot,
  PlusCircle,
  ExternalLink,
  ArrowUpRight,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Settings,
  Mail,
  TrendingUp,
  BarChart3,
  UserCheck,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { formatDate } from "@/lib/utils";

interface StatsData {
  projectsCount: number;
  skillsCount: number;
  experienceCount: number;
  educationCount: number;
  servicesCount: number;
  testimonialsCount: number;
  aiJourneyCount: number;
  unreadMessagesCount: number;
  totalMessagesCount: number;
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [categoryDistribution, setCategoryDistribution] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    async function loadStats() {
      try {
        const res = await fetch("/api/stats");
        const data = await res.json();
        if (data.success) {
          setStats(data.stats);
          setRecentMessages(data.recentMessages || []);
          setRecentProjects(data.recentProjects || []);
          setCategoryDistribution(data.categoryDistribution || []);
        }
      } catch (err) {
        console.error("Failed to load overview data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const statCards = [
    {
      title: "Featured Projects",
      count: stats?.projectsCount ?? 0,
      icon: FolderGit2,
      color: "from-cyan-500 to-blue-600",
      textColor: "text-cyan-400",
      borderColor: "border-cyan-500/25",
      href: "/admin/projects",
      tag: "Live Showcase",
    },
    {
      title: "Active Skills",
      count: stats?.skillsCount ?? 0,
      icon: Cpu,
      color: "from-purple-500 to-indigo-600",
      textColor: "text-purple-400",
      borderColor: "border-purple-500/25",
      href: "/admin/skills",
      tag: "Verified Matrix",
    },
    {
      title: "AI Journey Entries",
      count: stats?.aiJourneyCount ?? 0,
      icon: Bot,
      color: "from-amber-500 to-orange-600",
      textColor: "text-amber-400",
      borderColor: "border-amber-500/25",
      href: "/admin/ai-journey",
      tag: "Active Initiatives",
    },
    {
      title: "Services Offered",
      count: stats?.servicesCount ?? 0,
      icon: Layers,
      color: "from-emerald-500 to-teal-600",
      textColor: "text-emerald-400",
      borderColor: "border-emerald-500/25",
      href: "/admin/services",
      tag: "Deliverables",
    },
    {
      title: "Work Experience",
      count: stats?.experienceCount ?? 0,
      icon: Briefcase,
      color: "from-blue-500 to-indigo-600",
      textColor: "text-blue-400",
      borderColor: "border-blue-500/25",
      href: "/admin/experience",
      tag: "Softvence Agency",
    },
    {
      title: "Client Messages",
      count: stats?.unreadMessagesCount ?? 0,
      icon: MessageSquare,
      color: "from-pink-500 to-rose-600",
      textColor: "text-pink-400",
      borderColor: "border-pink-500/25",
      href: "/admin/messages",
      tag: `${stats?.totalMessagesCount ?? 0} Total Received`,
    },
  ];

  // Prepare chart dataset from real MongoDB records
  const chartData = [
    { name: "Projects", count: stats?.projectsCount ?? 0, fill: "#06b6d4" },
    { name: "Skills", count: stats?.skillsCount ?? 0, fill: "#8b5cf6" },
    { name: "Services", count: stats?.servicesCount ?? 0, fill: "#10b981" },
    { name: "AI Journey", count: stats?.aiJourneyCount ?? 0, fill: "#f59e0b" },
    { name: "Inquiries", count: stats?.totalMessagesCount ?? 0, fill: "#ec4899" },
    { name: "Experience", count: stats?.experienceCount ?? 0, fill: "#3b82f6" },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-[#080d1a] border border-cyan-500/30 rounded-xl shadow-xl text-xs space-y-1">
          <p className="font-semibold text-slate-100">{label}</p>
          <p className="text-cyan-400 font-mono font-bold">
            {payload[0].value} Dynamic Records
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-7 sm:p-9 bg-gradient-to-r from-[#0c162d] via-[#091224] to-[#0a101f] border border-cyan-500/25 shadow-2xl">
        <div className="glow-aura w-80 h-80 bg-cyan-500 -top-24 -right-24 opacity-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>MD. Shahriar Ratul &bull; Portfolio Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Command Center Overview
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Dynamically control your Shopify storefront showcases, full-stack MERN projects, technical competencies, and ongoing AI initiatives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-cyan-500/25 transition cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Project</span>
            </Link>
            <Link
              href="/admin/settings"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium transition cursor-pointer"
            >
              <Settings className="w-4 h-4 text-slate-400" />
              <span>Settings</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className={`glow-card rounded-2xl sm:rounded-3xl p-6 border ${card.borderColor} group hover:-translate-y-1 transition-all shadow-lg`}
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
                    {card.tag}
                  </span>
                  <p className="text-sm sm:text-base font-bold text-slate-100">
                    {card.title}
                  </p>
                  <p className="text-3xl sm:text-4xl font-extrabold text-white">
                    {loading ? (
                      <span className="inline-block w-12 h-9 bg-slate-800 rounded animate-pulse" />
                    ) : (
                      card.count
                    )}
                  </p>
                </div>
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-xl shadow-cyan-500/10 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-7 h-7" />
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Manage Records</span>
                <span
                  className={`${card.textColor} font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform`}
                >
                  Explore <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Analytics Chart & Activity Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Real Content Distribution Recharts Graph */}
        <div className="lg:col-span-7 glow-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-800 space-y-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <span>MongoDB Content Inventory</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Real-time volume breakdown across published portfolio modules
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Atlas Live</span>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full pt-2">
            {mounted && !loading ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#334155" }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#334155" }}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">
                Loading analytics visualization...
              </div>
            )}
          </div>
        </div>

        {/* Project Categories Breakdown */}
        <div className="lg:col-span-5 glow-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-800 space-y-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  <span>Project Categories</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Portfolio representation balance
                </p>
              </div>
            </div>

            <div className="space-y-3.5 pt-3">
              {categoryDistribution.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">
                  No project categorization data available.
                </div>
              ) : (
                categoryDistribution.map((item, idx) => (
                  <div key={item._id || idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-slate-200">{item._id}</span>
                      <span className="text-cyan-400 font-mono font-bold">{item.count} Case(s)</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.round((item.count / (stats?.projectsCount || 1)) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <span className="text-xs text-slate-400">Total Projects: {stats?.projectsCount ?? 0}</span>
            <Link
              href="/admin/projects"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
            >
              Manage Projects &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Two Column Section: Recent Projects & Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="glow-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-cyan-400" />
                <span>Featured Project Showcase</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Current active projects displayed on your portfolio
              </p>
            </div>
            <Link
              href="/admin/projects"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="space-y-3 pt-1">
            {recentProjects.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500">
                No projects found. Seed or add a new project.
              </div>
            ) : (
              recentProjects.map((proj) => (
                <div
                  key={proj._id}
                  className="p-4 rounded-xl bg-[#090e1c] border border-slate-800/80 flex items-center justify-between gap-3 hover:border-cyan-500/30 transition shadow-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-100 truncate">
                        {proj.title}
                      </span>
                      {proj.isFeatured && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800/50">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {proj.category} &bull; {proj.technologies?.slice(0, 3).join(", ")}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 font-mono shrink-0">
                    Order #{proj.displayOrder}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Incoming Inquiries / Messages */}
        <div className="glow-card rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <Mail className="w-5 h-5 text-pink-400" />
                <span>Client Inquiries</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Inquiries submitted through your public contact form
              </p>
            </div>
            <Link
              href="/admin/messages"
              className="text-xs font-semibold text-pink-400 hover:text-pink-300 transition"
            >
              Inbox ({stats?.unreadMessagesCount ?? 0}) &rarr;
            </Link>
          </div>

          <div className="space-y-3 pt-1">
            {recentMessages.length === 0 ? (
              <div className="text-center py-10 text-xs sm:text-sm text-slate-400 flex flex-col items-center justify-center gap-2">
                <CheckCircle2 className="w-8 h-8 text-slate-600" />
                <span>Your inbox is clear! No pending messages.</span>
              </div>
            ) : (
              recentMessages.map((msg) => (
                <div
                  key={msg._id}
                  className="p-4 rounded-xl bg-[#090e1c] border border-slate-800/80 flex items-start justify-between gap-3 hover:border-pink-500/30 transition shadow-sm"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-100">
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-pink-500/20 text-pink-300 border border-pink-500/40">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 truncate">
                      {msg.email} {msg.subject && `&bull; ${msg.subject}`}
                    </p>
                    <p className="text-xs text-slate-300 line-clamp-1">
                      {msg.message}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 font-mono shrink-0">
                    {formatDate(msg.createdAt)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
