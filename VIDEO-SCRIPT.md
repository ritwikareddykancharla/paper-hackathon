# Video Script — Paper Studio demo

Target length: **90 seconds**. Shot list assumes screen recording of Paper canvas and the running Next.js app side-by-side.

---

## Shot 0 — Cold open (0:00 – 0:06)

**Visual**: a blank Paper file, 4 empty artboards labeled `1-Hero / 2-Features / 3-Gallery / 4-CTA`.

**Narration (you on mic)**:
> "Four empty artboards. One brief. No humans designing."

---

## Shot 1 — The brief (0:06 – 0:15)

**Visual**: Cursor chat shows the user typing: _"Landing page for Paper × AI agents via MCP"_ — then the agent's brief appears in chat (mood, palette, typography).

**Narration**:
> "The **Brand Agent** commits to a mood: _signage_ — ink, chrome yellow, Swiss editorial. Tokens get written to `design-brief.json`."

---

## Shot 2 — Designers on canvas (0:15 – 0:40)

**Visual**: fast-forward screen capture of the Paper canvas. Each artboard fills in section-by-section — nav, then eyebrow, then the 140px "teammate." headline with the rotated yellow chip, then the features grid, the shader gallery, the yellow CTA. Should feel like watching four painters work at once.

**Narration**:
> "Then three **Designer Agents** build the page on Paper — live. They call `write_html`, `update_styles`, and `get_screenshot` through the MCP server. The canvas is the shared workspace, not a Figma export. Watch the yellow marker land on 'teammate' — that's an agent's _choice_, not a template."

---

## Shot 3 — The critic (0:40 – 0:55)

**Visual**: Open `CRITIC-REPORT.md` in the editor. Scroll through the section grades (A / A- / A+ / A). Highlight the "Requested Fixes" block.

**Narration**:
> "A **Critic Agent** then screenshots every artboard and grades it like an art director. It catches three issues — inconsistent meta-pill styling, a low-contrast mono row, an undocumented palette exception. The orchestrator applies the fixes back to Paper via `update_styles`. Watch: the three feature pills snap into a unified style — in real time."

**Visual cue**: flip back to Paper, show the `update_styles` fix animating the feature pills to the unified outline treatment.

---

## Shot 4 — The engineer (0:55 – 1:15)

**Visual**: terminal runs `npm run build` → ✓ Compiled successfully. Then open `http://localhost:3000` in a browser, side-by-side with the Paper canvas. Scroll both. They match.

**Narration**:
> "The **Engineer Agent** calls `get_jsx` in Tailwind format — no screenshots, no PNG tracing — and produces Next.js 16 + React 19 components. One React file per Paper artboard. The browser and the canvas are the same page."

---

## Shot 5 — The agent log (1:15 – 1:25)

**Visual**: Zoom into the dark "agent log" strip at the bottom of the hero section in the rendered site. Show the four agent cards: `01 brand DONE / 02 hero LIVE / 03 features QUEUED / 04 engineer IDLE`.

**Narration**:
> "The landing page itself has a live agent log — because the hackathon brief isn't a subject we're selling. _It's what built the page._"

---

## Shot 6 — Close (1:25 – 1:30)

**Visual**: The yellow CTA section full-bleed. The footer ribbon reads: **DESIGNED BY AGENTS, SHIPPED BY HUMANS.**

**Narration**:
> "Paper × MCP. One canvas, four agents, one build. Designed by agents, shipped by humans."

_(Cut to black. End.)_

---

## Recording tips

- Pre-record the Paper build so it feels snappy; don't ship the original 60+ tool calls in real time.
- Keep the Critic Report readable on screen for at least 4 seconds — the per-section grades table is the most tweetable frame.
- During Shot 4, show the `create-next-app` output briefly and then the running site — viewers need to see it's a real build, not a prototype.
- If time permits, add an on-screen caption for each agent persona (`01 BRAND · 02 HERO · 03 CRITIC · 04 ENGINEER`) as they activate, in JetBrains Mono.
