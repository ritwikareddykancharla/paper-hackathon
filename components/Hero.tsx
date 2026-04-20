type AgentStep = {
  index: string;
  name: string;
  state: "done" | "live" | "queued" | "idle";
  note: string;
};

const AGENT_STEPS: AgentStep[] = [
  {
    index: "01",
    name: "brand",
    state: "done",
    note: "committed palette: ink · chrome yellow · white",
  },
  {
    index: "02",
    name: "hero",
    state: "live",
    note: "placing 140px display type…",
  },
  {
    index: "03",
    name: "features",
    state: "queued",
    note: "waiting for hero handoff",
  },
  {
    index: "04",
    name: "engineer",
    state: "idle",
    note: "will ship to /app when approved",
  },
];

function StateBadge({ state }: { state: AgentStep["state"] }) {
  if (state === "live") {
    return (
      <span className="ml-auto shrink-0 rounded-sm bg-accent px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-ink">
        live
      </span>
    );
  }
  return (
    <span className="ml-auto shrink-0 rounded-sm border border-[#2A2A2A] px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-ash">
      {state}
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative w-full bg-ground">
      {/* Hero body */}
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-24 pt-20 pb-0">
        {/* LIVE pill + meta */}
        <div className="flex items-center gap-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5">
            <span
              className="size-2 shrink-0 rounded-full bg-signal"
              style={{
                animation: "pulse 1.6s ease-in-out infinite",
              }}
            />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ground">
              LIVE · 4 AGENTS ON CANVAS
            </span>
          </div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ash">
            // MCP × AI × GPU
          </span>
        </div>

        {/* Display headline */}
        <h1 className="flex flex-col gap-2">
          <span className="font-display text-[140px] font-black leading-[120px] tracking-[-0.045em] text-ink">
            Your canvas,
          </span>
          <span className="flex items-center gap-6">
            <span className="font-display text-[140px] font-black leading-[120px] tracking-[-0.045em] text-ink">
              now a
            </span>
            <span
              className="inline-flex items-center rounded-xl bg-accent px-7 py-1"
              style={{ transform: "rotate(-2deg)" }}
            >
              <span className="font-display text-[140px] font-black leading-[120px] tracking-[-0.045em] text-ink">
                teammate.
              </span>
            </span>
          </span>
        </h1>

        {/* Serif whisper */}
        <div className="flex max-w-[720px] flex-col gap-1 pt-2">
          <span className="font-serif text-[34px] italic leading-[44px] text-ink">
            four agents just designed this page.
          </span>
          <span className="font-serif text-[34px] italic leading-[44px] text-ash">
            — want to watch the replay?
          </span>
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-5 pt-4">
          <a
            href="#start"
            className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-[18px] font-sans text-[17px] font-bold tracking-[-0.01em] text-ink transition-transform hover:-translate-y-px"
          >
            <span>Start a flow</span>
            <span>→</span>
          </a>
          <a
            href="#replay"
            className="inline-flex items-center gap-2.5 px-1 py-[18px] font-sans text-[17px] font-semibold tracking-[-0.01em] text-ink"
          >
            <span className="underline decoration-2 underline-offset-4">
              Watch the replay
            </span>
            <span>▸</span>
          </a>
          <div className="ml-2 flex items-center gap-2.5 border-l border-hairline pl-6">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ash">
              No credit card · Free for OSS
            </span>
          </div>
        </div>
      </div>

      {/* Agent log strip */}
      <div className="mt-16 w-full bg-ink">
        <div className="mx-auto flex max-w-[1440px] flex-col px-24 py-6">
          <div className="flex items-center justify-between pb-4">
            <div className="flex items-center gap-2.5">
              <span className="size-2 shrink-0 rounded-full bg-accent" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ground">
                paper://flow/landing-page · 4 agents · live
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ash">
              t+00:47
            </span>
          </div>
          <div className="flex gap-px border border-[#1A1A1A] bg-[#1A1A1A]">
            {AGENT_STEPS.map((step) => (
              <div
                key={step.index}
                className="flex min-w-0 shrink grow basis-0 flex-col gap-1.5 overflow-clip bg-ink px-5 py-[18px]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-[10px] font-semibold tracking-[0.14em] ${
                      step.state === "done" || step.state === "live"
                        ? "text-accent"
                        : "text-ash"
                    }`}
                  >
                    {step.index}
                  </span>
                  <span className="font-sans text-[13px] font-bold tracking-[-0.01em] text-ground">
                    {step.name}
                  </span>
                  <StateBadge state={step.state} />
                </div>
                <span
                  className={`font-sans text-xs ${
                    step.state === "live" ? "text-[#E5E5E5]" : "text-ash"
                  }`}
                >
                  {step.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
