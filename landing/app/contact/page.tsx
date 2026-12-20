"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Clock, MapPin, ShieldAlert, Send, CheckCircle2, AlertCircle } from "lucide-react";

const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "mssimran54321@gmail.com";

const SUBJECT_PREFIX = "[AI Context Companion]";

export function formatContactSubject(subject: string): string {
  const trimmedSubject = subject.trim();

  if (trimmedSubject.toLowerCase().startsWith(SUBJECT_PREFIX.toLowerCase())) {
    return trimmedSubject;
  }

  return `${SUBJECT_PREFIX} ${trimmedSubject}`;
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      // Fail closed when Web3Forms key is not configured
      if (!accessKey) {
        setStatus("error");
        setErrorMessage(`Contact form is not configured. Please email us directly at ${SUPPORT_EMAIL}`);
        return;
      }

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: "AI Context Companion Inquiry",
          ...formData,
          subject: formatContactSubject(formData.subject),
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data.message || `Failed to submit form. Please email us directly at ${SUPPORT_EMAIL}`);
      }
    } catch {
      setStatus("error");
      setErrorMessage(`Network error. Please email us directly at ${SUPPORT_EMAIL}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-zinc-900 py-16 px-4 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          Back to AI Context Companion
        </Link>

        <div className="border-b border-stone-200 pb-6 space-y-2">
          <div className="size-10 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center mb-2">
            <Mail className="size-5" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            Contact &amp; Grievance Redressal
          </h1>
          <p className="text-xs text-zinc-500">
            Customer inquiries, business disclosures, and statutory consumer grievance mechanism.
          </p>
        </div>

        {/* 1. Indian E-Commerce Rules Statutory Disclosures */}
        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
            Statutory Business &amp; Entity Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-zinc-900">
                <MapPin className="size-4 text-amber-600" />
                <span>Entity &amp; Principal Address</span>
              </div>
              <p className="text-zinc-600 leading-relaxed">
                <strong>Legal Developer Name:</strong> Simran Gupta<br />
                <strong>Product:</strong> AI Context Companion (SaaS Browser Extension)<br />
                <strong>Principal Geographic Address:</strong> Ghaziabad, Uttar Pradesh, India - 201001<br />
                <strong>Country of Origin &amp; Operation:</strong> India
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-zinc-900">
                <ShieldAlert className="size-4 text-indigo-600" />
                <span>Designated Grievance Officer</span>
              </div>
              <p className="text-zinc-600 leading-relaxed">
                <strong>Officer Name:</strong> Simran Gupta<br />
                <strong>Designation:</strong> Grievance Redressal Officer<br />
                <strong>Email:</strong>{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-amber-700 underline font-semibold">
                  {SUPPORT_EMAIL}
                </a>
              </p>
              <div className="pt-2 border-t border-stone-100 text-[11px] text-zinc-500 space-y-0.5">
                <div>⚡ <strong>Acknowledgment:</strong> Within 48 hours</div>
                <div>⚖️ <strong>Resolution:</strong> Within 1 month (30 days)</div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Customer Support SLA */}
        <div className="p-4 rounded-xl bg-stone-100 border border-stone-200 text-xs text-zinc-700 flex items-start gap-3">
          <Clock className="size-4 text-zinc-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-zinc-900">General Support Response Window:</strong> All regular technical, license, and billing inquiries sent to <a href={`mailto:${SUPPORT_EMAIL}`} className="text-amber-700 underline font-semibold">{SUPPORT_EMAIL}</a> are acknowledged and addressed within <strong>24 to 48 business hours</strong>.
          </div>
        </div>

        {/* 3. Interactive Web3Forms Contact Form */}
        <section className="space-y-4 pt-4 border-t border-stone-200">
          <div>
            <h2 className="text-lg font-bold text-zinc-900">Send Us a Direct Message</h2>
            <p className="text-xs text-zinc-600">
              Submit a support ticket, partnership inquiry, or feature request directly using the form below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-semibold text-zinc-700">Your Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Alex Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-semibold text-zinc-700">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="text-xs font-semibold text-zinc-700">Subject</label>
              <input
                id="contact-subject"
                type="text"
                required
                placeholder="License assistance, Team inquiry, or Bug report"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-semibold text-zinc-700">Message</label>
              <textarea
                id="contact-message"
                required
                rows={4}
                placeholder="Describe your inquiry in detail..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 transition-all resize-y"
              />
            </div>

            {status === "success" && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                <span>Thank you! Your message has been dispatched successfully. We will reply within 24–48 hours.</span>
              </div>
            )}

            {status === "error" && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0 text-rose-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <p className="text-[11px] text-zinc-500">
                Powered by Web3Forms • or email directly to{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-amber-700 underline font-medium">
                  {SUPPORT_EMAIL}
                </a>
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800 transition-all disabled:opacity-50 cursor-pointer shadow-sm"
              >
                {status === "submitting" ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="size-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
