"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquare,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/shared/Icons";
import { IWebsiteSettings } from "@/types";
import { toast } from "sonner";

interface ContactSectionProps {
  settings?: Partial<IWebsiteSettings>;
}

export default function ContactSection({ settings }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const contactEmail = settings?.email || "shahriarratul84@gmail.com";
  const phone = settings?.phone?.trim() || "";
  const location = settings?.location || "Dhaka, Bangladesh";
  const githubUrl = settings?.githubUrl || "https://github.com/Ratul01921";
  const linkedinUrl = settings?.linkedinUrl || "https://bd.linkedin.com/in/shahriarratul";
  const availabilityText =
    settings?.availabilityStatusText || "Available for new projects & opportunities";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to submit message");
      }

      setSuccess("Thank you! Your message has been received. I will get back to you shortly.");
      toast.success("Message sent successfully!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again or email me directly.";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 bg-grid-pattern overflow-hidden">
      <div className="max-w-7xl w-full mx-auto space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Channel</span>
          </div>
          <h2 className="fluid-h2 font-extrabold text-white tracking-tight">
            Let&apos;s Build <span className="text-gradient-cyan">Something Exceptional</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Have a custom Shopify store, full-stack web application, or AI workflow inquiry? Reach out and let&apos;s start the conversation.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glow-card rounded-2xl sm:rounded-3xl p-7 sm:p-8 border border-slate-800 space-y-6 shadow-xl">
              <h3 className="text-xl font-bold text-white tracking-tight">Direct Contact Details</h3>

              {/* Status Badge */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-emerald-300">
                  {availabilityText}
                </span>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${contactEmail}`}
                  className="p-4 rounded-2xl bg-[#090e1c] border border-slate-800 hover:border-cyan-500/40 transition flex items-center gap-3.5 group shadow-sm"
                >
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-105 transition">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Direct Email</p>
                    <p className="text-sm sm:text-base font-semibold text-slate-100 group-hover:text-cyan-300 transition">
                      {contactEmail}
                    </p>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-[#090e1c] border border-slate-800 flex items-center gap-3.5 shadow-sm">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Primary Location</p>
                    <p className="text-sm sm:text-base font-semibold text-slate-100">
                      {location}
                    </p>
                  </div>
                </div>

                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="p-4 rounded-2xl bg-[#090e1c] border border-slate-800 hover:border-cyan-500/40 transition flex items-center gap-3.5 group shadow-sm"
                  >
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 group-hover:scale-105 transition">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Phone / WhatsApp</p>
                      <p className="text-sm sm:text-base font-semibold text-slate-100 group-hover:text-cyan-300 transition">
                        {phone}
                      </p>
                    </div>
                  </a>
                )}

                <div className="p-4 rounded-2xl bg-[#090e1c] border border-slate-800 flex items-center gap-3.5 shadow-sm">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Response SLA</p>
                    <p className="text-sm sm:text-base font-semibold text-slate-100">
                      Typically responds within 24 hours
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-5 border-t border-slate-800/80 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Connect on Social Platforms
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-[#090e1c] border border-slate-800 hover:border-cyan-500/40 text-slate-200 hover:text-cyan-300 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition hover:scale-[1.02]"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Profile</span>
                  </a>

                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-[#090e1c] border border-slate-800 hover:border-blue-500/40 text-slate-200 hover:text-blue-300 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition hover:scale-[1.02]"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glow-card rounded-2xl sm:rounded-3xl p-7 sm:p-9 border border-cyan-500/25 shadow-2xl space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5 tracking-tight">
                  <MessageSquare className="w-6 h-6 text-cyan-400" />
                  <span>Send a Message</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
                  Have an inquiry or project spec? Leave your message below and it will route directly to my inbox.
                </p>
              </div>

              {success && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2.5 animate-in fade-in"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center gap-2.5 animate-in fade-in"
                >
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3 bg-[#080d1a] border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                    >
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 bg-[#080d1a] border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                  >
                    Subject / Project Scope
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Shopify Storefront Customization or Next.js Web App"
                    className="w-full px-4 py-3 bg-[#080d1a] border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project goals, timeline, deliverables, or questions..."
                    className="w-full px-4 py-3 bg-[#080d1a] border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl shadow-cyan-500/25 transition disabled:opacity-50 cursor-pointer group hover:scale-[1.01] active:scale-[0.99]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Direct Inquiry</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
