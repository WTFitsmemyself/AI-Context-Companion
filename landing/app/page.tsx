"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Gauge,
  Cpu,
  Layers,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Lock,
  EyeOff,
  CheckCircle2,
  Terminal,
  FileCode,
  Laptop,
  Check,
  Copy,
  ExternalLink,
  Heart,
  QrCode,
} from "lucide-react";

function GitHubIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

import IntroAnimation from "@/components/ui/scroll-morph-hero";
import ScatteredAbout from "@/components/ui/scattered-about";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { SUPPORT_CONFIG, getVisibleSupportButtons } from "@/lib/support";
import { getChromeStoreUrl } from "@/lib/chrome-store-url";
import SupportCheckout from "@/components/SupportCheckout";
const Compare = dynamic(() => import("@/components/ui/compare").then((m) => m.Compare), { ssr: false });
const Testimonials3D = dynamic(() => import("@/components/ui/3d-testimonials"), { ssr: false });
const DotMatrixFeatureAccordion = dynamic(() => import("@/components/ui/dot-matrix-feature-accordion"), { ssr: false });
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import TechText from "@/components/ui/TechText";

// SVG Data URIs for the Compare component
const rawMessySvg = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="#18181b">
  <rect width="800" height="600" rx="20" fill="#18181b"/>
  <rect x="20" y="20" width="760" height="44" rx="8" fill="#27272a"/>
  <circle cx="45" cy="42" r="6" fill="#ef4444"/>
  <circle cx="65" cy="42" r="6" fill="#eab308"/>
  <circle cx="85" cy="42" r="6" fill="#22c55e"/>
  <text x="110" y="48" fill="#d4d4d8" font-family="monospace" font-size="16" font-weight="bold">Raw Chat Dump — 42 Messages (9,410 Tokens)</text>
  
  <rect x="30" y="80" width="740" height="80" rx="8" fill="#27272a" opacity="0.6"/>
  <text x="45" y="110" fill="#f87171" font-family="monospace" font-size="15" font-weight="bold">[LEAKED API KEY] Authorization: Bearer sk-proj-9923849...</text>
  <text x="45" y="140" fill="#a1a1aa" font-family="monospace" font-size="14">User: "Try running this curl command with the prod secret key..."</text>

  <rect x="30" y="175" width="740" height="100" rx="8" fill="#27272a" opacity="0.6"/>
  <text x="45" y="205" fill="#d4d4d8" font-family="monospace" font-size="15">Assistant: "Sorry, that threw TypeError in bundle.js:4192"</text>
  <text x="45" y="233" fill="#a1a1aa" font-family="monospace" font-size="14">&gt;&gt; Repeated stack trace (2,400 wasted tokens) &lt;&lt;</text>
  <text x="45" y="260" fill="#a1a1aa" font-family="monospace" font-size="14">Attempt 1: FAILED • Attempt 2: FAILED • Context full</text>

  <rect x="30" y="290" width="740" height="165" rx="8" fill="#27272a" opacity="0.4"/>
  <text x="45" y="325" fill="#f87171" font-family="monospace" font-size="15" font-weight="bold">9,410 Tokens Used • Claude 5h Limit Reached</text>
  <text x="45" y="360" fill="#a1a1aa" font-family="monospace" font-size="14">Pasting this whole dump into ChatGPT confuses it with</text>
  <text x="45" y="385" fill="#a1a1aa" font-family="monospace" font-size="14">outdated failed fixes and requires manual secret scrubbing.</text>
  
  <rect x="30" y="470" width="740" height="95" rx="8" fill="#3f1c1c"/>
  <text x="45" y="508" fill="#fca5a5" font-family="monospace" font-size="16" font-weight="bold">Hallucination Risk: HIGH • Secret Exposure: CRITICAL</text>
  <text x="45" y="542" fill="#f87171" font-family="monospace" font-size="15">Token cost: ~$0.14 per turn | Cluttered engineering context</text>
</svg>
`)}`;

