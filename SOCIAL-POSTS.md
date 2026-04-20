# Social posts — required for the Paper hackathon prize pool

The brief says a social post is **required to qualify**. Drafts below are tuned for each platform. Tag `@paper` and link the Loom or upload the MP4 natively.

---

## X / Twitter — primary submission post

Use this as the main tweet. Native video upload always beats YouTube/Loom links on X's algorithm. Keep the thread short (3 tweets max) so judges and voters can consume it in one breath.

### Tweet 1 (the hook — this is the one judges will see)

> Four empty Paper artboards. One brief. Zero humans designing.
>
> I wired four agents to @paper through MCP — a Brand Agent, two Designers, a Critic, and an Engineer — and let them ship a landing page together. The canvas is their shared workspace.
>
> Built for the Paper Connected Canvas hackathon 👇
>
> [attach 30s video]

### Tweet 2 (the build)

> The flow:
>
> 1. Brand Agent commits to a mood → `design-brief.json`
> 2. Designer Agents draw on Paper live via `write_html` / `update_styles`
> 3. Critic Agent grades each artboard, patches the canvas back
> 4. Engineer Agent calls `get_jsx` → Next.js 16 + Tailwind v4
>
> One canvas, four roles, one build.

### Tweet 3 (the meta)

> The landing page itself has a live agent-log strip at the bottom — because the thing being sold isn't a product, it's the agents that built it.
>
> Designed by agents. Shipped by humans.
>
> Code + writeup: [repo link]

### Hashtag / tag policy

- Always include: `@paper`
- Good fits: `#PaperHackathon` `#MCP` `#AIAgents`
- Skip generic hashtags like `#AI #DesignTwitter` — they dilute the algorithmic signal and the post is already on-topic.

---

## LinkedIn — single post (long-form works better here)

LinkedIn rewards paragraph-shape posts with one line breaks between thoughts. No emojis at the start. Native video upload, not a Loom link.

> I spent the weekend on the Paper Connected Canvas hackathon. The brief was simple: find a new flow between agents and a canvas. I built a four-agent design studio that ships a real landing page — with one agent per role.
>
> A Brand Agent sets the mood and commits tokens to `design-brief.json`. Two Designer Agents draw on the Paper canvas in parallel through MCP — `write_html`, `update_styles`, `get_screenshot`. A Critic Agent screenshots every artboard, grades it like an art director, and patches the canvas back with `update_styles`. An Engineer Agent then calls `get_jsx` in Tailwind format and produces Next.js 16 + React 19 components, one per artboard.
>
> The interesting part is that Paper isn't used as a Figma-style export target. The canvas is the shared workspace the agents operate on. You can literally watch the yellow marker chip land on the word "teammate." in the hero — that's an agent's decision, not a template.
>
> Open questions I'm sitting with:
>
> - Canvas-as-shared-memory for agents is a more natural fit than a Slack-style chat log. Worth exploring further.
> - The Critic pass (grade → `update_styles` patch) is the most novel loop here. It catches exactly the things a human designer would flag in a review.
> - The meta bit: the landing page has a live agent-log strip at the bottom, because the thing I'm selling is the agents themselves.
>
> 30-second walkthrough below. Repo, design brief, Critic report, and Engineer log are all in the post.
>
> Built with @Paper + MCP + Cursor + Next.js 16 + Tailwind v4.

---

## Engagement playbook (for the Community Favorite prizes)

The brief has a separate prize pool for **most engagement** (1st = $500, 2nd/3rd = $250). Three mechanics reliably move that number:

1. **Post the tweet, then immediately quote-tweet a single frame from the video.** The quote-tweet doubles the surface area without looking spammy.
2. **Reply to your own tweet within 10 minutes with the repo link as plain text.** X de-ranks tweets with links in the first body; putting it in a reply usually restores reach.
3. **Don't DM friends to like the post.** Judges can sniff coordinated inauthentic amplification. Do ask 2-3 people who would actually tweet about this to quote-retweet with their take — organic amplification is fine.
4. **Tag the Paper team account and one person from the team who you've seen post about agents.** Mentioning them in the thread, not the main tweet, keeps the main post algorithmically clean.

---

## Short description (one-liner for the submission form)

Use this if the form asks for a short project description:

> **Paper Studio** — a four-agent design team (Brand, Designers, Critic, Engineer) that collaborates on a single Paper canvas via MCP and ships a real Next.js landing page. The canvas is the shared workspace; the Critic grades it; the Engineer reads JSX out of Paper and compiles it into production code. One build, four roles.
