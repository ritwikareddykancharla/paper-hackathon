# Paper Studio — Paper × MCP hackathon

**Paper Studio** is a hackathon submission: multiple AI agents collaborate on one [Paper](https://paper.design) canvas via MCP (brand → designers → critic → engineer), then ship a real landing page and a Remotion trailer.

Full judge-facing narrative, flow diagram, and agent tool table: **[SUBMISSION.md](./SUBMISSION.md)**.

## Stack

| Area | Tech |
|------|------|
| Site | Next.js 16, React 19, Tailwind CSS v4, TypeScript |
| Video | Remotion 4 (`video/`) — motion trailer + VO + music bed |

## Repo map

| Path | Purpose |
|------|---------|
| `app/`, `components/` | Production landing (Hero, Features, Gallery, CTA, nav) |
| `design-brief.json` | Brand tokens — palette, type, spacing, artboard roles |
| `CRITIC-REPORT.md` | Design critic output (grades, polish notes) |
| `ENGINEER-LOG.md` | Paper → React traceability |
| `VIDEO-SCRIPT.md`, `SOCIAL-POSTS.md` | Demo script and social copy |
| `video/` | Remotion project; renders to `video/out/` |

## Run the site

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint
```

## Run / render the trailer

```bash
cd video
npm install
npm run dev              # Remotion Studio
npm run render:launch    # e.g. out/paper-studio-launch.mp4
```

Voiceover and bed generation (if you use the provided scripts): see `video/package.json` (`vo`, `bed`).

## Design direction

**Signage** mood: ink (`#0A0A0A`) and chrome yellow (`#FFD400`) on white; Inter (display/body), Instrument Serif (editorial), JetBrains Mono (meta). Details live in `design-brief.json`.

## License / usage

Private hackathon project unless you add a license.
