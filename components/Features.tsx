type Feature = {
  index: string;
  kicker: string;
  title: string;
  body: string;
  chip: string;
};

const FEATURES: Feature[] = [
  {
    index: "01",
    kicker: "parallel",
    title: "Multi-agent flows.",
    body: "Route work to the right specialist: one agent sets the palette, three compose sections, a fourth critiques. One canvas, many hands, zero glue code.",
    chip: "Task × Task × Task",
  },
  {
    index: "02",
    kicker: "protocol",
    title: "MCP-native by design.",
    body: "Any agent that speaks the Model Context Protocol can join the canvas — read nodes, write HTML, take screenshots. No adapters, no custom SDK, no lock-in.",
    chip: "write_html • get_screenshot",
  },
  {
    index: "03",
    kicker: "webgl",
    title: "Shaders as primitives.",
    body: "GPU gradients, mesh fields and noise aren't exports — they're real surfaces on the canvas. Agents compose them like rectangles and text. Ship pixels, not PNGs.",
    chip: "mesh • noise • grain",
  },
];

export function Features() {
  return (
    <section className="w-full bg-ground">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-24 py-24">
        <header className="flex max-w-[900px] flex-col gap-4">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ash">
            // 02 — Why Paper
          </span>
          <div className="flex flex-col">
            <span className="font-display text-[72px] font-black leading-[76px] tracking-[-0.04em] text-ink">
              Three ways to
            </span>
            <div className="flex flex-wrap items-baseline gap-5">
              <span className="font-display text-[72px] font-black leading-[76px] tracking-[-0.04em] text-ink">
                orchestrate
              </span>
              <span className="font-serif text-[56px] italic leading-[76px] tracking-[-0.04em] text-ash">
                — choose one.
              </span>
            </div>
          </div>
        </header>

        <div className="flex items-start gap-12 border-t-2 border-ink pt-6">
          {FEATURES.map((f) => (
            <article
              key={f.index}
              className="flex min-w-0 shrink grow basis-0 flex-col gap-5"
            >
              <div className="flex items-baseline gap-3">
                <span
                  className={`font-display text-[88px] font-black leading-[80px] tracking-[-0.05em] ${
                    f.index === "01" ? "text-accent" : "text-ink"
                  }`}
                >
                  {f.index}
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ash">
                  {f.kicker}
                </span>
              </div>
              <h3 className="font-display text-[28px] font-extrabold leading-[32px] tracking-[-0.02em] text-ink">
                {f.title}
              </h3>
              <p className="max-w-[320px] font-sans text-base leading-[24px] text-[#4A4A4A]">
                {f.body}
              </p>
              {/* Critic fix #1: unify meta-chip treatment to outlined ink-on-white */}
              <div className="flex items-center gap-2.5 pt-2">
                <span className="rounded-sm border border-ink px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                  {f.chip}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
