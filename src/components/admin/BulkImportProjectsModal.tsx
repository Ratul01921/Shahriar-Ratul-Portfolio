"use client";

import { useState, useRef, useMemo, ChangeEvent } from "react";
import {
  Upload,
  FileJson,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Loader2,
  ExternalLink,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/admin/Modal";
import { IProject } from "@/types";
import {
  BULK_IMPORT_MAX_FILE_BYTES,
  BulkImportEvaluationSummary,
  BulkImportRowEvaluation,
  evaluateBulkImportItems,
  parseBulkProjectJson,
} from "@/lib/projectBulkImport";

interface BulkImportProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingProjects: IProject[];
  onImported: () => void;
}

interface BulkImportApiRecord {
  index: number;
  title: string;
  slug: string;
  reason?: string;
  errors?: string[];
}

interface BulkImportApiResult {
  success: boolean;
  message: string;
  summary: {
    total: number;
    imported: number;
    skipped: number;
    duplicate: number;
    failed: number;
  };
  importedProjects: BulkImportApiRecord[];
  duplicates: BulkImportApiRecord[];
  failed: BulkImportApiRecord[];
}

export default function BulkImportProjectsModal({
  isOpen,
  onClose,
  existingProjects,
  onImported,
}: BulkImportProjectsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [parseError, setParseError] = useState("");
  const [rawItems, setRawItems] = useState<unknown[] | null>(null);
  const [rows, setRows] = useState<BulkImportRowEvaluation[]>([]);
  const [summary, setSummary] = useState<BulkImportEvaluationSummary>({
    total: 0,
    valid: 0,
    invalid: 0,
    duplicate: 0,
  });
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<BulkImportApiResult | null>(
    null
  );

  const existingDbSlugs = useMemo(
    () =>
      new Set(
        existingProjects
          .map((p) => p.slug?.trim().toLowerCase())
          .filter((s): s is string => Boolean(s))
      ),
    [existingProjects]
  );

  const resetState = () => {
    setFileName("");
    setFileSize(0);
    setParseError("");
    setRawItems(null);
    setRows([]);
    setSummary({ total: 0, valid: 0, invalid: 0, duplicate: 0 });
    setImporting(false);
    setImportResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClose = () => {
    if (importing) return;
    resetState();
    onClose();
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportResult(null);
    setParseError("");
    setFileName(file.name);
    setFileSize(file.size);

    if (!file.name.toLowerCase().endsWith(".json") && file.type !== "application/json") {
      setRawItems(null);
      setRows([]);
      setSummary({ total: 0, valid: 0, invalid: 0, duplicate: 0 });
      setParseError("Please select a valid .json file.");
      return;
    }

    if (file.size > BULK_IMPORT_MAX_FILE_BYTES) {
      setRawItems(null);
      setRows([]);
      setSummary({ total: 0, valid: 0, invalid: 0, duplicate: 0 });
      setParseError("JSON file exceeds the 2 MB upload size limit.");
      return;
    }

    try {
      const text = await file.text();
      const parsed = parseBulkProjectJson(text);

      if (parsed.error || !parsed.items) {
        setRawItems(null);
        setRows([]);
        setSummary({ total: 0, valid: 0, invalid: 0, duplicate: 0 });
        setParseError(parsed.error || "Unable to parse JSON file.");
        return;
      }

      const evaluation = evaluateBulkImportItems(parsed.items, existingDbSlugs);
      setRawItems(parsed.items);
      setRows(evaluation.rows);
      setSummary(evaluation.summary);
    } catch {
      setRawItems(null);
      setRows([]);
      setSummary({ total: 0, valid: 0, invalid: 0, duplicate: 0 });
      setParseError("Failed to read the selected file.");
    }
  };

  const handleImport = async () => {
    if (!rawItems || summary.valid === 0 || importing) return;

    setImporting(true);
    setParseError("");

    try {
      const res = await fetch("/api/projects/bulk-import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects: rawItems }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Bulk import failed.");
      }

      const result = data as BulkImportApiResult;
      setImportResult(result);

      if (result.summary.imported > 0) {
        toast.success(result.message);
        onImported();
      } else {
        toast.warning(result.message);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Error during bulk import.";
      setParseError(message);
      toast.error(message);
    } finally {
      setImporting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Import Projects from JSON"
      description="Upload a .json array of project objects to validate, detect duplicate slugs, and import safely as unpublished drafts unless specified."
      maxWidth="3xl"
    >
      <div className="space-y-5">
        {/* File Upload Box (hidden once result summary is displayed) */}
        {!importResult && (
          <div className="space-y-3">
            <div className="rounded-xl border border-dashed border-slate-700 bg-[#0a0f1d] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 shrink-0">
                  <FileJson className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-200">
                    {fileName ? fileName : "Choose a JSON project array (.json)"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {fileName
                      ? `${(fileSize / 1024).toFixed(1)} KB selected`
                      : "Max 100 projects / 2 MB. Existing MongoDB slugs are automatically skipped."}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  disabled={importing}
                  className="hidden"
                  id="bulk-project-json-input"
                />
                <label
                  htmlFor="bulk-project-json-input"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{fileName ? "Change File" : "Select JSON File"}</span>
                </label>

                {fileName && (
                  <button
                    type="button"
                    onClick={resetState}
                    disabled={importing}
                    aria-label="Clear selected file"
                    className="p-2 rounded-xl bg-slate-800/80 hover:bg-rose-500/15 border border-slate-700 hover:border-rose-500/30 text-slate-400 hover:text-rose-300 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {parseError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5"
              >
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{parseError}</span>
              </div>
            )}
          </div>
        )}

        {/* Preview Summary + Table (before import is executed) */}
        {!importResult && rows.length > 0 && (
          <div className="space-y-4">
            {/* Counts Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-[#0a0f1d] border border-slate-800">
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  Total
                </p>
                <p className="text-lg font-bold text-white mt-0.5">
                  {summary.total}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                <p className="text-[11px] uppercase tracking-wider text-emerald-300">
                  Valid
                </p>
                <p className="text-lg font-bold text-emerald-300 mt-0.5">
                  {summary.valid}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <p className="text-[11px] uppercase tracking-wider text-amber-300">
                  Duplicate
                </p>
                <p className="text-lg font-bold text-amber-300 mt-0.5">
                  {summary.duplicate}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25">
                <p className="text-[11px] uppercase tracking-wider text-rose-300">
                  Invalid
                </p>
                <p className="text-lg font-bold text-rose-300 mt-0.5">
                  {summary.invalid}
                </p>
              </div>
            </div>

            {/* Preview Table */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-[#0a0f1d]">
              <div className="overflow-x-auto max-h-[340px]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-[#090e1b] border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400 sticky top-0 z-10">
                    <tr>
                      <th className="py-2.5 px-3 font-medium">Project Title</th>
                      <th className="py-2.5 px-3 font-medium">Slug</th>
                      <th className="py-2.5 px-3 font-medium">Category</th>
                      <th className="py-2.5 px-3 font-medium">Technologies</th>
                      <th className="py-2.5 px-3 font-medium">Live Demo URL</th>
                      <th className="py-2.5 px-3 font-medium">Publish Status</th>
                      <th className="py-2.5 px-3 font-medium">
                        Validation Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {rows.map((row) => (
                      <tr
                        key={`${row.index}-${row.slug || row.title}`}
                        className="hover:bg-slate-900/40 align-top"
                      >
                        <td className="py-2.5 px-3 font-medium text-slate-100 whitespace-nowrap">
                          {row.title}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-300 whitespace-nowrap">
                          {row.slug || (
                            <span className="text-rose-400 italic">missing</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-slate-300 whitespace-nowrap">
                          {row.category || (
                            <span className="text-rose-400 italic">missing</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-slate-300 min-w-[150px]">
                          {row.technologies.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {row.technologies.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-300"
                                >
                                  {t}
                                </span>
                              ))}
                              {row.technologies.length > 3 && (
                                <span className="px-1.5 py-0.5 rounded bg-cyan-950/50 border border-cyan-800/40 text-[10px] font-mono text-cyan-300">
                                  +{row.technologies.length - 3}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-500">—</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {row.liveDemoUrl ? (
                            <a
                              href={row.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 max-w-[160px] truncate"
                              title={row.liveDemoUrl}
                            >
                              <span className="truncate">
                                {row.liveDemoUrl.replace(/^https?:\/\//, "")}
                              </span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          ) : (
                            <span className="text-slate-500">—</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                              row.isPublished
                                ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                                : "bg-slate-800 text-slate-300 border-slate-700"
                            }`}
                          >
                            {row.isPublished ? "Published" : "Draft"}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 min-w-[200px]">
                          {row.status === "valid" ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                              <CheckCircle2 className="w-3 h-3" />
                              Valid
                            </span>
                          ) : row.status === "duplicate" ? (
                            <div className="space-y-1">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                <AlertTriangle className="w-3 h-3" />
                                Duplicate
                              </span>
                              <p className="text-[11px] text-amber-300/90 leading-snug">
                                {row.duplicateReason}
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-rose-500/15 text-rose-300 border border-rose-500/30">
                                <XCircle className="w-3 h-3" />
                                Invalid
                              </span>
                              <ul className="space-y-0.5 text-[11px] text-rose-300/90 list-disc pl-4">
                                {row.errors.map((err, i) => (
                                  <li key={i}>{err}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Import Results View */}
        {importResult && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#0a0f1d] border border-slate-800 space-y-3">
              <p className="text-sm font-semibold text-white">
                {importResult.message}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                  <p className="text-[11px] uppercase tracking-wider text-emerald-300">
                    Imported
                  </p>
                  <p className="text-lg font-bold text-emerald-300 mt-0.5">
                    {importResult.summary.imported}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                  <p className="text-[11px] uppercase tracking-wider text-amber-300">
                    Skipped Duplicates
                  </p>
                  <p className="text-lg font-bold text-amber-300 mt-0.5">
                    {importResult.summary.duplicate}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25">
                  <p className="text-[11px] uppercase tracking-wider text-rose-300">
                    Failed
                  </p>
                  <p className="text-lg font-bold text-rose-300 mt-0.5">
                    {importResult.summary.failed}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Total Processed
                  </p>
                  <p className="text-lg font-bold text-white mt-0.5">
                    {importResult.summary.total}
                  </p>
                </div>
              </div>
            </div>

            {importResult.importedProjects.length > 0 && (
              <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                <p className="text-xs font-semibold text-emerald-300">
                  Successfully Imported ({importResult.importedProjects.length})
                </p>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                  {importResult.importedProjects.map((p) => (
                    <span
                      key={`${p.index}-${p.slug}`}
                      className="px-2 py-1 rounded-lg bg-[#0a0f1d] border border-emerald-500/30 text-[11px] text-slate-200"
                    >
                      {p.title}{" "}
                      <span className="text-slate-400 font-mono">
                        ({p.slug})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {importResult.duplicates.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-2">
                <p className="text-xs font-semibold text-amber-300">
                  Skipped Duplicate Projects ({importResult.duplicates.length})
                </p>
                <ul className="space-y-1 text-xs text-amber-200/90 max-h-32 overflow-y-auto">
                  {importResult.duplicates.map((d) => (
                    <li key={`${d.index}-${d.slug}`}>
                      <span className="font-medium">{d.title}</span>{" "}
                      <span className="font-mono text-amber-300">
                        ({d.slug})
                      </span>
                      : {d.reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {importResult.failed.length > 0 && (
              <div className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-2">
                <p className="text-xs font-semibold text-rose-300">
                  Failed Projects ({importResult.failed.length})
                </p>
                <ul className="space-y-1.5 text-xs text-rose-200/90 max-h-36 overflow-y-auto">
                  {importResult.failed.map((f) => (
                    <li key={`${f.index}-${f.title}`}>
                      <span className="font-medium">{f.title}</span>
                      {f.slug ? (
                        <span className="font-mono text-rose-300">
                          {" "}
                          ({f.slug})
                        </span>
                      ) : null}
                      : {(f.errors || []).join(" ")}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
          {!importResult ? (
            <>
              <button
                type="button"
                onClick={handleClose}
                disabled={importing}
                className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImport}
                disabled={importing || summary.valid === 0}
                className="px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
              >
                {importing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Importing...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>
                      Import {summary.valid > 0 ? `${summary.valid} ` : ""}
                      Valid Project{summary.valid === 1 ? "" : "s"}
                    </span>
                  </>
                )}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={resetState}
                className="px-4 py-2.5 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
              >
                Import Another File
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-xl text-xs font-medium bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 transition cursor-pointer"
              >
                Done
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
