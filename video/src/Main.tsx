import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Series,
  staticFile,
} from "remotion";
import { SHOTS, TOKENS, TOTAL_FRAMES } from "./Tokens";
import {
  ShotAgents,
  ShotBrief,
  ShotBuild,
  ShotColdOpen,
  ShotCritic,
  ShotPayoff,
} from "./shots";

// VO clip lengths in frames at 30fps (measured from regenerated MP3 byte sizes).
const VO = {
  coldOpen: { file: "audio/shot01.mp3", frames: 115 },
  brief: { file: "audio/shot02.mp3", frames: 165 },
  agents: { file: "audio/shot03.mp3", frames: 145 },
  critic: { file: "audio/shot04.mp3", frames: 135 },
  build: { file: "audio/shot05.mp3", frames: 150 },
  payoff: { file: "audio/shot06.mp3", frames: 165 },
} as const;

const SHOT_ORDER = [
  "coldOpen",
  "brief",
  "agents",
  "critic",
  "build",
  "payoff",
] as const;

const shotStart = (key: (typeof SHOT_ORDER)[number]): number => {
  let total = 0;
  for (const k of SHOT_ORDER) {
    if (k === key) return total;
    total += SHOTS[k];
  }
  return total;
};

const voIntervals = SHOT_ORDER.map((key) => {
  const v = VO[key];
  return [shotStart(key), shotStart(key) + v.frames] as const;
});

function isVoiceoverFrame(frame: number): boolean {
  return voIntervals.some(([a, b]) => frame >= a && frame < b);
}

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: TOKENS.ground }}>
      <Series>
        <Series.Sequence durationInFrames={SHOTS.coldOpen}>
          <ShotColdOpen />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOTS.brief}>
          <ShotBrief />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOTS.agents}>
          <ShotAgents />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOTS.critic}>
          <ShotCritic />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOTS.build}>
          <ShotBuild />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOTS.payoff}>
          <ShotPayoff />
        </Series.Sequence>
      </Series>

      {/* Launch-style music bed — loops under the full composition */}
      <Sequence from={0} durationInFrames={TOTAL_FRAMES} name="music-bed">
        <Audio
          src={staticFile("audio/bed.mp3")}
          loop
          volume={(frame) => (isVoiceoverFrame(frame) ? 0.06 : 0.17)}
        />
      </Sequence>

      {SHOT_ORDER.map((key) => {
        const vo = VO[key];
        return (
          <Sequence
            key={key}
            from={shotStart(key)}
            durationInFrames={vo.frames}
            name={`vo-${key}`}
          >
            <Audio src={staticFile(vo.file)} volume={1} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
