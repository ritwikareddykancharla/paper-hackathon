# Narration — Paper Studio 30s trailer

Voice: **ElevenLabs · Jessica** + `eleven_turbo_v2_5` (young American female, bright launch energy)

Music: **ElevenLabs sound-generation** (`eleven_text_to_sound_v2`, `loop: true`) — upbeat electronic bed, ducked under VO in Remotion

---

## Shot 1 — COLD OPEN · 0:00 – 0:04

> Four empty artboards. One brief. No humans designing.

## Shot 2 — THE BRIEF · 0:04 – 0:10

> The Brand Agent locks a signage mood. Ink, chrome yellow, Swiss editorial.

## Shot 3 — FOUR AGENTS · 0:10 – 0:17

> Four agents pick up the brief and draw on Paper live, through MCP.

## Shot 4 — THE CRITIC · 0:17 – 0:22

> A Critic Agent grades every artboard, then patches the canvas back.

## Shot 5 — THE BUILD · 0:22 – 0:26

> An Engineer Agent reads JSX out of Paper and ships Next.js.

## Shot 6 — PAYOFF · 0:26 – 0:30

> One canvas. Four agents. One build. Designed by agents — shipped by humans.

---

## Generation settings (for the script)

- TTS model: `eleven_turbo_v2_5`
- voice_id: `cgSgspJ2msm6clMCkdW9` (Jessica)
- stability: 0.35 · similarity_boost: 0.78 · style: 0.45 · speaker_boost: true
- output_format: `mp3_44100_128`

- Music: `POST /v1/sound-generation` · model `eleven_text_to_sound_v2` · `loop: true` · `duration_seconds: 14`

Each shot is generated as its own audio clip so we can align exactly to the shot boundaries. Remotion mixes them via `<Audio>` with the correct `from` offset per clip.
