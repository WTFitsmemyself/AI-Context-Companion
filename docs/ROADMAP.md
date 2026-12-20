# Roadmap

This document outlines what AI Context Companion currently ships and potential directions for future work. Future items are **proposals subject to maintainer discussion** and carry no fixed timelines.

---

## Completed (`v1.3.0`)

- **100% Free & Open Source**: Removed all paid tiers, sign-in prompts, and extension cloud sync; added external voluntary support links.
- **Chat Handoff**: Modular Context Capsules (`Goal`, `What Failed`, `Decisions`, `Code`, `Next Steps`, `Transcript`), clipboard copy, `.md` export, and unsent target composer insertion across 7 providers.
- **Coding-Aware Handoff**: Code block extraction, file versioning, `<<<HANDOFF_STATUS>>>` checkpoints, Claude `TurnStatus` reading, capped local `.zip` ingestion (`fflate`), provider-keyed `Lean`/`Full` token budgets, extension-origin IndexedDB 7-day snapshots, and `<handoff_data untrusted="true">` framing.
- **Prompt Improver**: 4 presets (`Clear`, `Code`, `Structured`, `Concise`), Before/After diff, in-chat floating bar (`Alt+I` with Undo), and optional BYOK (`Gemini`, `Groq`, `OpenAI`, `Anthropic`).
- **Usage Tracker**: Claude 5-hour & 7-day tracking with `claude.ai` badge, threshold/reset alerts, and local turn estimates for other providers.
- **Cinematic Video Studio (`promo-video/`)**: Integrated Remotion compositions and style guide.

---

## Current Repository Maintenance Priorities

- Open-source contributor onboarding (`README.md`, `CONTRIBUTING.md`, `docs/DEVELOPMENT.md`, `docs/ARCHITECTURE.md`, `CODE_OF_CONDUCT.md`).
- Automated quality & triage setup (ESLint, Prettier, YAML issue forms, PR template, Dependabot, release packaging, and `/assign` workflow).
- Stabilizing the `fflate` zip-bomb unit test runtime on slower machines without weakening security caps.

---

## Potential Future Improvements *(Subject to Discussion)*

- **Selector resilience & tests**: Expanded anonymized DOM fixtures and regression tests for ChatGPT, Gemini, Perplexity, Grok, DeepSeek, and Copilot code capture.
- **Accessibility & keyboard navigation**: Improved focus management, ARIA labels, and keyboard shortcuts inside the popup and welcome page.
- **Internationalization (i18n)**: Extracting UI copy into Chrome `_locales` or structured message catalogs.
- **Browser compatibility**: Validating Firefox Manifest V3 / Edge packaging alongside Chrome.

---

## Experimental Ideas *(Subject to Discussion)*

- **Reliable `.md` file attachment**: Graduating experimental `Attach as .md` (`lib/coding/attach.ts`) after per-provider manual QA across file-upload chips.
- **Custom user-defined prompt presets**: Allowing users to save reusable local rewrite templates alongside `Clear`, `Code`, `Structured`, and `Concise`.
- **Multi-checkpoint timeline**: Comparing snapshots across multiple handoff checkpoints within a long coding session.
