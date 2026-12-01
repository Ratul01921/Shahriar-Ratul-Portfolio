"use client";

import { useEffect, useState } from "react";
import { Settings, Save, Loader2, Globe, Eye, ShieldCheck, Database, Check } from "lucide-react";
import { toast } from "sonner";
import { IWebsiteSettings } from "@/types";

export default function SettingsAdminPage() {
  const [settings, setSettings] = useState<Partial<IWebsiteSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [keywordsString, setKeywordsString] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        setLoading(true);
        const res = await fetch("/api/settings");
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings(data.settings);
          if (data.settings.keywords) {
            setKeywordsString(data.settings.keywords.join(", "));
          }
        }
      } catch (err) {
        toast.error("Failed to load website settings");
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...settings,
      keywords: keywordsString
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean),
    };

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update settings");
      }

      toast.success("Website settings updated successfully!");
    } catch (err: any) {
      toast.error(err.message || "Error saving settings");
    } finally {
      setSaving(false);
    }
  };

  const toggleSection = (section: keyof IWebsiteSettings["sectionVisibility"]) => {
    const currentVisibility = settings.sectionVisibility || {
      about: true,
      skills: true,
      experience: true,
      education: true,
      projects: true,
      services: true,
      aiJourney: true,
      testimonials: true,
      contact: true,
    };
    setSettings({
      ...settings,
      sectionVisibility: {
        ...currentVisibility,
        [section]: currentVisibility[section] === false,
      },
    });
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
        <span>Loading settings...</span>
      </div>
    );
  }

  const sectionsList: Array<{
    key: keyof IWebsiteSettings["sectionVisibility"];
    label: string;
    desc: string;
  }> = [
    { key: "about", label: "About Section", desc: "Profile narrative, image, and career intro" },
    { key: "skills", label: "Skills & Constellation", desc: "Categorized skills cards and tech badges" },
    { key: "experience", label: "Work Experience", desc: "Agency and developer career timeline" },
    { key: "education", label: "Education & Degrees", desc: "BSc CSE and Polytechnic Diploma" },
    { key: "projects", label: "Featured Projects", desc: "Shopify stores, MERN apps, and repositories" },
    { key: "services", label: "Professional Services", desc: "Shopify store setup, Liquid, MERN dev" },
    { key: "aiJourney", label: "AI Journey & Experiments", desc: "Evolving with modern AI & workflows" },
    { key: "testimonials", label: "Client Testimonials", desc: "Recommendations and client quotes" },
    { key: "contact", label: "Contact Form & Details", desc: "Inquiry submission and social links" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-cyan-400" />
            <span>Website Configuration &amp; SEO</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure SEO metadata, search keywords, and section visibility on your public portfolio.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* SEO & Metadata Card */}
        <div className="glow-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400" />
            <span>SEO &amp; OpenGraph Metadata</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Site Title (Browser Tab) *
              </label>
              <input
                type="text"
                required
                value={settings.siteTitle || ""}
                onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                placeholder="MD. Shahriar Ratul — Shopify & MERN Stack Developer"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                SEO Title *
              </label>
              <input
                type="text"
                required
                value={settings.seoTitle || ""}
                onChange={(e) => setSettings({ ...settings, seoTitle: e.target.value })}
                placeholder="MD. Shahriar Ratul | Portfolio"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Meta Description (Search Engines &amp; Social Previews) *
            </label>
            <textarea
              required
              rows={3}
              value={settings.siteDescription || ""}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
              placeholder="A high-impact summary for search results..."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              SEO Keywords (Comma separated)
            </label>
            <input
              type="text"
              value={keywordsString}
              onChange={(e) => setKeywordsString(e.target.value)}
              placeholder="Shopify Developer, MERN Stack Developer, React, Next.js, Liquid, Full-Stack"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Section Visibility Toggles */}
        <div className="glow-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Eye className="w-4 h-4 text-cyan-400" />
            <span>Public Portfolio Section Visibility</span>
          </h3>
          <p className="text-xs text-slate-400">
            Enable or disable sections on your live public portfolio without touching code.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
            {sectionsList.map((sec) => {
              const isVisible =
                settings.sectionVisibility &&
                settings.sectionVisibility[sec.key] !== false;

              return (
                <div
                  key={sec.key}
                  onClick={() => toggleSection(sec.key)}
                  className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                    isVisible
                      ? "bg-cyan-950/20 border-cyan-500/30 text-slate-100"
                      : "bg-[#0a0f1d] border-slate-800 text-slate-400 opacity-60"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold">{sec.label}</p>
                    <p className="text-[10px] text-slate-400 truncate">{sec.desc}</p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition ${
                      isVisible
                        ? "bg-cyan-500 border-cyan-400 text-white"
                        : "bg-slate-800 border-slate-700 text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* System & Architecture Diagnostic */}
        <div className="glow-card rounded-2xl p-6 border border-slate-800 space-y-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-cyan-400" />
            <span>System &amp; Database Health</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#0a0f1d] border border-slate-800">
              <span className="text-slate-400">Database Driver:</span>
              <p className="text-slate-200 font-semibold mt-0.5">Mongoose ODM 9.x</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0f1d] border border-slate-800">
              <span className="text-slate-400">Authentication:</span>
              <p className="text-slate-200 font-semibold mt-0.5">JOSE JWT + HTTP-Only Cookie</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0f1d] border border-slate-800">
              <span className="text-slate-400">Application Framework:</span>
              <p className="text-slate-200 font-semibold mt-0.5">Next.js App Router (React 19)</p>
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm shadow-lg shadow-cyan-500/25 transition flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving Settings...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Website Settings</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