const cleanCapsuleSvg = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" fill="#fafaf8">
  <rect width="800" height="600" rx="20" fill="#fafaf8"/>
  <rect x="20" y="20" width="760" height="44" rx="8" fill="#f4f4f5"/>
  <rect x="35" y="33" width="18" height="18" rx="4" fill="#18181b"/>
  <text x="62" y="48" fill="#18181b" font-family="system-ui" font-size="16" font-weight="bold">AI Context Capsule (280 Tokens • 97% Saved)</text>
  <rect x="615" y="29" width="150" height="26" rx="13" fill="#dcfce7"/>
  <text x="632" y="47" fill="#15803d" font-family="system-ui" font-size="13" font-weight="bold">100% SANITIZED</text>

  <rect x="30" y="80" width="740" height="90" rx="10" fill="#ffffff" stroke="#e4e4e7" stroke-width="1.5"/>
  <text x="50" y="113" fill="#18181b" font-family="system-ui" font-size="17" font-weight="bold">Primary Objective &amp; Architecture</text>
  <text x="50" y="145" fill="#52525b" font-family="system-ui" font-size="15">Migrate auth session handling from localStorage to HTTP-only cookies.</text>

  <rect x="30" y="185" width="740" height="100" rx="10" fill="#ffffff" stroke="#e4e4e7" stroke-width="1.5"/>
  <text x="50" y="218" fill="#18181b" font-family="system-ui" font-size="17" font-weight="bold">Attempted Fixes &amp; Outcomes</text>
  <text x="50" y="246" fill="#52525b" font-family="system-ui" font-size="15">1. Custom middleware proxy: Failed with CORS redirect loop.</text>
  <text x="50" y="271" fill="#15803d" font-family="system-ui" font-size="15" font-weight="600">2. Route Handler + Server Action: SUCCESS (&lt;12ms).</text>

  <rect x="30" y="300" width="740" height="130" rx="10" fill="#ffffff" stroke="#e4e4e7" stroke-width="1.5"/>
  <text x="50" y="332" fill="#18181b" font-family="system-ui" font-size="17" font-weight="bold">Redacted Secrets &amp; Current Code</text>
  <text x="50" y="362" fill="#0284c7" font-family="monospace" font-size="15">Authorization: Bearer [REDACTED_API_KEY] (Scrubbed)</text>
  <rect x="50" y="376" width="700" height="42" rx="6" fill="#f4f4f5"/>
  <text x="65" y="403" fill="#18181b" font-family="monospace" font-size="14">export async function authSession() { return cookies().get('sb-auth') }</text>

  <rect x="30" y="445" width="740" height="120" rx="10" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.5"/>
  <text x="50" y="482" fill="#166534" font-family="system-ui" font-size="17" font-weight="bold">Ready for 1-Click Injection</text>
  <text x="50" y="514" fill="#15803d" font-family="system-ui" font-size="15">Works with: ChatGPT • Claude • Gemini • DeepSeek</text>
  <text x="50" y="542" fill="#166534" font-family="system-ui" font-size="15" font-weight="bold">Instant handoff with zero hallucinations or leaked keys.</text>
</svg>
`)}`;

const audienceImages = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
];

const supportedModels = [
  { name: "Claude 3.7 Sonnet", provider: "Anthropic", tag: "Thinking" },
  { name: "ChatGPT (GPT-4o)", provider: "OpenAI", tag: "Multimodal" },
  { name: "OpenAI o1 & o3-mini", provider: "OpenAI", tag: "Reasoning" },
  { name: "Gemini 2.0 Flash", provider: "Google", tag: "1M Context" },
  { name: "DeepSeek-V3 & R1", provider: "DeepSeek", tag: "Open Weights" },
  { name: "Perplexity Pro", provider: "Perplexity", tag: "Live Search" },
  { name: "Grok 2", provider: "xAI", tag: "Real-time" },
];

