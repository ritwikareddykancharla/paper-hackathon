// Generates voiceover MP3s for the 6 shots via ElevenLabs TTS.
// Reads ELEVENLABS_API_KEY from ../../.env (repo root).

import fs from "node:fs/promises";
import path from "node:path";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ENV_PATH = path.resolve(ROOT, "..", ".env");
const AUDIO_DIR = path.resolve(ROOT, "public", "audio");

function loadApiKey() {
  const text = readFileSync(ENV_PATH, "utf8");
  const match = text.match(/ELEVENLABS_API_KEY\s*=\s*"?([^"\r\n]+)"?/);
  if (!match) throw new Error(`ELEVENLABS_API_KEY not found in ${ENV_PATH}`);
  return match[1].trim();
}

// Jessica — playful, bright, warm American female (young). Launch-trailer energy.
const VOICE_ID = "cgSgspJ2msm6clMCkdW9";
const MODEL_ID = "eleven_turbo_v2_5";

const LINES = [
  {
    n: "01",
    shot: "COLD OPEN",
    text: "Four empty artboards. One brief. No humans designing.",
  },
  {
    n: "02",
    shot: "BRIEF",
    text: "The Brand Agent locks a signage mood. Ink, chrome yellow, Swiss editorial.",
  },
  {
    n: "03",
    shot: "AGENTS",
    text: "Four agents pick up the brief and draw on Paper live, through MCP.",
  },
  {
    n: "04",
    shot: "CRITIC",
    text: "A Critic Agent grades every artboard, then patches the canvas back.",
  },
  {
    n: "05",
    shot: "BUILD",
    text: "An Engineer Agent reads JSX out of Paper and ships Next.js.",
  },
  {
    n: "06",
    shot: "PAYOFF",
    text: "One canvas. Four agents. One build. Designed by agents, shipped by humans.",
  },
];

async function synthesize(apiKey, line) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text: line.text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.35,
        similarity_boost: 0.78,
        style: 0.45,
        use_speaker_boost: true,
      },
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`shot ${line.n} failed: HTTP ${res.status} — ${body}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const apiKey = loadApiKey();
  await fs.mkdir(AUDIO_DIR, { recursive: true });

  for (const line of LINES) {
    process.stdout.write(`shot ${line.n} (${line.shot}) ... `);
    const t0 = Date.now();
    const audio = await synthesize(apiKey, line);
    const out = path.join(AUDIO_DIR, `shot${line.n}.mp3`);
    await fs.writeFile(out, audio);
    const kb = (audio.length / 1024).toFixed(1);
    const ms = Date.now() - t0;
    console.log(`✓ ${kb}KB in ${ms}ms`);
  }
  console.log(`\nAll 6 clips written to ${AUDIO_DIR}`);
}

main().catch((err) => {
  console.error("\n❌", err.message);
  process.exit(1);
});
