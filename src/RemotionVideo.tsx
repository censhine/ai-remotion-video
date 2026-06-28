import React from "react";
import { Composition, Sequence, Audio, staticFile, useCurrentFrame } from "remotion";
import "./theme.css";
import {
  SCENES,
  TOTAL_DURATION,
  FPS,
  WIDTH,
  HEIGHT,
} from "./scenes.config";
import SubtitleTrack from "./SubtitleTrack";

const HUB_HUD: React.FC = () => {
  const frame = useCurrentFrame();
  const ci = SCENES.findIndex((s) => frame < s.end);
  const idx = ci === -1 ? SCENES.length - 1 : ci;
  return (
    <>
      <div className="hud">
        <div className="left">
          <span className="tag">REMOTION</span>
          <span className="dot" />
          <span>Scene {idx + 1}/{SCENES.length} · {SCENES[idx].id}</span>
        </div>
        <div className="right">frame {Math.round(frame)} · {FPS}fps · live</div>
      </div>
      <div className="dots">
        {SCENES.map((s, i) => (
          <i key={s.id} className={i === idx ? "on" : ""} />
        ))}
      </div>
    </>
  );
};

const VideoContent: React.FC = () => {
  return (
    <div className="stageRoot">
      <div className="scenesRoot">
        {SCENES.map((s) => (
          <Sequence
            key={s.id}
            from={s.from}
            durationInFrames={s.dur}
            name={`scene-${s.id}`}
          >
            <s.Component durationInFrames={s.dur} />
            <Audio src={staticFile(s.audio)} />
          </Sequence>
        ))}
      </div>
      <HUB_HUD />
      <SubtitleTrack />
    </div>
  );
};

export const RemotionVideo: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoContent}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};