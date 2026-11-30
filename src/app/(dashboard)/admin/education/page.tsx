"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Plus, Edit2, Trash2, Calendar, MapPin, Award, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/admin/Modal";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { IEducation } from "@/types";

const emptyEducation: Partial<IEducation> = {
  degree: "",
  institution: "",
  location: "Bangladesh",
  startYear: "",
  endYear: "",
  isCurrentlyStudying: false,
  result: "",
  description: "",
  displayOrder: 1,
};

export default function EducationAdminPage() {
  const [educations, setEducations] = useState<IEducation[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<IEducation>>(emptyEducation);
  const [saving, setSaving] = useState(false);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchEducation = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/education");
      const data = await res.json();
      if (data.success) {
        setEducations(data.educations || []);
      }
    } catch (err) {
      toast.error("Failed to load education records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEducation();
  }, []);

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData(emptyEducation);
    setIsModalOpen(true);
  };

  const openEditModal = (edu: IEducation) => {
    setIsEditing(true);
    setFormData(edu);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = isEditing ? `/api/education/${formData._id}` : "/api/education";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save education record");
      }

      toast.success(isEditing ? "Education record updated!" : "Education record added!");
      setIsModalOpen(false);
      fetchEducation();
    } catch (err: any) {
      toast.error(err.message || "Error saving education record");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/education/${deleteId}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete education record");
      }

      toast.success("Education record deleted");
      setDeleteId(null);
      fetchEducation();
    } catch (err: any) {
      toast.error(err.message || "Error deleting record");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-emerald-400" />
            <span>Academic Background & Education</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your degrees, polytechnic diploma, and university qualifications.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-medium text-xs shadow-lg shadow-emerald-500/20 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Education</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
          <span>Loading academic records...</span>
        </div>
      ) : educations.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
          <GraduationCap className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-300">No education records yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Click &apos;Add Education&apos; to add your academic degrees.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {educations.map((edu) => (
            <div
              key={edu._id}
              className="glow-card rounded-2xl p-6 border border-slate-800/80 space-y-4 hover:border-emerald-500/30 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => openEditModal(edu)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-300 hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(edu._id!)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm font-medium text-emerald-400">{edu.institution}</p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-1">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>
                      {edu.startYear} &mdash; {edu.isCurrentlyStudying ? "Present" : edu.endYear}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{edu.location}</span>
                  </div>
                  {edu.result && (
                    <div className="flex items-center gap-1 text-emerald-300">
                      <Award className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{edu.result}</span>
                    </div>
                  )}
                </div>

                {edu.description && (
                  <p className="text-xs text-slate-300 pt-2 leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800/60 text-[11px] text-slate-500">
                Display Order: #{edu.displayOrder}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? "Edit Education Record" : "Add Education Record"}
        description="Enter academic qualification details."
        maxWidth="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Degree / Program *
            </label>
            <input
              type="text"
              required
              value={formData.degree || ""}
              onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
              placeholder="Bachelor of Science in Computer Science & Engineering"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Institution / University *
            </label>
            <input
              type="text"
              required
              value={formData.institution || ""}
              onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
              placeholder="Northern University Bangladesh"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={formData.location || "Bangladesh"}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Dhaka, Bangladesh"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Result / CGPA
              </label>
              <input
                type="text"
                value={formData.result || ""}
                onChange={(e) => setFormData({ ...formData, result: e.target.value })}
                placeholder="CGPA: 3.59 / 4.00 or Running"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Start Year *
              </label>
              <input
                type="text"
                required
                value={formData.startYear || ""}
                onChange={(e) => setFormData({ ...formData, startYear: e.target.value })}
                placeholder="2024"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                End Year
              </label>
              <input
                type="text"
                disabled={formData.isCurrentlyStudying}
                value={formData.isCurrentlyStudying ? "Present" : formData.endYear || ""}
                onChange={(e) => setFormData({ ...formData, endYear: e.target.value })}
                placeholder="2026 or Present"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400 disabled:opacity-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 py-1">
            <input
              type="checkbox"
              id="isCurrentlyStudying"
              checked={formData.isCurrentlyStudying ?? false}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  isCurrentlyStudying: e.target.checked,
                  endYear: e.target.checked ? "Present" : "",
                })
              }
              className="w-4 h-4 rounded text-emerald-600 bg-slate-900 border-slate-700 focus:ring-emerald-400"
            />
            <label htmlFor="isCurrentlyStudying" className="text-xs text-slate-200 cursor-pointer">
              Currently studying here
            </label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Description / Specialization (Optional)
            </label>
            <textarea
              rows={3}
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Key coursework, project work, or technical focus areas."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400"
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
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-emerald-400"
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
              className="px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 transition disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEditing ? "Update Education" : "Add Education"}</span>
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
        title="Delete Education Record"
        message="Are you sure you want to delete this educational qualification?"
      />
    </div>
  );
}

