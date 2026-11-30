"use client";

import { useEffect, useState } from "react";
import { Bot, Plus, Edit2, Trash2, ExternalLink, Calendar, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/admin/Modal";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { IAIJourney, AIJourneyCategory } from "@/types";

const CATEGORIES: AIJourneyCategory[] = [
  "AI Applications",
  "AI Agent Workflows",
  "API Integrations",
  "Intelligent Automation",
  "Experiments & Research",
];

const emptyAIJourney: Partial<IAIJourney> = {
  title: "",
  description: "",
  category: "AI Applications",
  technologies: [],
  imageUrl: "",
  imagePublicId: "",
  externalLink: "",
  date: "2026 - Active",
  isPublished: true,
  displayOrder: 1,
};

export default function AIJourneyAdminPage() {
  const [items, setItems] = useState<IAIJourney[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<IAIJourney>>(emptyAIJourney);
  const [techString, setTechString] = useState("");
  const [saving, setSaving] = useState(false);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/ai-journey?admin=true");
      const data = await res.json();
      if (data.success) {
        setItems(data.items || []);
      }
    } catch (err) {
      toast.error("Failed to load AI Journey items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData(emptyAIJourney);
    setTechString("");
    setIsModalOpen(true);
  };

  const openEditModal = (item: IAIJourney) => {
    setIsEditing(true);
    setFormData(item);
    setTechString(item.technologies ? item.technologies.join(", ") : "");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...formData,
      technologies: techString
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      const url = isEditing ? `/api/ai-journey/${formData._id}` : "/api/ai-journey";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save AI Journey item");
      }

      toast.success(isEditing ? "Item updated!" : "AI Journey milestone added!");
      setIsModalOpen(false);
      fetchItems();
    } catch (err: any) {
      toast.error(err.message || "Error saving item");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/ai-journey/${deleteId}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete item");
      }

      toast.success("Item removed");
      setDeleteId(null);
      fetchItems();
    } catch (err: any) {
      toast.error(err.message || "Error deleting item");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Bot className="w-6 h-6 text-amber-400" />
            <span>AI Journey &amp; Experiments</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Document your learning progress, intelligent automation workflows, and AI tool integrations.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-medium text-xs shadow-lg shadow-amber-500/20 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add AI Milestone</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-amber-400" />
          <span>Loading AI milestones...</span>
        </div>
      ) : items.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
          <Bot className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-300">No AI journey entries found</p>
          <p className="text-xs text-slate-500 mt-1">
            Click &apos;Add AI Milestone&apos; to showcase your evolving experience with AI.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item._id}
              className="glow-card rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between hover:border-amber-500/30 transition"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(item._id!)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>

                {item.technologies && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.technologies.map((tech) => (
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

              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500 mt-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{item.date}</span>
                </div>

                {item.externalLink && (
                  <a
                    href={item.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 font-medium"
                  >
                    <span>View</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? "Edit AI Milestone" : "Add AI Milestone"}
        description="Share how you are adopting AI tools, agents, and intelligent workflows."
        maxWidth="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Title *
            </label>
            <input
              type="text"
              required
              value={formData.title || ""}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Exploring AI Agent Workflows for Dev Productivity"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Category *
              </label>
              <select
                value={formData.category || "AI Applications"}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value as AIJourneyCategory })
                }
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Date / Timeline *
              </label>
              <input
                type="text"
                required
                value={formData.date || ""}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                placeholder="2026 - Active"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Description *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Explain the experiment, tools used, and what you learned or built."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Technologies / Tools (Comma separated)
            </label>
            <input
              type="text"
              value={techString}
              onChange={(e) => setTechString(e.target.value)}
              placeholder="e.g. Next.js, OpenAI API, Gemini API, AI Agents"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <ImageUploadField
            label="Cover / Showcase Image (Optional)"
            value={formData.imageUrl || ""}
            publicId={formData.imagePublicId || ""}
            onChange={(url, publicId) =>
              setFormData({
                ...formData,
                imageUrl: url,
                imagePublicId: publicId !== undefined ? publicId : formData.imagePublicId,
              })
            }
            folder="ai"
            placeholder="https://... or upload showcase screenshot"
            helperText="Upload a screenshot, prototype, or diagram for this AI initiative."
          />

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              External Link / GitHub Demo (Optional)
            </label>
            <input
              type="url"
              value={formData.externalLink || ""}
              onChange={(e) => setFormData({ ...formData, externalLink: e.target.value })}
              placeholder="https://github.com/Ratul01921/..."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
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
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="isPublished"
                checked={formData.isPublished ?? true}
                onChange={(e) =>
                  setFormData({ ...formData, isPublished: e.target.checked })
                }
                className="w-4 h-4 rounded text-amber-500 bg-slate-900 border-slate-700 focus:ring-amber-400"
              />
              <label htmlFor="isPublished" className="text-xs text-slate-200 cursor-pointer">
                Publish on Live Site
              </label>
            </div>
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
              className="px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-lg shadow-amber-500/25 transition disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEditing ? "Update Milestone" : "Add Milestone"}</span>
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
        title="Delete AI Milestone"
        message="Are you sure you want to delete this AI Journey entry?"
      />
    </div>
  );
}

