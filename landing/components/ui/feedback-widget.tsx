"use client";

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MessageSquarePlus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const moods = [
  { value: 1, label: 'Awful', mouth: 'M8 16c1-2 7-2 8 0', tone: 'text-rose-500' },
  { value: 2, label: 'Poor', mouth: 'M8.5 15.5c1.2-1 5.8-1 7 0', tone: 'text-orange-500' },
  { value: 3, label: 'Okay', mouth: 'M8.5 15h7', tone: 'text-amber-500' },
  { value: 4, label: 'Good', mouth: 'M8.5 14c1.2 1.6 5.8 1.6 7 0', tone: 'text-lime-600' },
  { value: 5, label: 'Great', mouth: 'M8 13.5c1 3 7 3 8 0z', tone: 'text-emerald-600' },
];

export function FeedbackWidget({
  title = 'How was your experience?',
  description = 'It takes ten seconds and we read every reply.',
  thanks = 'Your feedback goes straight to the creator.',
  onSubmit,
  className,
}: {
  title?: string;
  description?: string;
  thanks?: string;
  onSubmit?: (value: { rating: number; comment: string; name: string }) => Promise<void> | void;
  className?: string;
}) {
  const [mood, setMood] = useState<number | null>(null);
  const [text, setText] = useState('');
  const [name, setName] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (mood !== null && !sent) {
      const t = setTimeout(() => area.current?.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [mood, sent]);

  const picked = moods.find((m) => m.value === mood);

  function reset() {
    setMood(null);
    setText('');
    setName('');
    setSent(false);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mood === null || submitting) return;

    setSubmitting(true);
    setError(null);
    try {
      if (onSubmit) {
        await onSubmit({ rating: mood, comment: text, name });
      } else {
        const res = await fetch('/api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rating: mood, comment: text, name }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data?.error || 'Could not send feedback. Please try again.');
        }
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 text-zinc-900 shadow-xl',
        className,
      )}
    >
      {sent ? (
        <div
          className="py-6 text-center [animation:fwin_400ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:[animation:none]"
          role="status"
        >
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-500 text-white">
            <svg
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-900">Thank you</h2>
          <p className="mt-1 text-sm text-zinc-500">{thanks}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded text-xs text-zinc-500 underline-offset-4 outline-none hover:text-zinc-900 hover:underline focus-visible:ring-2 focus-visible:ring-zinc-400"
          >
            Send more feedback
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2 className="text-balance text-xl font-semibold tracking-tight text-zinc-900">
            {title}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">{description}</p>

          <div role="radiogroup" aria-label="Rating" className="mt-5 flex justify-between gap-1">
            {moods.map((m) => {
              const on = m.value === mood;
              return (
                <button
                  key={m.value}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={m.label}
                  onClick={() => setMood(m.value)}
                  className={cn(
                    'group grid size-12 place-items-center rounded-full border border-stone-200 outline-none transition-[transform,background-color,border-color,color] duration-200 focus-visible:ring-2 focus-visible:ring-zinc-400 active:scale-90 motion-reduce:transition-none cursor-pointer',
                    on
                      ? cn('scale-110 border-current bg-current/10', m.tone)
                      : 'text-zinc-400 hover:-translate-y-0.5 hover:text-zinc-700',
                  )}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9 9.5h.01M15 9.5h.01" strokeWidth="2.4" />
                    <path d={m.mouth} />
                  </svg>
                </button>
              );
            })}
          </div>
          <p
            aria-live="polite"
            className={cn(
              'mt-3 h-5 text-center text-sm font-medium transition-colors',
              picked ? picked.tone : 'text-zinc-400',
            )}
          >
            {picked ? picked.label : ''}
          </p>

          <div
            className={cn(
              'grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
              mood !== null ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
            )}
          >
            <div className="overflow-hidden space-y-2.5">
              <label className="mt-2 block text-sm">
                <span className="sr-only">Your name or handle (optional)</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  tabIndex={mood === null ? -1 : 0}
                  maxLength={80}
                  placeholder="Your name or @handle (optional)"
                  className="w-full rounded-lg border border-stone-200 bg-[#FAFAF8] px-3 py-2 text-sm text-zinc-900 outline-none transition-[border-color,box-shadow] placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-4 focus:ring-zinc-900/5"
                />
              </label>
              <label className="block text-sm">
                <span className="sr-only">Tell us more</span>
                <textarea
                  ref={area}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  rows={3}
                  maxLength={2000}
                  tabIndex={mood === null ? -1 : 0}
                  placeholder="What did you like or what could be better? (optional)"
                  className="w-full resize-none rounded-lg border border-stone-200 bg-[#FAFAF8] px-3 py-2.5 text-sm text-zinc-900 outline-none transition-[border-color,box-shadow] placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-4 focus:ring-zinc-900/5"
                />
              </label>

              {error ? (
                <p role="alert" className="text-xs text-rose-600">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                tabIndex={mood === null ? -1 : 0}
                className="h-10 w-full rounded-lg bg-zinc-900 text-sm font-medium text-white outline-none transition-opacity hover:opacity-90 disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 active:scale-[0.99] cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Send feedback'}
              </button>
            </div>
          </div>
        </form>
      )}
      <style>{`@keyframes fwin{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

export function FeedbackDialog() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 shadow-xs hover:bg-stone-50 hover:border-stone-300 transition-colors cursor-pointer"
      >
        <MessageSquarePlus className="size-3.5 text-zinc-600" />
        Share your feedback
      </button>

      {mounted && open
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Share your feedback"
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div
                className="fixed inset-0 bg-black/45 backdrop-blur-xs"
                onClick={() => setOpen(false)}
                aria-hidden="true"
              />
              <div className="relative z-10 w-full max-w-md">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close feedback dialog"
                  className="absolute right-3.5 top-3.5 z-20 rounded-full p-1.5 text-zinc-400 hover:bg-stone-100 hover:text-zinc-700 transition-colors cursor-pointer"
                >
                  <X className="size-4" />
                </button>
                <FeedbackWidget />
                <div className="mt-2.5 text-center">
                  <a
                    href="https://chromewebstore.google.com/detail/ai-context-companion/dchpdeefnchcehnjjeggbamkmehhmahp/reviews"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-white/90 hover:text-white underline underline-offset-4"
                  >
                    Want to post publicly? Leave a Chrome Web Store review →
                  </a>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
