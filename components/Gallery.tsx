type Tile = {
  index: string;
  role: string;
  shader: string;
  title: string;
  caption: string;
  background: string;
  meta: {
    kickerClass: string;
    chipClass: string;
    chipTextClass: string;
    titleClass: string;
    captionClass: string;
  };
};

/**
 * Shader recipes copied verbatim from the Paper canvas so the React build
 * matches the design pixel-closely. These are the GPU "primitives" the
 * gallery advertises — they belong to the product content, not brand
 * chrome, per the `shaderArtworkException` rule in design-brief.json.
 */
const TILES: Tile[] = [
  {
    index: "01",
    role: "brand",
    shader: "mesh",
    title: "Brand",
    caption: "picks the palette before anyone starts.",
    background:
      "radial-gradient(circle farthest-corner at 28% 22% in oklab, oklab(95% -0.013 0.093) 0%, oklab(88.1% -0.013 0.180) 38%, oklab(70.7% 0.061 0.144) 82%, oklab(48.6% 0.050 0.099) 100%)",
    meta: {
      kickerClass: "text-ink",
      chipClass: "bg-[#0A0A0A1F]",
      chipTextClass: "text-ink",
      titleClass: "text-ink",
      captionClass: "text-ink",
    },
  },
  {
    index: "02",
    role: "hero",
    shader: "conic",
    title: "Hero",
    caption: "finds the headline the brand was missing.",
    background:
      "radial-gradient(circle farthest-corner at 75% 22% in oklab, oklab(100% 0 0) 0%, oklab(92.2% 0 0) 20%, oklab(52.8% 0 0) 45%, oklab(21.8% 0 0) 75%, oklab(14.5% 0 0) 100%)",
    meta: {
      kickerClass: "text-ground",
      chipClass: "bg-white/20",
      chipTextClass: "text-ink",
      titleClass: "text-ground",
      captionClass: "text-[#E5E5E5]",
    },
  },
  {
    index: "03",
    role: "critic",
    shader: "radial",
    title: "Critic",
    caption: "tells every other agent to try again.",
    background:
      "radial-gradient(circle farthest-corner at 70% 65% in oklab, oklab(74.3% 0.131 0.088) 0%, oklab(58.1% 0.198 0.106) 32%, oklab(40.3% 0.139 0.075) 68%, oklab(15.5% 0.036 0.015) 100%)",
    meta: {
      kickerClass: "text-ground",
      chipClass: "bg-white/20",
      chipTextClass: "text-ground",
      titleClass: "text-ground",
      captionClass: "text-[#FFD9D1]",
    },
  },
  {
    index: "04",
    role: "engineer",
    shader: "ship",
    title: "Engineer",
    caption: "turns the winning design into code by dinner.",
    background:
      "linear-gradient(140deg in oklab, oklab(14.5% -0.0001 0) 0%, oklab(20.5% -0.019 0.007) 30%, oklab(34.5% -0.065 0.029) 55%, oklab(88.7% -0.178 0.072) 100%)",
    meta: {
      kickerClass: "text-[#3EFFA8]",
      chipClass: "bg-[#3EFFA8]",
      chipTextClass: "text-ink",
      titleClass: "text-ground",
      captionClass: "text-[#B8F5D8]",
    },
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="w-full bg-ink">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-12 px-24 py-24">
        <header className="flex items-end justify-between gap-12">
          <div className="flex max-w-[900px] flex-col gap-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
              // 03 — The team
            </span>
            <div className="flex flex-col">
              <span className="font-display text-[72px] font-black leading-[76px] tracking-[-0.04em] text-ground">
                Meet the crew
              </span>
              <span className="font-serif text-[40px] italic leading-[52px] text-ash">
                — four specialists, one canvas.
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#2A2A2A] px-4 py-2.5">
            <span className="size-2 shrink-0 rounded-full bg-accent" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ground">
              all online
            </span>
          </div>
        </header>

        <div className="flex gap-6">
          {TILES.map((tile) => (
            <article
              key={tile.index}
              className="relative flex h-[380px] min-w-0 shrink grow basis-0 flex-col overflow-clip rounded-[20px] p-6"
              style={{ backgroundImage: tile.background }}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${tile.meta.kickerClass}`}
                >
                  {tile.index} · {tile.role}
                </span>
                <span
                  className={`rounded-sm px-2 py-1 ${tile.meta.chipClass}`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${tile.meta.chipTextClass}`}
                  >
                    {tile.shader}
                  </span>
                </span>
              </div>
              <div className="mt-auto flex flex-col gap-1.5">
                <h3
                  className={`font-display text-[44px] font-black leading-[44px] tracking-[-0.04em] ${tile.meta.titleClass}`}
                >
                  {tile.title}
                </h3>
                <p
                  className={`font-serif text-xl italic leading-[26px] ${tile.meta.captionClass}`}
                >
                  {tile.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
