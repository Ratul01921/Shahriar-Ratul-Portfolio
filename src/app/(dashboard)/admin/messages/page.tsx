"use client";

import { useEffect, useState } from "react";
import {
  MessageSquare,
  Mail,
  Trash2,
  CheckCircle,
  Eye,
  Search,
  Calendar,
  Reply,
  Loader2,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/admin/Modal";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { IContactMessage } from "@/types";
import { formatDate } from "@/lib/utils";

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState<IContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [search, setSearch] = useState("");

  // Viewing message modal
  const [activeMessage, setActiveMessage] = useState<IContactMessage | null>(null);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams();
      if (filter !== "all") query.set("filter", filter);
      if (search) query.set("search", search);

      const res = await fetch(`/api/messages?${query.toString()}`);
      const data = await res.json();
      if (data.success) {
        setMessages(data.messages || []);
      }
    } catch (err) {
      toast.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [filter, search]);

  const toggleReadStatus = async (msg: IContactMessage, newStatus: boolean) => {
    try {
      const res = await fetch("/api/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: msg._id, isRead: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(newStatus ? "Marked as read" : "Marked as unread");
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? { ...m, isRead: newStatus } : m))
        );
        if (activeMessage && activeMessage._id === msg._id) {
          setActiveMessage({ ...activeMessage, isRead: newStatus });
        }
      }
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleOpenMessage = (msg: IContactMessage) => {
    setActiveMessage(msg);
    if (!msg.isRead) {
      toggleReadStatus(msg, true);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/messages/${deleteId}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to delete message");
      }

      toast.success("Message deleted");
      if (activeMessage && activeMessage._id === deleteId) {
        setActiveMessage(null);
      }
      setDeleteId(null);
      fetchMessages();
    } catch (err: any) {
      toast.error(err.message || "Error deleting message");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-pink-400" />
            <span>Contact Messages Inbox</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Review client inquiries submitted from your public portfolio contact form.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
              filter === "all"
                ? "bg-pink-600 text-white"
                : "bg-[#0c1222] text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            All Messages
          </button>
          <button
            onClick={() => setFilter("unread")}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
              filter === "unread"
                ? "bg-pink-600 text-white"
                : "bg-[#0c1222] text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            Unread Only
          </button>
          <button
            onClick={() => setFilter("read")}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
              filter === "read"
                ? "bg-pink-600 text-white"
                : "bg-[#0c1222] text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            Read
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search inquiries by sender name, email, or content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#0c1222] border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-pink-400 transition"
        />
      </div>

      {/* Messages List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-pink-400" />
          <span>Loading messages...</span>
        </div>
      ) : messages.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-slate-800 rounded-2xl">
          <Mail className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-sm font-medium text-slate-300">No messages found</p>
          <p className="text-xs text-slate-500 mt-1">
            When visitors send inquiries through your website, they will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              onClick={() => handleOpenMessage(msg)}
              className={`glow-card rounded-2xl p-4 sm:p-5 border transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                !msg.isRead
                  ? "border-pink-500/40 bg-[#0d1428]"
                  : "border-slate-800/80 bg-[#0a0f1d]"
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs ${
                    !msg.isRead
                      ? "bg-gradient-to-tr from-pink-500 to-rose-600 shadow-md shadow-pink-500/20"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {msg.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm truncate ${
                        !msg.isRead ? "font-bold text-white" : "font-medium text-slate-300"
                      }`}
                    >
                      {msg.name}
                    </span>
                    {!msg.isRead && (
                      <span className="w-2 h-2 rounded-full bg-pink-500 shrink-0" />
                    )}
                    <span className="text-xs text-slate-500 truncate hidden md:inline">
                      &lt;{msg.email}&gt;
                    </span>
                  </div>

                  <p className="text-xs font-medium text-slate-300 truncate">
                    {msg.subject || "General Inquiry"}
                  </p>

                  <p className="text-xs text-slate-400 line-clamp-1">
                    {msg.message}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-slate-800/60">
                <span className="text-[11px] text-slate-500">
                  {formatDate(msg.createdAt)}
                </span>

                <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || "Portfolio Inquiry")}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                    title="Reply via Email"
                  >
                    <Reply className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => toggleReadStatus(msg, !msg.isRead)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-pink-300 hover:bg-slate-800 transition cursor-pointer"
                    title={msg.isRead ? "Mark as unread" : "Mark as read"}
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeleteId(msg._id!)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition cursor-pointer"
                    title="Delete Message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Message Reader Modal */}
      {activeMessage && (
        <Modal
          isOpen={Boolean(activeMessage)}
          onClose={() => setActiveMessage(null)}
          title={activeMessage.subject || "Inquiry Details"}
          description={`From: ${activeMessage.name} <${activeMessage.email}>`}
          maxWidth="lg"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0a0f1d] border border-slate-800 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span>Received: {new Date(activeMessage.createdAt || "").toLocaleString()}</span>
              </div>
              <span className={activeMessage.isRead ? "text-emerald-400" : "text-pink-400"}>
                {activeMessage.isRead ? "Read" : "Unread"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#0a0f1d] border border-slate-800/80 text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
              {activeMessage.message}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setDeleteId(activeMessage._id!)}
                className="px-3.5 py-2 rounded-xl text-xs font-medium text-red-400 hover:bg-red-500/10 transition flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveMessage(null)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition"
                >
                  Close
                </button>
                <a
                  href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(activeMessage.subject || "Portfolio Inquiry")}`}
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-400 hover:to-rose-500 text-white shadow-lg shadow-pink-500/20 transition inline-flex items-center gap-2"
                >
                  <Reply className="w-4 h-4" />
                  <span>Reply to {activeMessage.name}</span>
                </a>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Message"
        message="Are you sure you want to permanently delete this message?"
      />
    </div>
  );
}

