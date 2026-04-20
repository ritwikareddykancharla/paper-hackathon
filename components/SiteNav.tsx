export function SiteNav() {
  return (
    <nav className="w-full border-b border-hairline bg-ground">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between py-6 px-16">
        <div className="flex items-center gap-2.5">
          <div
            aria-hidden
            className="size-3.5 shrink-0 bg-ink"
            style={{ transform: "rotate(45deg)" }}
          />
          <span className="font-display text-[18px] font-extrabold tracking-[-0.02em] text-ink">
            Paper Canvas
          </span>
          <span className="ml-1 rounded-sm bg-accent px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink">
            MCP
          </span>
        </div>
        <div className="flex items-center gap-10">
          <a
            href="#agents"
            className="font-sans text-sm font-medium text-ink hover:text-ink/70"
          >
            Agents
          </a>
          <a
            href="#gallery"
            className="font-sans text-sm font-medium text-ink hover:text-ink/70"
          >
            Gallery
          </a>
          <a
            href="#docs"
            className="font-sans text-sm font-medium text-ink hover:text-ink/70"
          >
            Docs
          </a>
          <a
            href="#changelog"
            className="font-sans text-sm font-medium text-ash hover:text-ink"
          >
            Changelog
          </a>
          <a
            href="#start"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-sans text-[13px] font-semibold text-ground transition-transform hover:-translate-y-px"
          >
            <span>Start a flow</span>
            <span className="text-accent">→</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
