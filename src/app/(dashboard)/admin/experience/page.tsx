"use client";

import { useEffect, useState } from "react";
import { Briefcase, Plus, Edit2, Trash2, Calendar, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/admin/Modal";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { IExperience } from "@/types";

const emptyExperience: Partial<IExperience> = {
  title: "",
  company: "",
  employmentType: "Full-time",
  location: "Dhaka, Bangladesh",
  startDate: "",
  endDate: "",
  isCurrentRole: false,
  responsibilities: [],
  technologies: [],
  displayOrder: 1,
};

export default function ExperienceAdminPage() {
  const [experiences, setExperiences] = useState<IExperience[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<IExperience>>(emptyExperience);
  const [responsibilitiesText, setResponsibilitiesText] = useState("");
  const [technologiesText, setTechnologiesText] = useState("");
  const [saving, setSaving] = useState(false);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/experience");
      const data = await res.json();
      if (data.success) {
        setExperiences(data.experiences || []);
      }
    } catch (err) {
      toast.error("Failed to load experience records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData(emptyExperience);
    setResponsibilitiesText("");
    setTechnologiesText("");
    setIsModalOpen(true);
  };

  const openEditModal = (exp: IExperience) => {
    setIsEditing(true);
    setFormData(exp);
    setResponsibilitiesText(exp.responsibilities ? exp.responsibilities.join("\n") : "");
    setTechnologiesText(exp.technologies ? exp.technologies.join(", ") : "");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...formData,
      responsibilities: responsibilitiesText
        .split("\n")
        .map((r) => r.trim())
        .filter(Boolean),
      technologies: technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      endDate: formData.isCurrentRole ? "Present" : formData.endDate,
    };

    try {
      const url = isEditing ? `/api/experience/${formData._id}` : "/api/experience";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save experience");
      }

      toast.success(isEditing ? "Experience updated!" : "Experience added!");
      setIsModalOpen(false);
      fetchExperiences();
    } catch (err: any) {
      toast.error(err.message || "Error saving experience");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/experience/${deleteId}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete experience");
      }

      toast.success("Experience record deleted");
      setDeleteId(null);
      fetchExperiences();
    } catch (err: any) {
      toast.error(err.message || "Error deleting experience");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-blue-400" />
            <span>Work Experience</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your agency and frontend developer work history.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-medium text-xs shadow-lg shadow-blue-500/20 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
          <span>Loading experience records...</span>
        </div>
      ) : experiences.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
          <Briefcase className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-300">No experience records yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Click &apos;Add Experience&apos; to add your career history.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp._id}
              className="glow-card rounded-2xl p-6 border border-slate-800/80 space-y-4 hover:border-blue-500/30 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                    {exp.isCurrentRole && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        Current Role
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-blue-400">{exp.company}</p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => openEditModal(exp)}
                    className="p-2 rounded-lg text-slate-400 hover:text-blue-300 hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteId(exp._id!)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span>
                    {exp.startDate} &mdash; {exp.isCurrentRole ? "Present" : exp.endDate}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span>{exp.location}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {exp.employmentType}
                </span>
                <span className="text-slate-500">Display Order: #{exp.displayOrder}</span>
              </div>

              {/* Responsibilities */}
              {exp.responsibilities && exp.responsibilities.length > 0 && (
                <ul className="space-y-1.5 pt-2 border-t border-slate-800/60">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech Badges */}
              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono border border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? "Edit Work Experience" : "Add Work Experience"}
        description="Fill out job details, duration, and key responsibilities."
        maxWidth="2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Job Title *
              </label>
              <input
                type="text"
                required
                value={formData.title || ""}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Front End Developer"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={formData.company || ""}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Softvence Agency (Betopia Group)"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Employment Type
              </label>
              <input
                type="text"
                value={formData.employmentType || "Full-time"}
                onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}
                placeholder="Full-time, Contract, Part-time"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={formData.location || "Dhaka, Bangladesh"}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Dhaka, Bangladesh"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Start Date *
              </label>
              <input
                type="text"
                required
                value={formData.startDate || ""}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                placeholder="October 2025"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                End Date (or check Currently Working)
              </label>
              <input
                type="text"
                disabled={formData.isCurrentRole}
                value={formData.isCurrentRole ? "Present" : formData.endDate || ""}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                placeholder="Present or month/year"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400 disabled:opacity-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 py-1">
            <input
              type="checkbox"
              id="isCurrentRole"
              checked={formData.isCurrentRole ?? false}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  isCurrentRole: e.target.checked,
                  endDate: e.target.checked ? "Present" : "",
                })
              }
              className="w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700 focus:ring-blue-400"
            />
            <label htmlFor="isCurrentRole" className="text-xs text-slate-200 cursor-pointer">
              I am currently working in this role
            </label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Responsibilities (One bullet per line)
            </label>
            <textarea
              rows={4}
              value={responsibilitiesText}
              onChange={(e) => setResponsibilitiesText(e.target.value)}
              placeholder="Developing responsive Shopify storefronts...&#10;Customizing Shopify themes using Liquid...&#10;Managing product variants and metafields..."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400 font-mono text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Technologies Used (Comma separated)
            </label>
            <input
              type="text"
              value={technologiesText}
              onChange={(e) => setTechnologiesText(e.target.value)}
              placeholder="Shopify Liquid, JavaScript, HTML5, CSS3, Metafields"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Display Order
            </label>
            <input
              type="number"
              value={formData.displayOrder ?? 1}
              onChange={(e) =>
                setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 0 })
              }
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-blue-400"
            />
          </div>

          <div className="pt-5 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/25 transition disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEditing ? "Update Experience" : "Add Experience"}</span>
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Experience"
        message="Are you sure you want to delete this experience entry?"
      />
    </div>
  );
}

