"use client";

import { useState } from "react";
import {
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
  Loader2,
  Trash2,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Cloud,
} from "lucide-react";
import { toast } from "sonner";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  publicId?: string;
  onChange: (url: string, publicId?: string) => void;
  folder?: "projects" | "profile" | "ai" | "testimonials" | "general";
  placeholder?: string;
  helperText?: string;
}

export default function ImageUploadField({
  label,
  value,
  publicId,
  onChange,
  folder = "general",
  placeholder = "https://... or click Upload Image",
  helperText,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [mode, setMode] = useState<"upload" | "url">("upload");
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side file type validation
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif"];
    if (!validTypes.includes(file.type)) {
      setErrorNotice("Invalid file format. Please select a JPEG, PNG, WebP, SVG, or GIF file.");
      return;
    }

    // Client-side file size validation (4MB max for Vercel serverless compatibility)
    const MAX_SIZE = 4 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setErrorNotice("Image exceeds 4MB size limit. Please choose a smaller image.");
      return;
    }

    setUploading(true);
    setErrorNotice(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : { success: false, message: await res.text() };

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to upload image.");
      }

      onChange(data.url, data.publicId);
      toast.success("Image uploaded to Cloudinary successfully!");
    } catch (err: any) {
      setErrorNotice(err.message || "Upload failed. You can paste an image URL directly.");
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
      // Reset input value so re-selecting same file triggers onChange
      e.target.value = "";
    }
  };

  const handleRemove = async () => {
    if (!value) return;

    // If there is a publicId stored, optionally delete from Cloudinary
    if (publicId) {
      setRemoving(true);
      try {
        await fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicId }),
        });
      } catch (err) {
        console.warn("Cloudinary delete warning:", err);
      } finally {
        setRemoving(false);
      }
    }

    onChange("", "");
    setErrorNotice(null);
    toast.info("Image removed");
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
          {label}
        </label>
        <div className="flex items-center gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={`px-2 py-0.5 rounded transition ${
              mode === "upload"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            File Upload
          </button>
          <span className="text-slate-600">&bull;</span>
          <button
            type="button"
            onClick={() => setMode("url")}
            className={`px-2 py-0.5 rounded transition ${
              mode === "url"
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            Direct URL
          </button>
        </div>
      </div>

      {/* Upload or Direct URL Box */}
      {mode === "upload" ? (
        <div className="relative">
          <label className="relative flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-700 hover:border-cyan-500/50 rounded-xl bg-[#0a0f1d]/60 hover:bg-[#0a0f1d] cursor-pointer transition-all group">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif"
              disabled={uploading}
              onChange={handleFileUpload}
              className="hidden"
            />
            {uploading ? (
              <div className="flex items-center gap-2 text-cyan-400 text-xs py-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Uploading image to Cloudinary...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center py-1">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Cloud className="w-5 h-5" />
                </div>
                <p className="text-xs font-medium text-slate-200">
                  Click to select an image from your computer
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  PNG, JPG, WebP, or SVG up to 4MB (optimized on Cloudinary)
                </p>
              </div>
            )}
          </label>
        </div>
      ) : (
        <div className="relative">
          <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value, "")}
            placeholder={placeholder}
            className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 transition"
          />
        </div>
      )}

      {/* Error Notice */}
      {errorNotice && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <span>{errorNotice}</span>
        </div>
      )}

      {/* Helper text */}
      {helperText && !errorNotice && (
        <p className="text-[11px] text-slate-500">{helperText}</p>
      )}

      {/* Image Preview & Actions */}
      {value && (
        <div className="p-3 rounded-xl bg-[#090d18] border border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-16 h-12 rounded-lg overflow-hidden border border-slate-700 bg-slate-900 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">Image Ready</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono truncate max-w-[240px] sm:max-w-xs mt-0.5">
                {value}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium cursor-pointer transition flex items-center gap-1">
              <RefreshCw className="w-3 h-3 text-cyan-400" />
              <span className="hidden sm:inline">Replace</span>
              <input
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <button
              type="button"
              disabled={removing}
              onClick={handleRemove}
              className="px-2.5 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium transition flex items-center gap-1 cursor-pointer"
              title="Remove Image"
            >
              {removing ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Trash2 className="w-3 h-3" />
              )}
              <span className="hidden sm:inline">Remove</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
