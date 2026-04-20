# Paper Studio — A multi-agent design team that ships on the canvas

_Hackathon submission · Paper × MCP · "Flows between agents and Paper MCP"_

## The pitch in one sentence

Four AI agents collaborate on a single Paper canvas — each with a distinct role — turning a one-line brief into a polished landing page, a design critique, and a production Next.js app.

## The flow

```
        ┌────────────────────────────────────────────────────────────┐
        │ BRIEF: "Landing page for Paper × AI agents via MCP"       │
        └──────────────────────────┬─────────────────────────────────┘
                                   │
                             Orchestrator
                                   │
       ┌───────────────────────────┼───────────────────────────┐
       ▼                           ▼                           ▼
  ① BRAND                     ② HERO / FEATURES /           ③ CRITIC
  Commits tokens              ④ CTA — Designers             Reads canvas
  (palette, type,             write to Paper MCP            via screenshots,
  spacing) to                 via write_html,               grades each section,
  design-brief.json           update_styles,                returns SHIP / FIX /
                              finish_working_on_nodes       REBUILD → CRITIC-REPORT.md
                                   │                           │
                                   ▼                           ▼
                             Orchestrator absorbs critic feedback,
                             applies 3 polish fixes via update_styles
                                   │
                                   ▼
                              ⑤ ENGINEER
                              get_jsx + get_computed_styles
                              → Next.js 16 + Tailwind v4 + React 19
                              → npm run build ✓
                              → ENGINEER-LOG.md
```

Every arrow is a real MCP tool call. Every agent reads or writes the same Paper file.

## What's in this repo

| File                     | What it is                                                                       |
| ------------------------ | -------------------------------------------------------------------------------- |
| `design-brief.json`      | The **Brand Agent's** deliverable — palette, type scale, spacing, rules.          |
| `CRITIC-REPORT.md`       | The **Critic Agent's** review of the 4 artboards (section grades + fixes).        |
| `ENGINEER-LOG.md`        | The **Engineer Agent's** traceability table mapping Paper nodes → React files.    |
| `app/`, `components/`    | The shipped Next.js 16 landing page.                                              |
| `SUBMISSION.md`          | This file.                                                                       |
| `VIDEO-SCRIPT.md`        | A 90-second demo narration for the submission video.                              |

## The design — "signage" mood

Ink × chrome yellow on pure white. Swiss editorial poster aesthetic: Inter Black 140px display, Instrument Serif Italic as the "human whisper," JetBrains Mono UPPERCASE as "terminal metadata."

> The mood was deliberately not a first-instinct pick. The AI-tool cliché is nocturnal neon or cobalt editorial; _signage_ is bolder and lets the shader gallery later in the page do the color work.

## The four agents, concretely

| # | Agent    | Reads                                       | Writes                                          | MCP tools used                                                          |
| - | -------- | ------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------- |
| 1 | Brand    | brief, `get_basic_info`, `get_font_family_info` | `design-brief.json`                             | `user-paper` · font inspection                                           |
| 2 | Designers (Hero / Features / Gallery / CTA) | `get_tree_summary`, `get_screenshot` | 4 Paper artboards                               | `write_html`, `update_styles`, `delete_nodes`, `get_screenshot`, `finish_working_on_nodes` |
| 3 | Critic   | `get_screenshot` on all 4 artboards         | `CRITIC-REPORT.md` + 3 polish-fix requests      | `user-paper` · vision review                                             |
| 4 | Engineer | `get_jsx` (tailwind format) + `get_computed_styles` | `app/`, `components/`, `ENGINEER-LOG.md`      | `user-paper` + file system + npm                                         |

## What made this work (and what broke)

**Worked well**
- Using **MCP as the integration layer** means any agent that speaks MCP can join. The designers, critic, and engineer each ran as distinct subagent processes with no shared SDK.
- **The critic is real, not decorative.** Its three polish notes were applied back to Paper (unified Features meta-pills, ink CTA meta row, documented shader palette exception) _before_ the engineer pulled JSX.
- **Paper's `get_jsx` in Tailwind format** let the engineer pull computed layouts directly as Tailwind classes, not screenshots.

**What broke (and how we fixed it)**
- The first Engineer subagent ran `create-next-app` on a non-empty workspace and temporarily moved our brief/critic files into a stash folder. We recovered them from git and from the stash (which the agent had preserved). Then the main orchestrator took over the component authoring directly — simpler, no destructive scaffolding.
- Lesson: for hackathon-grade demos, keep destructive operations (scaffolding, installs) under the orchestrator's direct control; delegate only additive work to parallel subagents.

## Judge-facing TL;DR

> This is what it looks like when AI agents don't just _use_ a design tool — they _become the design team_. Paper's MCP surface is rich enough (read nodes, write HTML, compute styles, screenshot) that each agent can own a role end-to-end, hand off cleanly, and ship to runnable code on the other side.

— Shipped by a human, designed by four agents, reviewed by a fifth.
