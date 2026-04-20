import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TOKENS } from "./Tokens";
import { inter, mono } from "./fonts";

const displayStyle: React.CSSProperties = {
  fontFamily: inter,
  fontWeight: 900,
  letterSpacing: "-0.045em",
  lineHeight: 0.86,
  color: TOKENS.ink,
};

const monoStyle: React.CSSProperties = {
  fontFamily: mono,
  fontWeight: 500,
  letterSpacing: "0.12em",
  color: TOKENS.ash,
};

// ---------- Shot 1 — COLD OPEN ----------
export const ShotColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrowOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  const headlineWords = ["FOUR", "EMPTY", "ARTBOARDS."];
  const chip = spring({
    frame: frame - 72,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const metaOpacity = interpolate(frame, [92, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: TOKENS.ground, padding: 96 }}>
      <div
        style={{
          ...monoStyle,
          fontSize: 22,
          letterSpacing: "0.14em",
          opacity: eyebrowOpacity,
        }}
      >
        PAPER × MCP · CONNECTED CANVAS HACKATHON
      </div>

      <div
        style={{
          marginTop: 180,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {headlineWords.map((w, i) => {
          const localFrame = frame - (22 + i * 9);
          const y = interpolate(localFrame, [0, 18], [60, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const o = interpolate(localFrame, [0, 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <span
              key={w}
              style={{
                ...displayStyle,
                fontSize: 220,
                transform: `translateY(${y}px)`,
                opacity: o,
                display: "block",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 96,
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            transform: `translateX(${interpolate(chip, [0, 1], [-120, 0])}px) rotate(-3deg)`,
            opacity: chip,
            background: TOKENS.accent,
            color: TOKENS.ink,
            fontFamily: mono,
            fontWeight: 700,
            fontSize: 24,
            padding: "12px 22px",
            letterSpacing: "0.08em",
            boxShadow: "6px 6px 0 rgba(10,10,10,0.08)",
          }}
        >
          ONE BRIEF.
        </div>
        <div
          style={{
            ...monoStyle,
            fontSize: 24,
            letterSpacing: "0.14em",
            opacity: metaOpacity,
            color: TOKENS.ink,
            fontWeight: 700,
          }}
        >
          NO HUMANS DESIGNING.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Shot 2 — THE BRIEF ----------
const ARTBOARDS = ["01 — HERO", "02 — FEATURES", "03 — GALLERY", "04 — CTA"];

export const ShotBrief: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrow = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });
  const headline = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const progress = interpolate(frame, [30, 160], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: TOKENS.ground, padding: 96 }}>
      <div
        style={{ ...monoStyle, fontSize: 20, opacity: eyebrow, color: TOKENS.ash }}
      >
        BRAND AGENT · COMMITTING TOKENS
      </div>

      <div
        style={{
          ...displayStyle,
          fontSize: 120,
          marginTop: 28,
          opacity: headline,
          transform: `translateY(${interpolate(headline, [0, 1], [24, 0])}px)`,
        }}
      >
        SIGNAGE.<span style={{ color: TOKENS.ash2 }}> INK × YELLOW.</span>
      </div>

      {/* 4 artboards in a row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 28,
          marginTop: 72,
        }}
      >
        {ARTBOARDS.map((label, i) => {
          const local = frame - (40 + i * 12);
          const draw = spring({
            frame: local,
            fps,
            config: { damping: 20, stiffness: 140 },
          });
          const chipLocal = frame - (110 + i * 8);
          const chipOpacity = interpolate(chipLocal, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={label}
              style={{
                aspectRatio: "3 / 4",
                border: `2px solid ${TOKENS.ink}`,
                background: TOKENS.ground,
                padding: 18,
                transform: `translateY(${interpolate(draw, [0, 1], [40, 0])}px) scale(${interpolate(draw, [0, 1], [0.94, 1])})`,
                opacity: draw,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* hairline skeleton lines to evoke an empty artboard */}
              <div
                style={{
                  height: 2,
                  background: TOKENS.hairline,
                  width: "60%",
                  marginBottom: 14,
                }}
              />
              <div
                style={{
                  height: 2,
                  background: TOKENS.hairline,
                  width: "40%",
                  marginBottom: 80,
                }}
              />
              <div
                style={{
                  height: 2,
                  background: TOKENS.hairline,
                  width: "80%",
                  marginBottom: 10,
                }}
              />
              <div
                style={{
                  height: 2,
                  background: TOKENS.hairline,
                  width: "55%",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 18,
                  bottom: 18,
                  ...monoStyle,
                  fontSize: 14,
                  color: TOKENS.ink,
                  fontWeight: 700,
                  opacity: chipOpacity,
                }}
              >
                {label}
              </div>
            </div>
          );
        })}
      </div>

      {/* progress bar */}
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 80,
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            ...monoStyle,
            color: TOKENS.ink,
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          BRIEF · LANDING PAGE · AI AGENTS · VIA MCP
        </div>
        <div
          style={{
            flex: 1,
            height: 3,
            background: TOKENS.hairline,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              width: `${progress * 100}%`,
              background: TOKENS.ink,
            }}
          />
        </div>
        <div
          style={{
            ...monoStyle,
            color: TOKENS.ink,
            fontWeight: 700,
            fontSize: 16,
            minWidth: 60,
            textAlign: "right",
          }}
        >
          {Math.round(progress * 100)}%
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Shot 3 — THE AGENTS ----------
type AgentCard = {
  n: string;
  role: string;
  status: "DONE" | "LIVE" | "QUEUED";
  tool: string;
};

const AGENTS: AgentCard[] = [
  { n: "01", role: "BRAND", status: "DONE", tool: "design-brief.json" },
  { n: "02", role: "DESIGN", status: "LIVE", tool: "write_html()" },
  { n: "03", role: "CRITIC", status: "LIVE", tool: "update_styles()" },
  { n: "04", role: "ENGINEER", status: "QUEUED", tool: "get_jsx()" },
];

const statusColor = (s: AgentCard["status"]) =>
  s === "DONE" ? TOKENS.ink : s === "LIVE" ? TOKENS.accent : TOKENS.ash2;

export const ShotAgents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ background: TOKENS.ground, padding: 96 }}>
      <div style={{ ...monoStyle, fontSize: 20 }}>
        ORCHESTRATOR · DISPATCHING ROLES
      </div>

      <div
        style={{
          ...displayStyle,
          fontSize: 150,
          marginTop: 24,
          opacity: headlineSpring,
          transform: `translateY(${interpolate(headlineSpring, [0, 1], [24, 0])}px)`,
        }}
      >
        FOUR AGENTS.
        <br />
        <span style={{ color: TOKENS.ash2 }}>ONE CANVAS.</span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          marginTop: 72,
        }}
      >
        {AGENTS.map((a, i) => {
          const local = frame - (20 + i * 10);
          const appear = spring({
            frame: local,
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          // LIVE blink
          const blink = a.status === "LIVE" ? Math.abs(Math.sin(frame / 6)) : 1;
          return (
            <div
              key={a.role}
              style={{
                background: TOKENS.ink,
                color: TOKENS.ground,
                padding: 28,
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: appear,
                transform: `translateY(${interpolate(appear, [0, 1], [40, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    ...monoStyle,
                    color: TOKENS.ash2,
                    fontWeight: 700,
                    fontSize: 16,
                  }}
                >
                  {a.n}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    ...monoStyle,
                    fontSize: 14,
                    color: TOKENS.ground,
                    fontWeight: 700,
                    padding: "4px 10px",
                    border: `1px solid ${statusColor(a.status)}`,
                  }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      background: statusColor(a.status),
                      opacity: blink,
                    }}
                  />
                  {a.status}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: inter,
                    fontWeight: 800,
                    fontSize: 52,
                    letterSpacing: "-0.035em",
                    lineHeight: 1,
                  }}
                >
                  {a.role}
                </div>
                <div
                  style={{
                    ...monoStyle,
                    color: TOKENS.ash2,
                    fontSize: 14,
                    marginTop: 14,
                    fontWeight: 500,
                  }}
                >
                  {a.tool}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 96,
          right: 96,
          ...monoStyle,
          fontSize: 14,
          color: TOKENS.ash,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>MCP: paper-mcp-server</span>
        <span>ARTBOARDS: 4</span>
        <span>TOOL CALLS: 63</span>
        <span>LIVE</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Shot 4 — THE CRITIC ----------
const GRADES = [
  { section: "HERO", grade: "A", bar: 0.94 },
  { section: "FEATURES", grade: "A-", bar: 0.9 },
  { section: "GALLERY", grade: "A+", bar: 0.98 },
  { section: "CTA", grade: "A", bar: 0.94 },
];

export const ShotCritic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrow = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });
  const headlineSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const stampSpring = spring({
    frame: frame - 110,
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ background: TOKENS.ground, padding: 96 }}>
      <div style={{ ...monoStyle, fontSize: 20, opacity: eyebrow }}>
        CRITIC AGENT · SCREENSHOT + GRADE + PATCH
      </div>

      <div
        style={{
          ...displayStyle,
          fontSize: 140,
          marginTop: 24,
          opacity: headlineSpring,
          transform: `translateY(${interpolate(headlineSpring, [0, 1], [24, 0])}px)`,
        }}
      >
        GRADED LIKE <span style={{ color: TOKENS.signal }}>AN ART DIRECTOR.</span>
      </div>

      <div style={{ marginTop: 64, display: "flex", flexDirection: "column", gap: 20 }}>
        {GRADES.map((g, i) => {
          const local = frame - (28 + i * 12);
          const appear = spring({
            frame: local,
            fps,
            config: { damping: 16, stiffness: 140 },
          });
          const barFill = interpolate(local, [18, 42], [0, g.bar], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={g.section}
              style={{
                display: "grid",
                gridTemplateColumns: "240px 1fr 160px",
                alignItems: "center",
                gap: 28,
                opacity: appear,
                transform: `translateX(${interpolate(appear, [0, 1], [-40, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: inter,
                  fontWeight: 800,
                  fontSize: 56,
                  color: TOKENS.ink,
                  letterSpacing: "-0.02em",
                }}
              >
                {g.section}
              </div>
              <div style={{ height: 14, background: TOKENS.hairline, position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: `${barFill * 100}%`,
                    background: TOKENS.ink,
                  }}
                />
              </div>
              <div
                style={{
                  fontFamily: inter,
                  fontWeight: 900,
                  fontSize: 72,
                  color: TOKENS.ink,
                  textAlign: "right",
                }}
              >
                {g.grade}
              </div>
            </div>
          );
        })}
      </div>

      {/* SHIP stamp */}
      <div
        style={{
          position: "absolute",
          right: 110,
          bottom: 110,
          transform: `scale(${stampSpring}) rotate(-10deg)`,
          opacity: stampSpring,
        }}
      >
        <div
          style={{
            border: `6px solid ${TOKENS.signal}`,
            color: TOKENS.signal,
            fontFamily: inter,
            fontWeight: 900,
            fontSize: 80,
            padding: "18px 42px",
            letterSpacing: "0.02em",
          }}
        >
          SHIP.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Shot 5 — THE BUILD ----------
export const ShotBuild: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  const codeLines = [
    "export const Hero = () => (",
    "  <section className=\"bg-ground\">",
    "    <h1 className=\"display text-ink\">",
    "      teammate.",
    "    </h1>",
    "    <AgentStrip />",
    "  </section>",
    ");",
  ];

  return (
    <AbsoluteFill style={{ background: TOKENS.ground }}>
      <div style={{ display: "flex", height: "100%" }}>
        {/* LEFT — canvas */}
        <div
          style={{
            flex: 1,
            background: TOKENS.ground,
            padding: 72,
            borderRight: `2px solid ${TOKENS.ink}`,
            position: "relative",
            transform: `translateX(${interpolate(reveal, [0, 1], [-40, 0])}px)`,
            opacity: reveal,
          }}
        >
          <div style={{ ...monoStyle, fontSize: 18, color: TOKENS.ash }}>CANVAS · PAPER</div>
          <div
            style={{
              ...displayStyle,
              fontSize: 180,
              marginTop: 120,
              lineHeight: 0.9,
            }}
          >
            team
            <br />
            mate.
          </div>
          <div
            style={{
              position: "absolute",
              top: 140,
              right: 96,
              background: TOKENS.accent,
              color: TOKENS.ink,
              ...monoStyle,
              fontSize: 18,
              fontWeight: 700,
              padding: "10px 16px",
              transform: `rotate(-4deg) scale(${interpolate(reveal, [0.3, 1], [0, 1], { extrapolateLeft: "clamp" })})`,
            }}
          >
            AGENT PICK
          </div>
        </div>

        {/* RIGHT — code */}
        <div
          style={{
            flex: 1,
            background: TOKENS.ink,
            color: TOKENS.ground,
            padding: 72,
            transform: `translateX(${interpolate(reveal, [0, 1], [40, 0])}px)`,
            opacity: reveal,
          }}
        >
          <div
            style={{
              fontFamily: mono,
              fontSize: 18,
              color: TOKENS.ash2,
              letterSpacing: "0.12em",
            }}
          >
            CODE · NEXT.JS 16 + TAILWIND v4
          </div>
          <pre
            style={{
              fontFamily: mono,
              fontSize: 24,
              marginTop: 48,
              color: TOKENS.ground,
              lineHeight: 1.5,
              whiteSpace: "pre",
            }}
          >
            {codeLines
              .map((ln, i) => {
                const local = frame - (14 + i * 6);
                const o = interpolate(local, [0, 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return { ln, o };
              })
              .map((row, i) => (
                <span
                  key={i}
                  style={{ display: "block", opacity: row.o, color: row.ln.trim().startsWith("//") ? TOKENS.ash2 : TOKENS.ground }}
                >
                  {row.ln}
                </span>
              ))}
          </pre>

          <div
            style={{
              marginTop: 48,
              fontFamily: mono,
              fontSize: 22,
              color: TOKENS.phosphor,
              letterSpacing: "0.1em",
              opacity: interpolate(frame, [72, 92], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            ✓ npm run build — Compiled successfully
          </div>
        </div>
      </div>

      {/* Center ribbon */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            background: TOKENS.accent,
            color: TOKENS.ink,
            fontFamily: inter,
            fontWeight: 900,
            fontSize: 72,
            padding: "18px 42px",
            letterSpacing: "-0.02em",
            transform: `scale(${interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            boxShadow: "10px 10px 0 rgba(10,10,10,0.15)",
          }}
        >
          ONE BUILD.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Shot 6 — PAYOFF ----------
export const ShotPayoff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgReveal = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  });

  const designedSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const shippedOpacity = interpolate(frame, [56, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(90deg, ${TOKENS.accent} ${bgReveal * 100}%, ${TOKENS.ground} ${bgReveal * 100}%)`,
        padding: 96,
      }}
    >
      <div
        style={{
          ...monoStyle,
          fontSize: 22,
          color: TOKENS.ink,
          fontWeight: 700,
          letterSpacing: "0.14em",
          opacity: bgReveal,
        }}
      >
        PAPER STUDIO · SUBMISSION · 2026
      </div>

      <div
        style={{
          ...displayStyle,
          fontSize: 200,
          marginTop: 240,
          opacity: designedSpring,
          transform: `translateY(${interpolate(designedSpring, [0, 1], [60, 0])}px)`,
        }}
      >
        DESIGNED
        <br />
        BY AGENTS.
      </div>

      <div
        style={{
          ...displayStyle,
          fontSize: 84,
          marginTop: 36,
          opacity: shippedOpacity,
          color: TOKENS.ink,
        }}
      >
        SHIPPED BY HUMANS.
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 96,
          left: 96,
          right: 96,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          ...monoStyle,
          fontSize: 20,
          color: TOKENS.ink,
          fontWeight: 700,
          letterSpacing: "0.14em",
          opacity: bgReveal,
        }}
      >
        <span>PAPER × MCP</span>
        <span>ONE CANVAS · FOUR AGENTS · ONE BUILD</span>
        <span>{"→"}</span>
      </div>
    </AbsoluteFill>
  );
};
