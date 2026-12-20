# Development Guide

AI Context Companion contains three independently installable projects:

1. **Root** — WXT Chrome extension (Manifest V3)
2. **`landing/`** — Next.js 16 product & support website
3. **`promo-video/`** — Remotion cinematic video production studio (optional; extension & website contributors do not need to install Remotion)

---

## Prerequisites

- **Node.js**: `>= 20.19.0` (CI uses Node 22 for the extension and Node 20 for `landing/`)
- **pnpm**: `>= 9` (CI uses `pnpm` v11) for the root extension
- **npm**: Included with Node.js, used for `landing/` and `promo-video/`
- **Browser**: Google Chrome, Brave, Edge, or another Chromium-based browser

---

## 1. Fork & Clone

```bash
git clone https://github.com/<your-username>/AI-Context-Companion.git
cd AI-Context-Companion
git checkout -b fix/your-issue-slug
```

---

## 2. Browser Extension (Root)

### Install Dependencies

```bash
pnpm install
```

_(No `.env` variables are required to build or run the extension; see [.env.example](../.env.example).)_

### Run in Development Mode (Hot Reload)

```bash
pnpm run dev
```

### Load the Unpacked Extension in Chrome

1. Open `chrome://extensions/` in Chrome.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select `.output/chrome-mv3-dev` while the development server is running. To test a production build after `pnpm run build`, select `.output/chrome-mv3`.
4. Reload any already-open AI chat tabs (`claude.ai`, `chatgpt.com`, etc.) so content scripts attach.

### Typecheck, Test, Build & Package

On macOS/Linux (or PowerShell 7+):

```bash
pnpm run compile && pnpm test && pnpm run build && pnpm run zip
```

On Windows PowerShell 5.1 (which does not support `&&`):

```powershell
pnpm run compile; if ($LASTEXITCODE -eq 0) { pnpm test }; if ($LASTEXITCODE -eq 0) { pnpm run build }; if ($LASTEXITCODE -eq 0) { pnpm run zip }
```

- `pnpm run compile` — Runs `tsc --noEmit` (excludes `landing/` and `promo-video/`).
- `pnpm test` — Runs the Vitest unit test suite (`happy-dom` environment).
- `pnpm run build` — Outputs the production MV3 bundle to `.output/chrome-mv3`.
- `pnpm run zip` — Packages `.output/ai-context-companion-<version>-chrome.zip`.

### Linting (ESLint)

The root browser extension uses ESLint with JavaScript, TypeScript, React, and React Hooks rules.

```bash
# Check for lint issues
pnpm lint

# Automatically fix supported issues
pnpm lint:fix
```

- `pnpm lint` — Checks the root extension code using the flat ESLint configuration in `eslint.config.js`.
- `pnpm lint:fix` — Applies automatic fixes where ESLint supports them. Review the resulting changes before committing.
- Existing codebase violations are currently reported as warnings during gradual adoption. New errors should be resolved before submitting a contribution.

The ESLint configuration excludes generated files, dependencies, build outputs, and the independently maintained `landing/` and `promo-video/` projects.

---

## 3. Landing Website (`landing/`)

```bash
cd landing
npm install
npm run dev
```

- Opens at `http://localhost:3000`.
- Builds cleanly with `npm run build` (`next build`) with **zero** environment variables set.
- To test optional integrations (Web3Forms contact form, Supabase uninstall feedback, Razorpay support orders), copy [landing/.env.example](../landing/.env.example) to `landing/.env.local`. Never commit `.env.local`.

---

## 4. Video Production Studio (`promo-video/`)

Extension and landing contributors do **not** need to install Remotion. If you are contributing to motion design or showcase compositions, see [promo-video/README.md](../promo-video/README.md).

---

## 5. Formatting (Prettier + EditorConfig)

Formatting is shared across the extension, `landing/`, and `promo-video/` from the repository root. Install the root dependencies once with `pnpm install`; no separate Prettier install is required for each project.

```bash
# Format all supported files in place
pnpm run format

# Check formatting without changing files
pnpm run format:check
```

To format only the files you changed (recommended while the repository-wide formatting is still being rolled out):

```bash
pnpm exec prettier --write path/to/file.ts path/to/component.tsx
```

Configuration lives in [.prettierrc.json](../.prettierrc.json), [.prettierignore](../.prettierignore), and [.editorconfig](../.editorconfig). Dependencies, lockfiles, build outputs, generated framework files, and binary/media assets are ignored.

**Note**: `landing/` uses double quotes via a Prettier override (`singleQuote: false`) so its existing style is preserved when repo-wide formatting runs.

Repository-wide formatting is intentionally deferred; avoid running `pnpm run format` over the whole repository in unrelated pull requests. ESLint handles code-quality and static-analysis rules, while Prettier handles formatting. Keep their configurations separate.

---

## Troubleshooting

- **Windows `pnpm` build script warning (`ERR_PNPM_IGNORED_BUILDS`)**: If `pnpm` blocks `esbuild` postinstall scripts on Windows, run `pnpm approve-builds` in a regular terminal and allow `esbuild`.
- **Content script not responding after reload**: Reload the extension in `chrome://extensions/`, then refresh the open AI chat tab once (`F5`) so the updated content script injects.
- **Port 3000 already in use (`landing/`)**: Run `npm run dev -- -p 3001` inside `landing/`.
- **Zip-bomb test**: `tests/coding-handoff.test.ts` streams >20 MB of compressible test data through `fflate` to verify the 20 MB inflation cap; run `npx vitest run tests/coding-handoff.test.ts` to isolate it.
