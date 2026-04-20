// Generates a seamless looping MP3 bed via ElevenLabs sound-generation.
// Reads ELEVENLABS_API_KEY from ../../.env

import fs from "node:fs/promises";
import path from "node:path";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ENV_PATH = path.resolve(ROOT, "..", ".env");
const OUT = path.resolve(ROOT, "public", "audio", "bed.mp3");

function loadApiKey() {
  const text = readFileSync(ENV_PATH, "utf8");
  const match = text.match(/ELEVENLABS_API_KEY\s*=\s*"?([^"\r\n]+)"?/);
  if (!match) throw new Error(`ELEVENLABS_API_KEY not found in ${ENV_PATH}`);
  return match[1].trim();
}

async function main() {
  const apiKey = loadApiKey();
  await fs.mkdir(path.dirname(OUT), { recursive: true });

  const url =
    "https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({
      text: "Seamless looping upbeat electronic background for a Silicon Valley product launch trailer. Driving four-on-the-floor kick, airy supersaw chords, subtle sidechain pump, bright hi-hats, modern and optimistic, instrumental only, no vocals, no voice, no speech, no sudden silence, continuous energy, 118 BPM",
      model_id: "eleven_text_to_sound_v2",
      loop: true,
      duration_seconds: 14,
      prompt_influence: 0.32,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`sound-generation failed: HTTP ${res.status} — ${body}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(OUT, buf);
  console.log(`✓ bed.mp3 → ${OUT} (${(buf.length / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error("❌", err.message);
  process.exit(1);
});
