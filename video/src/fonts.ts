import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetbrains } from "@remotion/google-fonts/JetBrainsMono";

export const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800", "900"],
}).fontFamily;

export const mono = loadJetbrains("normal", {
  weights: ["400", "500", "600", "700"],
}).fontFamily;
