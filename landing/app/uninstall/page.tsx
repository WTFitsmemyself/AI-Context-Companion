"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getChromeStoreUrl } from "@/lib/chrome-store-url";
import { CheckCircle2, HeartHandshake } from "lucide-react";

const REASONS = [
  "Usage limits didn't match or didn't show",
  "Too many permissions or privacy concern",
  "Missing a feature I needed",
  "UI felt confusing or cluttered",
  "Just trying it out / didn't use it enough",
  "Other",
];

const REINSTALL_URL = getChromeStoreUrl("uninstall");

export default function UninstallPage() {
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) {
      setError("Please pick one option above.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/uninstall-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason, details }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not submit feedback.");
      }
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-zinc-900 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-7 sm:p-9 shadow-sm space-y-6">
        {submitted ? (
          <div className="text-center space-y-4 py-6">
            <div className="size-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="size-6" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900">
              Thank you for telling us
            </h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Your answer goes straight to the developer so we can fix what pushed you away.
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 transition"
            >
              Back to AI Context Companion
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <div className="size-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <HeartHandshake className="size-5" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
                Sorry to see you go
              </h1>
              <p className="text-sm text-zinc-600 leading-relaxed">
                The extension is gone; nothing more to do. If you have 5 seconds, one answer helps us fix what pushed you away. No account or email needed.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <fieldset
                className="space-y-2 min-w-0 border-0 p-0 m-0"
                aria-describedby={error ? "reason-error" : undefined}
              >
                <legend className="sr-only">
                  What is the main reason you are uninstalling AI Context Companion?
                </legend>

                {REASONS.map((item) => (
                  <label
                    key={item}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm cursor-pointer transition ${
                      reason === item
                        ? "border-zinc-900 bg-stone-50 font-semibold text-zinc-900"
                        : "border-stone-200 bg-white text-zinc-700 hover:bg-stone-50/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={item}
                      checked={reason === item}
                      aria-invalid={error ? true : undefined}
                      onChange={() => {
                        setReason(item);
                        setError("");
                      }}
                      className="accent-zinc-900"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </fieldset>

              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-details"
                  className="text-xs font-medium text-zinc-600 block"
                >
                  Anything else you&apos;d like us to fix? (optional)
                </label>
                <textarea
                  id="feedback-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share what broke or what you expected…"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/15 resize-none"
                />
              </div>

              {error && (
                <p
                  id="reason-error"
                  role="alert"
                  className="text-xs text-rose-600 font-medium"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-xs text-zinc-500 leading-snug">
                  Removed mistakenly?{" "}
                  <a
                    href={REINSTALL_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-zinc-800 hover:text-zinc-950 underline underline-offset-2"
                  >
                    Add again to Chrome.
                  </a>
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-zinc-800 transition disabled:opacity-60 cursor-pointer shrink-0"
                >
                  {submitting ? "Sending…" : "Send feedback"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