const faqs = [
  {
    q: "Does AI Context Companion send my chat history to your servers?",
    a: "No. All extraction, secret redaction, coding-aware handoffs, and local capsule formatting run 100% client-side in your Chrome browser sandbox. No login is required, and no chat data is ever sent to our servers.",
  },
  {
    q: "How does the usage radar accurately predict my Claude 5-hour limit?",
    a: "We use a multi-tier detection architecture: when privileged cookies are accessible, it queries exact session remaining tokens; when DOM limits appear, real-time observers extract the exact reset countdown; and between turns, a calibrated exponentially weighted moving average (EWMA) tracks token velocity with confidence intervals.",
  },
  {
    q: "What makes a Context Capsule better than copying the entire transcript?",
    a: "A raw transcript contains 40+ messages, 8,000+ redundant tokens, failed experiments, and leaked API keys. Feeding that to another AI confuses it. A Context Capsule distills your conversation into ~280 tokens: Core Goal, Attempted Fixes, Architectural Decisions, and Sanitized Code Diffs.",
  },
  {
    q: "Is AI Context Companion free and open-source?",
    a: "Yes. AI Context Companion is 100% free and open-source under the MIT License. You can use, modify, and distribute the software in accordance with the license terms.",
  },
  {
    q: "Do I need an account to use AI Context Companion?",
    a: "No. AI Context Companion requires no account or login. Its features are available without signing in or creating an account.",
  },
  {
    q: "Do I need my own API keys to use AI Context Companion?",
    a: "No. The core features work without API keys. Bring Your Own Key (BYOK) is optional for users who want to connect supported AI providers for background AI synthesis.",
  },
  {
    q: "How can I support AI Context Companion?",
    a: "AI Context Companion is free to use, and support is entirely voluntary. If you find it useful, you can optionally support its continued development through the support options on our website. No contribution is required to access any feature.",
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copyResetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [mobileCompareTab, setMobileCompareTab] = useState<"raw" | "capsule">("capsule");

  const handleCopySnippet = async () => {
    clearTimeout(copyResetTimer.current);
    setCopyStatus("idle");
    try {
      // Throws if the Clipboard API is unavailable or the write is rejected
      await navigator.clipboard.writeText("## AI Context Capsule\n🎯 Goal: Multi-model handoff\n⚡ Tokens: 280\n🔒 Secrets: Redacted");
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    clearTimeout(copyResetTimer.current);
    copyResetTimer.current = setTimeout(() => setCopyStatus("idle"), 2000);
  };

  const CHROME_STORE_URL = getChromeStoreUrl("website");

  return (
    <div className="relative min-h-screen bg-[#FAFAF8] text-zinc-900 selection:bg-amber-100 selection:text-amber-900 font-sans">
      {/* Live Announcement Banner */}
      <div className="bg-emerald-500/10 border-b border-emerald-500/20 text-emerald-950 text-xs py-2 px-4 text-center font-medium flex flex-wrap items-center justify-center gap-2">
        <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>
          <strong>100% Free &amp; Open Source · No Login Required</strong> — AI Context Companion v1.3.0 is live on Chrome Web Store.
        </span>
        <a
          href={CHROME_STORE_URL}
          target="_blank"
          rel="noreferrer"
          className="underline font-bold text-emerald-900 hover:text-emerald-950 inline-flex items-center gap-1"
        >
          Add to Chrome ↗
        </a>
      </div>

      {/* 1. Sticky Glass Navbar */}
      <header className="sticky top-0 z-50 w-full glass-warm border-b border-stone-200/80 transition-all">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/logo.png"
              alt="AI Context Companion"
              width={36}
              height={36}
              className="size-9 rounded-xl object-contain shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-zinc-900 flex items-center gap-1.5">
                AI Context Companion
                <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-stone-200/70 text-zinc-700">
                  v1.3.0
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  100% Free
                </span>
              </span>
              <span className="text-[11px] text-zinc-500 font-medium">No Login Required · Local-First</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-zinc-600">
            <a href="#features" className="hover:text-zinc-900 transition-colors">Features</a>
            <a href="#compare" className="hover:text-zinc-900 transition-colors">Compare</a>
            <a href="#how-we-are-different" className="hover:text-zinc-900 transition-colors">How We Are Different</a>
            <a href="#security" className="hover:text-zinc-900 transition-colors">Local Privacy</a>
            <a href="#support" className="hover:text-zinc-900 transition-colors">Free &amp; Support</a>
            <a href="#faq" className="hover:text-zinc-900 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SUPPORT_CONFIG.GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 hover:bg-stone-50 transition-all"
            >
              <GitHubIcon className="size-3.5" />
              GitHub
            </a>
            <a
              href={CHROME_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-zinc-800 transition-all cursor-pointer"
            >
              Add to Chrome
              <ExternalLink className="size-3 opacity-70" />
            </a>
          </div>
        </div>
      </header>

      {/* 2. Hero Section: ScrollMorphHero (3D Morphing Cards on Desktop, Clean Hero on Mobile) */}
      <section className="relative w-full md:h-[720px] overflow-hidden border-b border-stone-200/80">
        <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-2 rounded-full bg-white/90 backdrop-blur border border-emerald-200 px-3.5 py-1 text-[11px] font-bold text-emerald-800 shadow-sm">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          100% Free Forever · No Login Required · Open Source
        </div>
        <IntroAnimation />
      </section>

      {/* 3. Supported AI Models Marquee */}
      <section className="py-8 bg-stone-50/70 border-b border-stone-200/80 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 mb-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Seamless 1-Click Handoffs Across Frontier Providers
          </p>
        </div>
        <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="flex shrink-0 animate-marquee gap-8 py-2">
            {supportedModels.concat(supportedModels).map((model, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-stone-200 shadow-sm shrink-0"
              >
                <div className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-zinc-900">{model.name}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-stone-100 text-zinc-600 font-medium">
                  {model.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "Who We Are For" Parallax Section */}
      <section id="who-its-for" className="relative border-b border-stone-200/80">
        <ScatteredAbout
          title="Built for developers, engineers, and everyday AI power users."
          body="Built for developers, engineers, and power users who jump between Claude, ChatGPT, Gemini, and DeepSeek without losing context or hitting blind rate limits. If your daily workflow lives across multiple AI models, Context Companion keeps your context intact, private, and uninterrupted."
          cta={{ label: "View Use Cases", href: "#compare" }}
          images={audienceImages}
        />
      </section>

      {/* 5. The Problem vs. Solution Breakdown */}
      <section className="py-20 px-4 max-w-6xl mx-auto border-b border-stone-200/80">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200 mb-1">
            Why Raw Copy-Pasting Breaks
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-zinc-900">
            Raw Transcripts vs. Context Capsules
          </h2>
          <p className="text-zinc-600 text-sm max-w-xl mx-auto">
            Passing 40 chat turns into another model consumes 9,000+ tokens and causes prompt drift. Context Capsules compress context by 97%.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Problem */}
          <div className="rounded-2xl border border-rose-200 bg-rose-50/30 p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-100 px-2.5 py-1 rounded-md">
                  Raw Chat Copy
                </span>
                <span className="text-xs font-mono text-rose-600">~9,400 Tokens Consumed</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-3">Bloated, Leaky &amp; Confusing</h3>
              <ul className="space-y-3 text-xs text-zinc-700">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold shrink-0">✕</span>
                  <span><strong>Accidental Secret Leaks:</strong> API keys, bearer auth headers, and production tokens get copied verbatim.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold shrink-0">✕</span>
                  <span><strong>Hallucination Loops:</strong> Target model gets anchored to early failed attempts and repeats old mistakes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold shrink-0">✕</span>
                  <span><strong>Heavy Token Tax:</strong> Wastes budget on conversational filler, pleasantries, and redundant stack traces.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-rose-200/60 font-mono text-[11px] text-rose-800 bg-rose-100/40 p-3 rounded-lg">
              Result: 5-minute manual edit or broken handoff.
            </div>
          </div>

          {/* Solution */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/30 p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md">
                  Context Capsule
                </span>
                <span className="text-xs font-mono text-emerald-700 font-semibold">~280 Tokens (97% Saved)</span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-3">Structured, Redacted &amp; Instant</h3>
              <ul className="space-y-3 text-xs text-zinc-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0">✓</span>
                  <span><strong>Client-Side Sanitizer:</strong> Automatically redacts OpenAI/Anthropic keys, GitHub tokens, and auth headers.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0">✓</span>
                  <span><strong>Distilled Mental Model:</strong> Extracts Primary Objective, Proven Fixes, and Current Working Implementation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold shrink-0">✓</span>
                  <span><strong>1-Click Injection:</strong> Injects directly into ChatGPT, Gemini, or Claude without context bloat.</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-emerald-200/60 font-mono text-[11px] text-emerald-900 bg-emerald-100/50 p-3 rounded-lg flex items-center justify-between">
              <span>Result: Seamless continuation in &lt;1 second.</span>
              <button
                onClick={handleCopySnippet}
                className="inline-flex items-center gap-1 text-[10px] font-bold bg-white px-2 py-0.5 rounded border border-emerald-300 text-emerald-800 hover:bg-emerald-50"
              >
                {copyStatus === "copied" ? <Check className="size-3" /> : <Copy className="size-3" />}
                <span aria-live="polite">
                  {copyStatus === "copied" ? "Copied" : copyStatus === "failed" ? "Copy failed, retry" : "Copy Sample"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Core Features Bento Grid */}
      <section id="features" className="py-20 px-4 max-w-6xl mx-auto border-b border-stone-200/80">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 text-zinc-800 border border-stone-200 mb-1">
            Built for Daily AI Workflows
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-zinc-900">
            Core Features
          </h2>
          <p className="text-zinc-600 text-sm max-w-xl mx-auto">
            Stop copy-pasting 40 messages into a new chat or getting blindsided by session limits.
          </p>
        </div>

        <BentoGrid>
          {/* Card 1: Floating In-Chat Quick Handoff Pill */}
          <BentoCard
            name="In-Chat Floating Bar"
            description="A compact bar inside Claude, ChatGPT, Gemini, and DeepSeek. Rewrite your prompt in place with 1-click Undo or copy a Context Capsule without opening the popup."
            Icon={Zap}
            className="md:col-span-2"
            cta="See Live Capsule"
            href="#compare"
            background={
              <div className="w-full max-w-sm rounded-xl border border-stone-200/90 bg-stone-50/70 p-3.5 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-zinc-500">Claude 3.7 Sonnet (Active)</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                    Bar Mounted
                  </span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-900 text-white text-xs font-semibold shadow-xs">
                  <Zap className="size-3.5 text-amber-400 fill-amber-400" />
                  <span>Quick Handoff → ChatGPT</span>
                  <span className="ml-auto text-[10px] opacity-75 font-mono">Alt + H</span>
                </div>
              </div>
            }
          />

          {/* Card 2: Claude & AI Usage Radar */}
          <BentoCard
            name="Claude & AI Usage Radar"
            description="See your 5-hour and weekly Claude limits before you get blocked—using your authenticated session or the optional Free-plan reply reader, plus 0% reset alerts."
            Icon={Gauge}
            className="md:col-span-1"
            cta="How Limits Work"
            href="#how-we-are-different"
            background={
              <div className="w-full max-w-xs rounded-xl border border-stone-200/90 bg-stone-50/70 p-3.5 shadow-xs space-y-2.5">
                <div className="flex justify-between items-center text-[11px] font-bold text-zinc-700">
                  <span>Claude 5h Session</span>
                  <span className="text-amber-700 font-mono">Resets in 1h 42m</span>
                </div>
                <div className="w-full h-2 rounded-full bg-stone-200/70 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full w-[72%]" />
                </div>
                <div className="text-[10px] text-zinc-500 font-mono flex items-center justify-between">
                  <span>As of last reply</span>
                  <span>72% used</span>
                </div>
              </div>
            }
          />

          {/* Card 3: Bring Your Own Key (BYOK) */}
          <BentoCard
            name="Bring Your Own Key (BYOK)"
            description="Use your own Groq, Gemini, Claude, or OpenAI key for prompt rewrites and summaries. Requests go straight from your browser to the provider—never through our server."
            Icon={Cpu}
            className="md:col-span-1"
            cta="View BYOK Security"
            href="#security"
            background={
              <div className="w-full max-w-xs rounded-xl border border-stone-200/90 bg-stone-50/70 p-4 shadow-xs space-y-2 text-center">
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-zinc-900">
                  <Cpu className="size-4 text-indigo-600" />
                  <span>Direct Client Dispatch</span>
                </div>
                <p className="text-[10px] text-zinc-500 leading-normal">Zero intermediate proxies. Keys never touch our backend.</p>
              </div>
            }
          />

          {/* Card 4: Modular Capsule Content Toggles */}
          <BentoCard
            name="Modular Capsule Toggles"
            description="Fine-tune what gets preserved before sending: Goal, Tried Solutions, Decisions, Code Diffs, and Custom Instructions. Full granular control."
            Icon={Layers}
            className="md:col-span-2"
            cta="Compare Output"
            href="#compare"
            background={
              <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
                {[
                  { label: "Core Goal", on: true },
                  { label: "Attempted Fixes", on: true },
                  { label: "Architectural Choices", on: true },
                  { label: "Working Code Diff", on: true },
                  { label: "Full Error Log", on: false },
                  { label: "Environment Specs", on: true },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-lg bg-stone-50/80 border border-stone-200/80 shadow-2xs text-[11px]"
                  >
                    <span className="font-medium text-zinc-800">{item.label}</span>
                    <span className={item.on ? "text-emerald-700 font-bold" : "text-stone-400 font-medium"}>
                      {item.on ? "ON" : "OFF"}
                    </span>
                  </div>
                ))}
              </div>
            }
          />
        </BentoGrid>
      </section>

      {/* 7. Live Interactive Playground: Compare + Sparkles */}
      <section id="compare" className="py-20 px-4 max-w-6xl mx-auto border-b border-stone-200/80">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 mb-1">
            <Sparkles className="size-3.5 text-indigo-600" />
            Interactive Live Comparison Slider
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-zinc-900">
            Slide Between Raw Dump &amp; Context Capsule
          </h2>
          <p className="text-zinc-600 text-sm max-w-xl mx-auto">
            Hover or drag the slider handle below to see how our engine transforms bloated, risky chat dumps into clean, secret-redacted Context Capsules.
          </p>
        </div>

        {/* Mobile (< 640px): Crisp, readable interactive Before/After switcher */}
        <div className="sm:hidden space-y-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-stone-200/70 border border-stone-300/70">
            <button
              type="button"
              onClick={() => setMobileCompareTab("raw")}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                mobileCompareTab === "raw"
                  ? "bg-zinc-900 text-rose-300 shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Raw Dump (9,410 tok)
            </button>
            <button
              type="button"
              onClick={() => setMobileCompareTab("capsule")}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                mobileCompareTab === "capsule"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Capsule (280 tok)
            </button>
          </div>

          {mobileCompareTab === "raw" ? (
            <div className="rounded-2xl bg-zinc-900 text-zinc-100 p-4 border border-zinc-800 shadow-md space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-400">Raw Chat Dump — 42 Messages</span>
                <span className="text-rose-400 font-bold">9,410 Tokens</span>
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-800/70 text-rose-400 break-all">
                [LEAKED API KEY] Authorization: Bearer sk-proj-992384918...
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-800/50 text-zinc-400 space-y-1">
                <p>Assistant: Unhandled TypeError in bundle.js:4192</p>
                <p className="text-zinc-500">&gt;&gt; Repeated stack trace (2,400 wasted tokens)</p>
              </div>
              <div className="p-2.5 rounded-lg bg-rose-950/60 border border-rose-800/50 text-rose-300 font-semibold">
                ❌ Hallucination Risk: HIGH • Secret Exposure: CRITICAL
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FAFAF8] text-zinc-900 p-4 border border-stone-300 shadow-md space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                <span className="font-bold">AI Context Capsule (280 Tokens)</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  100% SANITIZED
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-stone-200 space-y-1">
                <p className="font-bold text-zinc-900">Primary Objective</p>
                <p className="text-zinc-600 leading-relaxed">
                  Migrate auth session handling from localStorage to HTTP-only cookies with Next.js 14 App Router.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-stone-200 space-y-1">
                <p className="font-bold text-zinc-900">Redacted Secrets</p>
                <p className="font-mono text-sky-700 break-all">
                  Authorization: Bearer [REDACTED_API_KEY]
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold">
                Ready for 1-Click Injection across ChatGPT, Claude &amp; Gemini
              </div>
            </div>
          )}
        </div>

        {/* Tablet & Desktop (sm+): Interactive Hover/Drag Compare Slider */}
        <div className="hidden sm:flex justify-center">
          <div className="p-3 md:p-5 rounded-3xl bg-stone-100 border border-stone-300/80 shadow-lg">
            <Compare
              firstImage={rawMessySvg}
              secondImage={cleanCapsuleSvg}
              className="w-[540px] h-[400px] md:w-[760px] md:h-[520px] rounded-2xl shadow-inner border border-stone-200"
              slideMode="hover"
              initialSliderPercentage={50}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-6 text-xs text-zinc-500 font-medium text-center">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-rose-500" />
            Left: Raw Bloated Dump (Leaked Secrets)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-500" />
            Right: Sanitized Context Capsule (280 Tokens)
          </span>
        </div>
      </section>

      {/* 8. Security & 100% Local Privacy Breakdown */}
      <section id="security" className="py-20 px-4 max-w-6xl mx-auto border-b border-stone-200/80">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 md:p-12 shadow-sm">
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-12">
            <div className="size-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-xs">
              <ShieldCheck className="size-6 text-emerald-700" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900">
              100% Local Privacy. Zero Remote Telemetry.
            </h2>
            <p className="text-zinc-600 text-sm leading-relaxed">
              We believe your prompts, work, and data are trade secrets. AI Context Companion is architected from day one so your data never leaves your browser sandbox.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-stone-200 bg-stone-50/50 space-y-3">
              <div className="size-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-zinc-800">
                <Lock className="size-4" />
              </div>
              <h3 className="text-base font-bold text-zinc-900">Local Sandbox Execution</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Context extraction, parsing, and markdown synthesis run entirely within the Chrome extension background service worker. Zero third-party analytics scripts.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-stone-200 bg-stone-50/50 space-y-3">
              <div className="size-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-zinc-800">
                <EyeOff className="size-4" />
              </div>
              <h3 className="text-base font-bold text-zinc-900">Automatic Secret Redaction</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Deterministic regex engines scrub OpenAI API keys, GitHub personal access tokens, AWS keys, and Bearer authorization tokens before capsules are generated.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-stone-200 bg-stone-50/50 space-y-3">
              <div className="size-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center text-zinc-800">
                <CheckCircle2 className="size-4" />
              </div>
              <h3 className="text-base font-bold text-zinc-900">No Account Required</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                The Starter tier requires no login, no email, and no credit card. Install the extension and start preserving your context immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 3D Perspective Marquee Testimonials */}
      <section className="py-20 px-4 max-w-6xl mx-auto border-b border-stone-200/80">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 text-zinc-800 border border-stone-200 mb-1">
            Loved By AI Power Users &amp; Builders
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-zinc-900">
            What People Are Saying
          </h2>
          <p className="text-zinc-600 text-sm max-w-xl mx-auto">
            Developers and builders using AI Context Companion across Claude, ChatGPT, and Gemini every day.
          </p>
        </div>

        <Testimonials3D />
      </section>

      {/* 10. How We Are Different (Transparent & Honest Comparison) */}
      <section id="how-we-are-different" className="py-20 px-4 max-w-6xl mx-auto border-b border-stone-200/80">
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 text-zinc-800 border border-stone-200 mb-1">
            <Sparkles className="size-3.5 text-amber-700" />
            Transparent Comparison
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-zinc-900">
            How We Are Different
          </h2>
          <p className="text-zinc-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Other tools move your chat, track your limit, or hide your keys. <br className="hidden sm:inline" />
            <strong className="text-zinc-900">Context Companion does all three, in one click.</strong>
          </p>
        </div>

        {/* Interactive Dot-Matrix Feature Accordion */}
        <div className="mb-14">
          <DotMatrixFeatureAccordion
            className="px-0 py-4 bg-transparent"
            heading={
              <>
                Three critical jobs.
                <br />
                <span className="text-zinc-400">One seamless companion.</span>
              </>
            }
          />
        </div>

        {/* Honest Disclosure Callout */}
        <div className="mb-10 p-5 rounded-2xl bg-amber-500/10 border border-amber-300/40 text-amber-950 flex flex-col sm:flex-row items-start gap-3.5">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-800 shrink-0 mt-0.5">
            <ShieldCheck className="size-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-xs uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
              <span>What we&apos;re honest about</span>
            </h4>
            <p className="text-xs text-amber-900/90 leading-relaxed">
              Usage numbers are estimates (exact for Claude where available). Dedicated Claude trackers go deeper on Claude-only limits, and dedicated secret guards cover more credential types. We built Context Companion for people who switch between AI tools and want one tool that covers the whole switch.
            </p>
          </div>
        </div>

        {/* Responsive Comparison Table (shadcn Table) */}
        <div className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-2xs">
          <div className="p-4 sm:p-6 border-b border-stone-200 bg-stone-50/50">
            <h3 className="font-bold text-base text-zinc-900">Feature-by-Feature Comparison</h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              How Context Companion compares against single-purpose extensions.
            </p>
          </div>
          <Table>
            <TableHeader className="bg-stone-50/70">
              <TableRow className="border-b border-stone-200">
                <TableHead className="py-3.5 px-4 font-semibold text-zinc-700 text-xs sm:text-sm">Capability</TableHead>
                <TableHead className="py-3.5 px-4 text-center font-medium text-zinc-500 text-xs sm:text-sm">Transfer tools</TableHead>
                <TableHead className="py-3.5 px-4 text-center font-medium text-zinc-500 text-xs sm:text-sm">Usage trackers</TableHead>
                <TableHead className="py-3.5 px-4 text-center font-medium text-zinc-500 text-xs sm:text-sm">Secret guards</TableHead>
                <TableHead className="py-3.5 px-4 text-center font-bold text-zinc-900 bg-amber-500/10 border-l border-r border-amber-300/40 text-xs sm:text-sm">
                  Context Companion
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-zinc-700 divide-y divide-stone-100">
              <TableRow className="hover:bg-stone-50/50 transition-colors">
                <TableCell className="py-3.5 px-4 font-medium text-zinc-900">Moves context between AIs</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-emerald-600 font-bold">✓</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-emerald-700 font-extrabold bg-amber-500/5 border-l border-r border-amber-300/40">
                  ✓
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-stone-50/50 transition-colors">
                <TableCell className="py-3.5 px-4 font-medium text-zinc-900">Pick what goes in the summary</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-600">Some</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-emerald-700 font-extrabold bg-amber-500/5 border-l border-r border-amber-300/40">
                  ✓
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-stone-50/50 transition-colors">
                <TableCell className="py-3.5 px-4 font-medium text-zinc-900">Scrubs secrets in the handoff</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-600">✓ <span className="text-[10px] text-zinc-400">(on typing)</span></TableCell>
                <TableCell className="py-3.5 px-4 text-center text-emerald-700 font-extrabold bg-amber-500/5 border-l border-r border-amber-300/40">
                  ✓
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-stone-50/50 transition-colors">
                <TableCell className="py-3.5 px-4 font-medium text-zinc-900">Usage across several assistants</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-600">Mostly Claude-only</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-400">–</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-emerald-700 font-extrabold bg-amber-500/5 border-l border-r border-amber-300/40">
                  ✓ <span className="text-[10px] text-zinc-500 font-normal">(estimated)</span>
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-stone-50/50 transition-colors">
                <TableCell className="py-3.5 px-4 font-medium text-zinc-900">Works without an account</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-500">Varies</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-500">Varies</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-zinc-500">Varies</TableCell>
                <TableCell className="py-3.5 px-4 text-center text-emerald-700 font-extrabold bg-amber-500/5 border-l border-r border-amber-300/40">
                  ✓
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <div className="p-3.5 bg-stone-50 text-[11px] text-zinc-500 border-t border-stone-200 text-center sm:text-left">
            *Based on public listings reviewed in November 2026. Features change, so check each tool.
          </div>
        </div>
      </section>

      {/* 11. Free Forever & Voluntary Support */}
      <section id="support" className="border-b border-stone-200/80 bg-stone-50/40 py-20 px-4">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="size-3.5" />
              100% Free Forever · No Login Required
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900">
              Every feature unlocked. Zero paywalls.
            </h2>
            <p className="text-sm md:text-base text-zinc-600 max-w-2xl mx-auto leading-relaxed">
              Context Capsules, Coding-Aware Handoff, Usage Radar, Prompt Improver, BYOK synthesis, and Secret Redaction are all 100% free and run locally in your browser. No account, no subscription, no limits.
            </p>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-8 md:p-10 shadow-sm space-y-6">
            <div className="space-y-2 text-center">
              <div className="inline-flex items-center justify-center size-11 rounded-2xl bg-rose-50 text-rose-600 mb-1">
                <Heart className="size-5" />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900">
                I&apos;ll keep running this tool free — you help me keep it going
              </h3>
              <p className="text-sm text-zinc-600 max-w-xl mx-auto">
                If this tool really helped you, help me keep it free forever. If you want AI Context Companion to stay free with zero ads and zero logins, support me by:
              </p>
            </div>

            <SupportCheckout />

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {getVisibleSupportButtons().map((btn) => (
                <a
                  key={btn.id}
                  href={btn.url}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    btn.variant === "primary"
                      ? "inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-zinc-800 transition-all"
                      : "inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-xs font-bold text-zinc-800 hover:bg-stone-50 transition-all"
                  }
                >
                  <Heart className="size-3.5 text-rose-500" />
                  {btn.label}
                  <ExternalLink className="size-3 opacity-60" />
                </a>
              ))}
              <a
                href={SUPPORT_CONFIG.GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-5 py-2.5 text-xs font-bold text-zinc-900 hover:bg-stone-100 transition-all"
              >
                <GitHubIcon className="size-4" />
                Star on GitHub
                <ExternalLink className="size-3 opacity-60" />
              </a>
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
              <div className="size-24 rounded-2xl border border-dashed border-stone-300 bg-stone-50 flex flex-col items-center justify-center text-zinc-400 shrink-0">
                {SUPPORT_CONFIG.RAZORPAY_UPI_URL ? (
                  <a
                    href={SUPPORT_CONFIG.RAZORPAY_UPI_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-bold text-zinc-800 underline px-2 text-center"
                  >
                    Open UPI Support ↗
                  </a>
                ) : (
                  <>
                    <QrCode className="size-7 mb-1 opacity-60" />
                    <span className="text-[10px] font-semibold">UPI QR Slot</span>
                  </>
                )}
              </div>
              <div className="space-y-1 max-w-sm">
                <p className="text-xs font-bold text-zinc-800">
                  Voluntary UPI / Creator Support
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Every link opens externally in a new tab. The extension never tracks donations, never requires sign-in, and never puts any feature behind a paywall.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Pre-Footer Interactive Wordmark (TechText Physics Canvas) */}
      <section className="py-16 px-4 max-w-6xl mx-auto border-b border-stone-200/80">
        <div className="text-center mb-6">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
            [ Interactive Physics Wordmark • Drag or Hover ]
          </span>
        </div>
        <div className="h-44 md:h-56 w-full flex items-center justify-center rounded-2xl bg-white border border-stone-200/90 shadow-xs overflow-hidden">
          <TechText
            text="CONTEXT COMPANION"
            color="#18181B"
            accentColor="#D97706"
            fontSize={90}
            strokeWidth={1.2}
          />
        </div>
      </section>

      {/* 12. FAQs & Clean Minimal Footer */}
      <section id="faq" className="py-20 px-4 max-w-4xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-600 text-sm">
            Everything you need to know about privacy, security, and multi-model handoffs.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between text-left gap-4"
              >
                <span className="font-bold text-sm text-zinc-900">{faq.q}</span>
                <ChevronDown
                  className={`size-4 text-zinc-500 shrink-0 transition-transform duration-200 ${openFaq === idx ? "rotate-180" : ""
                    }`}
                />
              </button>
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-3 text-xs leading-relaxed text-zinc-600 pt-2 border-t border-stone-100">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Modern High-End SaaS Footer */}
      <footer className="border-t border-stone-200/80 bg-stone-50/50 py-16 px-6 md:px-12 text-zinc-600">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-12">
            {/* Brand & Mission Column (5 cols) */}
            <div className="md:col-span-5 flex flex-col items-start gap-4">
              <Link href="/" className="flex items-center gap-3 group">
                <Image
                  src="/logo.png"
                  alt="AI Context Companion"
                  width={34}
                  height={34}
                  className="size-8.5 rounded-xl object-contain shadow-sm group-hover:scale-105 transition-transform"
                />
                <span className="font-bold text-base tracking-tight text-zinc-900">
                  AI Context Companion
                </span>
              </Link>
              <p className="text-xs leading-relaxed text-zinc-500 max-w-sm">
                Carry context, token limits, and code diffs seamlessly across ChatGPT, Claude, and Gemini in 1 click without repetitive prompt reconstruction.
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] text-zinc-500 font-medium">
                <span className="inline-block size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Client-Side Local Architecture · Verified</span>
              </div>
            </div>

            {/* Links Columns (7 cols) */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {/* Column 1: Navigation */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-900">
                  Product
                </span>
                <nav className="flex flex-col gap-2.5 text-xs text-zinc-500">
                  <a href="#features" className="hover:text-zinc-900 transition-colors">
                    Core Features
                  </a>
                  <a href="#compare" className="hover:text-zinc-900 transition-colors">
                    Before &amp; After
                  </a>
                  <a href="#support" className="hover:text-zinc-900 transition-colors">
                    Free &amp; Support
                  </a>
                  <a href={SUPPORT_CONFIG.GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="hover:text-zinc-900 transition-colors">
                    GitHub ↗
                  </a>
                  <Link href="/changelog" className="hover:text-zinc-900 transition-colors">
                    Release Notes
                  </Link>
                  <a
                    href={CHROME_STORE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-900 font-medium text-amber-700 transition-colors flex items-center gap-1"
                  >
                    Chrome Web Store ↗
                  </a>
                </nav>
              </div>

              {/* Column 2: Legal & Compliance */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-900">
                  Legal
                </span>
                <nav className="flex flex-col gap-2.5 text-xs text-zinc-500">
                  <Link href="/privacy" className="hover:text-zinc-900 transition-colors">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="hover:text-zinc-900 transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </nav>
              </div>

              {/* Column 3: Contact & Support */}
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-900">
                  Support
                </span>
                <nav className="flex flex-col gap-2.5 text-xs text-zinc-500">
                  <Link href="/contact" className="hover:text-zinc-900 transition-colors">
                    Contact Us
                  </Link>
                  <a
                    href="mailto:mssimran54321@gmail.com"
                    className="hover:text-zinc-900 transition-colors break-all"
                  >
                    mssimran54321@gmail.com
                  </a>
                  <span className="text-[11px] text-zinc-400 leading-normal pt-1">
                    Grievance Officer: Simran Gupta
                  </span>
                </nav>
              </div>
            </div>
          </div>

          {/* Bottom Divider & Disclaimer */}
          <div className="border-t border-stone-200/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
            <p>© 2026 AI Context Companion. All rights reserved.</p>
            <p className="text-[11px] text-center md:text-right max-w-xl text-zinc-400/90 leading-relaxed">
              Disclaimer: AI Context Companion is an independent tool and is not affiliated with, endorsed by, or sponsored by Anthropic, OpenAI, Google, DeepSeek, or any other mentioned provider.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
