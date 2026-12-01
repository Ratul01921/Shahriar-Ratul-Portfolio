"use client";

import { useEffect, useState } from "react";
import { Layers, Plus, Edit2, Trash2, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/admin/Modal";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { IService } from "@/types";

const emptyService: Partial<IService> = {
  title: "",
  description: "",
  icon: "ShoppingBag",
  features: [],
  displayOrder: 1,
  isPublished: true,
};

export default function ServicesAdminPage() {
  const [services, setServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<IService>>(emptyService);
  const [featuresText, setFeaturesText] = useState("");
  const [saving, setSaving] = useState(false);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/services?admin=true");
      const data = await res.json();
      if (data.success) {
        setServices(data.services || []);
      }
    } catch (err) {
      toast.error("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData(emptyService);
    setFeaturesText("");
    setIsModalOpen(true);
  };

  const openEditModal = (service: IService) => {
    setIsEditing(true);
    setFormData(service);
    setFeaturesText(service.features ? service.features.join("\n") : "");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...formData,
      features: featuresText
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
    };

    try {
      const url = isEditing ? `/api/services/${formData._id}` : "/api/services";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save service");
      }

      toast.success(isEditing ? "Service updated!" : "Service added!");
      setIsModalOpen(false);
      fetchServices();
    } catch (err: any) {
      toast.error(err.message || "Error saving service");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/services/${deleteId}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete service");
      }

      toast.success("Service deleted");
      setDeleteId(null);
      fetchServices();
    } catch (err: any) {
      toast.error(err.message || "Error deleting service");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-teal-400" />
            <span>Professional Services</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your Shopify storefront, theme customization, and full-stack offerings.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white font-medium text-xs shadow-lg shadow-teal-500/20 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-teal-400" />
          <span>Loading services...</span>
        </div>
      ) : services.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
          <Layers className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-300">No services created yet</p>
          <p className="text-xs text-slate-500 mt-1">
            Click &apos;Add New Service&apos; to showcase your client offerings.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((srv) => (
            <div
              key={srv._id}
              className="glow-card rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between hover:border-teal-500/30 transition"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-white">{srv.title}</h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => openEditModal(srv)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-teal-300 hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(srv._id!)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {srv.description}
                </p>

                {srv.features && srv.features.length > 0 && (
                  <ul className="space-y-1 pt-2 border-t border-slate-800/60">
                    {srv.features.map((feat, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500 mt-4">
                <span>Order: #{srv.displayOrder}</span>
                <span
                  className={
                    srv.isPublished
                      ? "text-emerald-400"
                      : "text-slate-500"
                  }
                >
                  {srv.isPublished ? "Published" : "Draft"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? "Edit Service" : "Add New Service"}
        description="Configure service title, description, and key deliverables."
        maxWidth="xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Service Title *
            </label>
            <input
              type="text"
              required
              value={formData.title || ""}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Shopify Store Development"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-teal-400"
            />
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
              placeholder="Brief summary of what this service delivers to clients."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-teal-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Key Features / Deliverables (One per line)
            </label>
            <textarea
              rows={4}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder="Custom Theme Setup&#10;Mobile-First Optimization&#10;App Integrations"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-teal-400 font-mono text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Service Icon
              </label>
              <select
                value={formData.icon || "ShoppingBag"}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-teal-400"
              >
                <option value="ShoppingBag">ShoppingBag (Shopify)</option>
                <option value="Sliders">Sliders (Customization)</option>
                <option value="Database">Database (Migration)</option>
                <option value="Layers">Layers (Full-Stack)</option>
                <option value="Zap">Zap (Performance / Next.js)</option>
                <option value="Smartphone">Smartphone (Responsive UI)</option>
                <option value="Bot">Bot (AI & Automation)</option>
              </select>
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
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-teal-400"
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
                className="w-4 h-4 rounded text-teal-600 bg-slate-900 border-slate-700 focus:ring-teal-400"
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
              className="px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white shadow-lg shadow-teal-500/25 transition disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEditing ? "Update Service" : "Add Service"}</span>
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
        title="Delete Service"
        message="Are you sure you want to delete this service offering?"
      />
    </div>
  );
}

