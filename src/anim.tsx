import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const CHILD_COUNT = 8;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// Entrance for `.oN` children. Mirrors the HTML runtime, but the original clamped
// its hand-rolled spring to [0,1]. Remotion's real spring is underdamped at
// damping:14/stiffness:120 (zeta≈0.64) and OVERSHOOTS, which made every element
// oscillate on entry (= the "抖动" jitter). Clamp the progress so the entrance
// is a smooth one-way rise with no bounce.
export const useChildStyle = (level: number, index = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = level * 10 + (index % CHILD_COUNT) * 4;
  const raw = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120, mass: 1 },
  });
  const p = clamp01(raw);
  return { opacity: p, transform: `translateY(${(1 - p) * 22}px)` };
};

// <A> wraps children with the entrance animation. Pass level (1..4) and optional index.
export const A: React.FC<{
  level: number;
  index?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ level, index = 0, className, style, children }) => {
  const s = useChildStyle(level, index);
  return (
    <div className={className} style={{ ...s, ...style }}>
      {children}
    </div>
  );
};

// Fade in/out for a scene wrapper. fade-in first 18 frames of local frame,
// fade-out last 14 frames. Plus a slight upward translate on fade.
export const useSceneFade = (durationInFrames: number) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fade = Math.max(0, Math.min(1, fadeIn * fadeOut));
  return { opacity: fade, transform: `translateY(${(1 - fadeIn) * 20}px)` };
};