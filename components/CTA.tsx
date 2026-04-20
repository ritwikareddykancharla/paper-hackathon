export function CTA() {
  return (
    <section id="start" className="w-full bg-accent">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-16 px-24 pt-[120px] pb-14">
        <div className="flex flex-col items-start gap-8">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
            // 04 — your turn
          </span>
          <div className="flex flex-col">
            <span className="font-display text-[128px] font-black leading-[116px] tracking-[-0.05em] text-ink">
              Ready to make
            </span>
            <div className="flex flex-wrap items-baseline gap-6">
              <span className="font-display text-[128px] font-black leading-[116px] tracking-[-0.05em] text-ink">
                flows?
              </span>
              <span className="font-serif text-[56px] italic leading-[116px] tracking-[-0.05em] text-[#5A4200]">
                — or watch four agents make one.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-4">
            <a
              href="#flow"
              className="inline-flex items-center gap-3 rounded-full bg-ink px-9 py-[22px] font-sans text-xl font-bold tracking-[-0.01em] text-accent transition-transform hover:-translate-y-px"
            >
              <span>Start a flow</span>
              <span>→</span>
            </a>
            <a
              href="#docs"
              className="inline-flex items-center gap-2.5 px-2 py-[22px] font-sans text-lg font-semibold tracking-[-0.01em] text-ink"
            >
              <span className="underline decoration-2 underline-offset-4">
                Read the docs
              </span>
              <span>▸</span>
            </a>
            <div className="ml-3 flex items-center gap-2.5 border-l border-ink/25 pl-6">
              {/* Critic fix #2: mono meta line switched from ash to ink for contrast */}
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink">
                npm i @paper/canvas-mcp
              </span>
            </div>
          </div>
        </div>

        {/* Footer ribbon */}
        <footer className="flex flex-wrap items-center justify-between gap-12 border-t border-ink/20 pt-8">
          <div className="flex items-center gap-2.5">
            <div
              aria-hidden
              className="size-3 shrink-0 bg-ink"
              style={{ transform: "rotate(45deg)" }}
            />
            <span className="font-display text-[15px] font-extrabold tracking-[-0.02em] text-ink">
              Paper Canvas
            </span>
            <span className="ml-0.5 border-l border-ink/25 pl-2.5">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A4200]">
                v0.1 — hackathon build
              </span>
            </span>
          </div>
          <div className="flex items-center gap-8">
            {["brand", "hero", "critic", "engineer"].map((label) => (
              <span
                key={label}
                className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink"
              >
                {label}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A4200]">
            Designed by agents, shipped by humans.
          </span>
        </footer>
      </div>
    </section>
  );
}
