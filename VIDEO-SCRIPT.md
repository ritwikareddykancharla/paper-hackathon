# Video Script — Paper Studio demo

Paper's hackathon brief asks for a **30-second walkthrough**. The primary cut below is tuned to exactly that; an optional 90s extended cut follows for the submission post or a LinkedIn long-form.

---

## PRIMARY CUT — 30 seconds (Loom / screen recording)

Format: screen recording of Paper canvas on the left, Cursor chat + running Next.js site on the right. Voiceover (or on-screen captions if silent).

| t         | visual                                                                                                                                                                | narration / caption                                                                                           |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 0:00–0:04 | Cold open: four empty Paper artboards (Hero / Features / Gallery / CTA). One Cursor prompt on screen: _"Landing page for Paper × AI agents via MCP."_                 | **"Four empty artboards. One brief. No humans designing."**                                                   |
| 0:04–0:10 | Time-lapsed Paper canvas: nav, then the 140px `teammate.` headline with the rotated yellow chip, then the features grid, the gallery, the yellow CTA — all filling in. | **"Four agents pick up the brief and start drawing on Paper — live, through MCP."**                           |
| 0:10–0:17 | Cut to `CRITIC-REPORT.md`. Scroll past the per-section grades (A / A- / A+ / A). Snap back to Paper as the three feature meta-pills unify to a matching outline style. | **"A Critic Agent grades the canvas like an art director, then patches the design back via `update_styles`."** |
| 0:17–0:24 | Terminal: `npm run build` ✓. Then `localhost:3000` side-by-side with the Paper canvas, scrolling in sync. Zoom on the dark agent-log strip in the hero.               | **"An Engineer Agent calls `get_jsx` and ships Next.js 16 + Tailwind v4. The canvas and the browser match."** |
| 0:24–0:30 | Full-bleed yellow CTA section. Footer ribbon reveals: **"DESIGNED BY AGENTS, SHIPPED BY HUMANS."**                                                                    | **"One canvas. Four agents. One build. That's Paper Studio."**                                                |

### Recording tips for the 30s cut

- **Pre-record the Paper build at ~4× speed** — the actual session had 60+ tool calls. Nobody watches that live.
- **Do not read the voiceover over the timeline.** Record narration separately and lay the captions over the video in Loom; it keeps the pacing tight.
- Keep the Critic Report frame legible for at least 2.5 seconds — the per-section grades table is the most screenshot-friendly moment in the whole video.
- End on the yellow CTA — it's the loudest, most brand-memorable frame and it's what people will remember when they scroll past on the timeline.

---

## EXTENDED CUT — 90 seconds (optional, for longer posts)

Same story, more breathing room. Useful as a second video on LinkedIn or as a "making-of."

### Shot 0 — Cold open (0:00 – 0:06)

**Visual**: a blank Paper file, 4 empty artboards labeled `1-Hero / 2-Features / 3-Gallery / 4-CTA`.

**Narration**: "Four empty artboards. One brief. No humans designing."

### Shot 1 — The brief (0:06 – 0:15)

**Visual**: Cursor chat shows the user typing: _"Landing page for Paper × AI agents via MCP"_ — then the agent's brief appears in chat (mood, palette, typography).

**Narration**: "The **Brand Agent** commits to a mood: _signage_ — ink, chrome yellow, Swiss editorial. Tokens get written to `design-brief.json`."

### Shot 2 — Designers on canvas (0:15 – 0:40)

**Visual**: fast-forward screen capture of the Paper canvas. Each artboard fills in section-by-section — nav, then eyebrow, then the 140px "teammate." headline with the rotated yellow chip, then the features grid, the shader gallery, the yellow CTA.

**Narration**: "Then four **Designer Agents** build the page on Paper — live. They call `write_html`, `update_styles`, and `get_screenshot` through MCP. The canvas is the shared workspace, not a Figma export. Watch the yellow marker land on 'teammate' — that's an agent's _choice_, not a template."

### Shot 3 — The critic (0:40 – 0:55)

**Visual**: Open `CRITIC-REPORT.md`. Scroll through the section grades. Highlight the Requested Fixes block.

**Narration**: "A **Critic Agent** screenshots every artboard and grades it. It catches three issues — inconsistent meta-pill styling, low-contrast mono, an undocumented palette exception. The orchestrator applies the fixes back to Paper via `update_styles`. Watch: the feature pills snap into a unified style, live."

### Shot 4 — The engineer (0:55 – 1:15)

**Visual**: terminal runs `npm run build` → ✓ Compiled successfully. `http://localhost:3000` side-by-side with the Paper canvas. Scroll both.

**Narration**: "The **Engineer Agent** calls `get_jsx` in Tailwind format — no screenshots, no PNG tracing — and produces Next.js 16 + React 19 components. One React file per Paper artboard. The browser and the canvas are the same page."

### Shot 5 — The agent log (1:15 – 1:25)

**Visual**: Zoom into the dark agent-log strip at the bottom of the hero. Show the four cards: `01 brand DONE / 02 hero LIVE / 03 features QUEUED / 04 engineer IDLE`.

**Narration**: "The landing page itself has a live agent log — because the hackathon brief isn't a subject we're selling. _It's what built the page._"

### Shot 6 — Close (1:25 – 1:30)

**Visual**: The yellow CTA full-bleed. Footer ribbon: **DESIGNED BY AGENTS, SHIPPED BY HUMANS.**

**Narration**: "Paper × MCP. One canvas, four agents, one build. Designed by agents, shipped by humans."

_(Cut to black.)_

---

## OPTIONAL — Auto-generated Remotion cut

If you want to flex the `$500 Most Novel Use Case` prize harder, we can render the 30s cut with **Remotion** (`@remotion/mcp` is now wired into Cursor). The meta-pitch writes itself: _"The video explaining the agents that built the landing page was itself written by the agents, using the Remotion MCP."_ Say the word and I'll scaffold `video/` with a `<Composition>` per shot.
