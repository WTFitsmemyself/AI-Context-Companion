# AI Context Companion — Video Production Studio (`promo-video/`)

Code-driven Remotion (`1920×1080 @ 60 fps`) motion-design studio for **AI Context Companion** product showcases and launch trailers. This package is independently installable and completely isolated from the Chrome extension (root) and Next.js website (`landing/`).

## Approved Compositions

| Composition ID | Duration | Purpose |
|---|---|---|
| `ContextCompanionLaunchTrailer` | `45s` (`2700f`) | Flagship product launch trailer |
| `UsageTrackerShowcaseV2` | `16s` (`960f`) | Usage Tracker feature commercial |
| `PromptImproverShowcaseV2` | `32s` (`1920f`) | Prompt Improver V2 feature commercial |
| `ContextHandoffShowcase` | `60s` (`3600f`) | Chat & Code Handoff feature commercial |
| `CinematicMotionTest` | `6s` (`360f`) | Master visual & motion reference |

## Setup & Remotion Studio

```bash
cd promo-video
npm install
npm run studio   # Launches Remotion Studio
```

## Typecheck & Rendering

```bash
# Typecheck TypeScript
npm run typecheck
```

### Render Shortcuts

Each shortcut renders one registered composition to the listed output path.

| Command | Composition | Output |
|---|---|---|
| `npm run render:trailer` | `ContextCompanionLaunchTrailer` | `out/launch-trailer.mp4` |
| `npm run render:usage` | `UsageTrackerShowcaseV2` | `out/usage-tracker.mp4` |
| `npm run render:prompt` | `PromptImproverShowcaseV2` | `out/prompt-improver.mp4` |
| `npm run render:handoff` | `ContextHandoffShowcase` | `out/context-handoff.mp4` |
| `npm run render:motion-test` | `CinematicMotionTest` | `out/cinematic-motion-test.mp4` |

### Custom Renders

```bash
# Lightweight 0.5x preview (low CPU/RAM)
npx remotion render src/index.ts ContextCompanionLaunchTrailer out/preview.mp4 --scale=0.5 --concurrency=1

# Full 1080p render with crisp PNG frames
npx remotion render src/index.ts ContextCompanionLaunchTrailer out/launch-trailer-1080p.mp4 --image-format=png --crf=18 --concurrency=1
```

## Architecture & Style Guide

- Read [CAMPAIGN_STYLE_GUIDE.md](CAMPAIGN_STYLE_GUIDE.md) before creating or editing scenes.
- Reuse shared primitives under `src/cinematic/`:
  - `CinematicStage`, `BotanicalEnvironment`, `ForegroundBotanicalBokeh`
  - `CinematicGlassPopup`, `CinematicCursor`, `CampaignOutro`
  - `CinematicHeadline`, `CinematicSupportingText`, `CinematicSplitLayout` (`src/cinematic/campaign/`)
  - `CinematicAudioLayer` + `src/cinematic/audioCues.ts` & `src/cinematic/launchTrailerCues.ts`
- **To add a new feature video**:
  1. Create a new component under `src/cinematic/` importing `CinematicStage`, `CinematicGlassPopup`, `CAMPAIGN_COLORS`, and `CAMPAIGN_SPRINGS`.
  2. Add frame-based cues in `src/cinematic/audioCues.ts` and wire `CinematicAudioLayer` (`enableAudio?: boolean`).
  3. Register the composition in `src/Root.tsx`.

## Safe Fixtures & Asset Licensing

- **Synthetic fixtures only**: Never include real user conversations, private repositories, real API keys, or personal screenshots. Keep isolated demo fixtures inside `promo-video/src/cinematic/`.
- **Licensing & attribution**:
  - `public/apple-icon.png` is a project-owned MIT asset.
  - Remotion is governed by its own [Remotion License](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
  - **Third-party audio (`public/audio/*`)**: Before redistributing audio files in a public repository, verify each track/SFX license permits public Git redistribution (e.g. CC0 / royalty-free with redistribution allowed) and add attribution if required.
