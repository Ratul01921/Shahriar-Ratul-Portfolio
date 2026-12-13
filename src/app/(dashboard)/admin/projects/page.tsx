"use client";

import { useEffect, useState } from "react";
import {
  FolderGit2,
  Plus,
  Edit2,
  Trash2,
  ExternalLink,
  Star,
  Eye,
  EyeOff,
  Search,
  Filter,
  Loader2,
  Upload,
} from "lucide-react";
import { GithubIcon } from "@/components/shared/Icons";
import { toast } from "sonner";
import Modal from "@/components/admin/Modal";
import BulkImportProjectsModal from "@/components/admin/BulkImportProjectsModal";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { IProject, ProjectCategory } from "@/types";

const CATEGORIES: ProjectCategory[] = [
  "Shopify Development",
  "MERN Stack",
  "Next.js Applications",
  "Frontend Development",
  "AI-Powered Applications",
];

const emptyProject: Partial<IProject> = {
  title: "",
  slug: "",
  description: "",
  shortDescription: "",
  category: "Shopify Development",
  technologies: [],
  coverImage: "",
  coverImagePublicId: "",
  liveDemoUrl: "",
  githubUrl: "",
  isFeatured: false,
  displayOrder: 1,
  isPublished: true,
};

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<IProject>>(emptyProject);
  const [techString, setTechString] = useState("");
  const [saving, setSaving] = useState(false);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/projects?admin=true");
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects || []);
      }
    } catch (err) {
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData(emptyProject);
    setTechString("");
    setIsModalOpen(true);
  };

  const openEditModal = (proj: IProject) => {
    setIsEditing(true);
    setFormData(proj);
    setTechString(proj.technologies ? proj.technologies.join(", ") : "");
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
      const url = isEditing
        ? `/api/projects/${formData._id}`
        : "/api/projects";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save project");
      }

      toast.success(
        isEditing ? "Project updated successfully!" : "Project created successfully!"
      );
      setIsModalOpen(false);
      fetchProjects();
    } catch (err: any) {
      toast.error(err.message || "Error saving project");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/projects/${deleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete project");
      }

      toast.success("Project deleted permanently");
      setDeleteId(null);
      fetchProjects();
    } catch (err: any) {
      toast.error(err.message || "Error deleting project");
    } finally {
      setDeleting(false);
    }
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.technologies?.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <FolderGit2 className="w-6 h-6 text-cyan-400" />
            <span>Project Management</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Showcase your Shopify stores, full-stack MERN apps, and AI applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0c1222] hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/40 text-slate-200 hover:text-white font-medium text-xs transition cursor-pointer"
          >
            <Upload className="w-4 h-4 text-cyan-400" />
            <span>Import Projects</span>
          </button>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs shadow-lg shadow-cyan-500/20 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects by title or technology..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0c1222] border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-400 transition"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
              selectedCategory === "All"
                ? "bg-cyan-500 text-white"
                : "bg-[#0c1222] text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                selectedCategory === cat
                  ? "bg-cyan-500 text-white"
                  : "bg-[#0c1222] text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Table / Card Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
          <span>Loading project records...</span>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
          <FolderGit2 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-300">No projects found</p>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search filter or click &apos;Add New Project&apos; to create one.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((p) => (
            <div
              key={p._id}
              className="glow-card rounded-2xl overflow-hidden border border-slate-800/80 flex flex-col justify-between"
            >
              {/* Card Thumbnail / Header */}
              <div>
                <div className="relative h-44 bg-slate-900 border-b border-slate-800 overflow-hidden group">
                  {p.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 bg-[#090e1a]">
                      <FolderGit2 className="w-10 h-10 mb-2 opacity-50" />
                      <span className="text-xs">No Cover Image</span>
                    </div>
                  )}

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-cyan-950/90 text-cyan-300 border border-cyan-800/60 backdrop-blur-md">
                      {p.category}
                    </span>
                    {p.isFeatured && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-300" /> Featured
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-medium backdrop-blur-md ${
                        p.isPublished
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : "bg-slate-800/80 text-slate-400 border border-slate-700"
                      }`}
                    >
                      {p.isPublished ? "Published" : "Draft"}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition">
                      {p.title}
                    </h3>
                    <span className="text-[11px] text-slate-500 shrink-0">
                      Order: {p.displayOrder}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {p.shortDescription || p.description}
                  </p>

                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.technologies?.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-300 text-[10px] font-mono border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                    {(p.technologies?.length || 0) > 5 && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-800/40 text-slate-500 text-[10px] font-mono">
                        +{p.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-[#090e1a]/80 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {p.liveDemoUrl && (
                    <a
                      href={p.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-cyan-400 transition"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-cyan-400 transition"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(p)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition cursor-pointer"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteId(p._id!)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={isEditing ? "Edit Project" : "Add New Project"}
        description="Enter project information to display on your portfolio."
        maxWidth="2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.title || ""}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g. SRR Bazar or Visa Navigator"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Category *
              </label>
              <select
                value={formData.category || "Shopify Development"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as ProjectCategory,
                  })
                }
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Short Description (Card Teaser)
              </label>
              <input
                type="text"
                value={formData.shortDescription || ""}
                onChange={(e) =>
                  setFormData({ ...formData, shortDescription: e.target.value })
                }
                placeholder="A brief 1-sentence summary of the project."
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                URL Slug (Optional, auto-generated if blank)
              </label>
              <input
                type="text"
                value={formData.slug || ""}
                onChange={(e) =>
                  setFormData({ ...formData, slug: e.target.value })
                }
                placeholder="e.g. srr-bazar"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Full Project Details / Description *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe the project goals, your specific role, technical architecture, and impact."
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Technologies (comma separated)
            </label>
            <input
              type="text"
              value={techString}
              onChange={(e) => setTechString(e.target.value)}
              placeholder="e.g. Next.js, TypeScript, Tailwind CSS, Shopify Liquid"
              className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Cover Image Upload / URL */}
          <ImageUploadField
            label="Project Cover Image"
            value={formData.coverImage || ""}
            publicId={formData.coverImagePublicId || ""}
            onChange={(url, publicId) =>
              setFormData({
                ...formData,
                coverImage: url,
                coverImagePublicId: publicId !== undefined ? publicId : formData.coverImagePublicId,
              })
            }
            folder="projects"
            placeholder="https://... or upload screenshot"
            helperText="Supports PNG, JPG, WebP, SVG up to 4MB. Cloudinary cloud storage."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Live Demo URL (Leave blank if none)
              </label>
              <input
                type="url"
                value={formData.liveDemoUrl || ""}
                onChange={(e) =>
                  setFormData({ ...formData, liveDemoUrl: e.target.value })
                }
                placeholder="https://yourproject.com"
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={formData.githubUrl || ""}
                onChange={(e) =>
                  setFormData({ ...formData, githubUrl: e.target.value })
                }
                placeholder="https://github.com/Ratul01921/..."
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                  Client Repository URL
                </label>
                <input
                  type="url"
                  value={formData.clientRepoUrl || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, clientRepoUrl: e.target.value })
                  }
                  placeholder="https://github.com/Ratul01921/...-client"
                  className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                  Server Repository URL
                </label>
                <input
                  type="url"
                  value={formData.serverRepoUrl || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, serverRepoUrl: e.target.value })
                  }
                  placeholder="https://github.com/Ratul01921/...-server"
                  className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                value={formData.displayOrder ?? 1}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    displayOrder: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full px-3.5 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="isFeatured"
                checked={formData.isFeatured ?? false}
                onChange={(e) =>
                  setFormData({ ...formData, isFeatured: e.target.checked })
                }
                className="w-4 h-4 rounded text-cyan-500 bg-slate-900 border-slate-700 focus:ring-cyan-400"
              />
              <label htmlFor="isFeatured" className="text-xs text-slate-200 cursor-pointer">
                Mark as Featured
              </label>
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="isPublished"
                checked={formData.isPublished ?? true}
                onChange={(e) =>
                  setFormData({ ...formData, isPublished: e.target.checked })
                }
                className="w-4 h-4 rounded text-cyan-500 bg-slate-900 border-slate-700 focus:ring-cyan-400"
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
              className="px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 transition disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEditing ? "Update Project" : "Create Project"}</span>
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Bulk Import Projects Modal */}
      <BulkImportProjectsModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        existingProjects={projects}
        onImported={fetchProjects}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Project"
        message="Are you sure you want to delete this project? It will be removed from your portfolio immediately."
      />
    </div>
  );
}
