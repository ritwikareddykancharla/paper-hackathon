export const TOKENS = {
  ground: "#FFFFFF",
  ink: "#0A0A0A",
  ink2: "#1A1A1A",
  accent: "#FFD400",
  ash: "#6B6B6B",
  ash2: "#A0A0A0",
  hairline: "#EDEDED",
  hairline2: "#D8D8D8",
  signal: "#E11D1D",
  phosphor: "#3EFFA8",
} as const;

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SHOTS = {
  coldOpen: 130,
  brief: 175,
  agents: 185,
  critic: 185,
  build: 160,
  payoff: 175,
} as const;

export const TOTAL_FRAMES = Object.values(SHOTS).reduce((a, b) => a + b, 0);
