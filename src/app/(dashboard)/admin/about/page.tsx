"use client";

import { useEffect, useState } from "react";
import { User, Sparkles, Save, Loader2, Link2, MapPin, Mail, Phone, FileText, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/Icons";
import { toast } from "sonner";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { IWebsiteSettings } from "@/types";

export default function AboutAdminPage() {
  const [settings, setSettings] = useState<Partial<IWebsiteSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        setLoading(true);
        const res = await fetch("/api/settings");
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings(data.settings);
        }
      } catch (err) {
        toast.error("Failed to load about profile data");
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update profile info");
      }

      toast.success("About biography & profile updated successfully!");
    } catch (err: any) {
      toast.error(err.message || "Error saving profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
        <span>Loading profile settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-cyan-400" />
            <span>Personal Brand &amp; Biography</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your headline, about copy, profile image, contact details, and career status.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Image & Quick Status */}
        <div className="glow-card rounded-2xl p-6 border border-slate-800 space-y-5">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-cyan-400" />
            <span>Profile Photo &amp; Availability</span>
          </h3>

          <ImageUploadField
            label="Profile Photo / Avatar Image"
            value={settings.profileImage || ""}
            publicId={settings.profileImagePublicId || ""}
            onChange={(url, publicId) =>
              setSettings({
                ...settings,
                profileImage: url,
                profileImagePublicId: publicId !== undefined ? publicId : settings.profileImagePublicId,
              })
            }
            folder="profile"
            placeholder="https://... or upload professional portrait photo"
            helperText="Upload your portrait photo or paste a hosted URL. Stored securely on Cloudinary and displayed in Hero & About sections."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="isAvailableForHire"
                checked={settings.isAvailableForHire ?? true}
                onChange={(e) =>
                  setSettings({ ...settings, isAvailableForHire: e.target.checked })
                }
                className="w-4 h-4 rounded text-cyan-500 bg-slate-900 border-slate-700 focus:ring-cyan-400"
              />
              <label htmlFor="isAvailableForHire" className="text-xs text-slate-200 cursor-pointer">
                Available for Hire / New Projects
              </label>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Availability Status Badge Text
              </label>
              <input
                type="text"
                value={settings.availabilityStatusText || ""}
                onChange={(e) =>
                  setSettings({ ...settings, availabilityStatusText: e.target.value })
                }
                placeholder="Available for new projects & opportunities"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        </div>

        {/* Headlines and Bio Content */}
        <div className="glow-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-white">Headline &amp; Narrative</h3>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Hero Headline *
            </label>
            <input
              type="text"
              required
              value={settings.headline || ""}
              onChange={(e) => setSettings({ ...settings, headline: e.target.value })}
              placeholder="Building for the web. Evolving with AI."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Hero Sub-Headline / Supporting Pitch *
            </label>
            <textarea
              required
              rows={2}
              value={settings.subheadline || ""}
              onChange={(e) => setSettings({ ...settings, subheadline: e.target.value })}
              placeholder="I build high-performing Shopify storefronts and modern full-stack web applications..."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Short Bio (Introductory highlight)
            </label>
            <textarea
              rows={3}
              value={settings.shortBio || ""}
              onChange={(e) => setSettings({ ...settings, shortBio: e.target.value })}
              placeholder="Short bio paragraph..."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Detailed Biography (About Section Full Story)
            </label>
            <textarea
              rows={6}
              value={settings.fullBio || ""}
              onChange={(e) => setSettings({ ...settings, fullBio: e.target.value })}
              placeholder="Full biographical narrative..."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400 leading-relaxed"
            />
          </div>
        </div>

        {/* Links & Contact Info */}
        <div className="glow-card rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-white">Contact &amp; Social Links</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.location || ""}
                  onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                  placeholder="Dhaka, Bangladesh"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Public Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={settings.email || ""}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  placeholder="shahriarratul84@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.phone || ""}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  placeholder="+880 1XXX-XXXXXX"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                GitHub Profile URL
              </label>
              <div className="relative">
                <GithubIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="url"
                  value={settings.githubUrl || ""}
                  onChange={(e) => setSettings({ ...settings, githubUrl: e.target.value })}
                  placeholder="https://github.com/Ratul01921"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                LinkedIn Profile URL
              </label>
              <div className="relative">
                <LinkedinIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="url"
                  value={settings.linkedinUrl || ""}
                  onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                  placeholder="https://bd.linkedin.com/in/shahriarratul"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Resume / CV Path or URL
              </label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={settings.resumeUrl || ""}
                  onChange={(e) => setSettings({ ...settings, resumeUrl: e.target.value })}
                  placeholder="/MD_Shahriar_Ratul_CV.pdf or https://..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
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
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save About &amp; Profile</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
