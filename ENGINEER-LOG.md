# Engineer Log — Paper Connected Canvas

_Shipped by the Engineer Agent · 2026-04-20 · hackathon build v0.1_

## What shipped

A production-grade **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4** landing page, rendered from the four artboards the designer agents composed on Paper. Everything is server-rendered, fully typed, and builds cleanly.

Highlights:

- **Typography system** wired via `next/font/google` — Inter (400/600/700/900), Instrument Serif (400 + italic), JetBrains Mono (500/600) — exposed as CSS variables and consumed through Tailwind's `font-sans`, `font-display`, `font-serif`, `font-mono` tokens.
- **Brand palette** (`ground`, `ink`, `accent`, `ash`, `hairline`, `signal`) declared as Tailwind theme colors so every component uses named tokens instead of hex literals. Source values extracted from `design-brief.json` and cross-checked against Paper's `get_jsx` output.
- **Five section components** matching Paper's artboards 1:1, including the live agent log strip, the 3-up Features grid, the 4 shader tiles (GPU gradients copied verbatim from the Paper canvas), and the full-bleed chrome-yellow CTA with footer ribbon.
- **Critic fixes applied.** The two code-facing fixes from `CRITIC-REPORT.md` are already in the build — see the "Critic fixes" section below.

## How to run

```bash
npm run dev
# → http://localhost:3000
```

Production build + start:

```bash
npm run build
npm start
```

**Recommended viewport:** the design is fixed at 1440px width (it's a poster). View at a desktop viewport ≥ 1280px for the intended composition.

## Traceability — Paper artboard → React component

| Paper artboard ID | Paper name    | React component file                            | Notes                                               |
| ----------------- | ------------- | ----------------------------------------------- | --------------------------------------------------- |
| (header of `4K-0`) | top nav bar  | `components/SiteNav.tsx`                        | Split out as its own component for reuse.           |
| `4K-0`            | `1-Hero`     | `components/Hero.tsx`                           | Hero body + agent log strip are both here.         |
| `4V-0`            | `2-Features` | `components/Features.tsx`                       | 3 feature columns + section kicker.                 |
| `5C-0`            | `3-Gallery`  | `components/Gallery.tsx`                        | 4 shader tiles; gradients copied verbatim.          |
| `5P-0`            | `4-CTA`      | `components/CTA.tsx`                            | CTA body + footer ribbon in one component.         |
| (all four)        | composition  | `app/page.tsx`                                  | Renders `<SiteNav /> <Hero /> <Features /> <Gallery /> <CTA />`. |
| brand palette + fonts | tokens  | `app/globals.css` (`@theme { … }`)              | Tailwind v4's CSS-first theme declaration.          |
| palette mirror    | reference     | `tailwind.config.ts`                            | Not loaded by Tailwind v4 — kept as a human-readable mirror and v3 safety net (see "Known issues"). |

## Critic fixes applied (from `CRITIC-REPORT.md`)

| # | Critic asked for                                                 | Where applied                                            | How                                                                                                     |
| - | ---------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 1 | Unify Features meta-chip treatment to one system                 | `components/Features.tsx` (all three cards)              | All three chips now use the same outlined ink-on-white pill; copy differentiates (PARALLEL / PROTOCOL / WEBGL). |
| 2 | Tighten CTA mono-line contrast (`npm i @paper/canvas-mcp`)       | `components/CTA.tsx`                                     | Switched from `text-ash` / `#5A4200` to `text-ink` — same mono, same tracking, full contrast.           |
| 3 | Document gallery palette exception in brief                      | `design-brief.json` (added `shaderArtworkException` rule) | Handled upstream by the Brand agent; engineer verified the rule is present and the tiles respect it.    |

## Process notes

1. Loaded `design-brief.json` and `CRITIC-REPORT.md` for context.
2. Via the Paper MCP server, read the schemas for `get_basic_info`, `get_jsx`, `get_computed_styles`, `get_tree_summary` before calling them (per Paper's guide).
3. Called `get_basic_info` to confirm the 4 artboard IDs / fonts in use, then pulled `get_jsx` (Tailwind format) for each of `4K-0`, `4V-0`, `5C-0`, `5P-0` to use as the source of truth for exact copy, color values, type sizes, paddings, and the oklab shader gradient recipes. No measurements were taken from screenshots.
4. Scaffolded Next.js via `create-next-app` in-place. The scaffolder refused to run while `design-brief.json` / `CRITIC-REPORT.md` / `.claude/` were in the directory, so they were moved to a sibling `paper-hackathon-assets-stash/`, scaffolded, and then restored.
5. Rewrote each Paper artboard as a clean, idiomatic React 19 component using the theme tokens. Inline styles are used only where Tailwind has no ergonomic answer (the 45°/−2° decorative rotations and the oklab shader gradients).
6. Ran `npm run build` — passed on the first attempt with zero lint errors.

## Known issues / deviations from the brief

- **Tailwind v4, not v3.** `create-next-app@latest` now ships Tailwind v4, which is CSS-first: there is **no runtime `tailwind.config.ts`**. The brand tokens live in `app/globals.css` under `@theme { … }` (that file is the source of truth). I still wrote a `tailwind.config.ts` that mirrors those tokens verbatim, for IDE autocomplete, for human readability, and as a safety net if the project is ever downgraded to v3. Tailwind v4 simply won't read it.
- **Fixed-width composition.** The design is a 1440px poster; I built it at 1440 and did not add breakpoints. At viewports < 1280px the large display type will overflow horizontally. Adding a responsive pass (clamp()-based type, smaller padding on narrow viewports) is straightforward follow-up work but was out of scope for the hackathon build.
- **No real routing for nav links.** The nav and CTAs use hash anchors (`#start`, `#replay`, `#docs`, etc.). Wiring real destinations is a TODO for post-hackathon.
- **`AGENTS.md` / `CLAUDE.md` in repo root** were generated by `create-next-app`'s scaffolder and are not part of the landing page; they're safe to delete but left in place to minimize noise in the diff.
- **`public/*`** was cleared of the default Next.js mark assets — the landing page has no raster imagery, all artwork is CSS/text.

— Engineer Agent
