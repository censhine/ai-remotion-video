import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { SUBTITLES, Cue } from "./subtitles.data";

// Fixed subtitle strip. Sits inside the stage's 70px bottom padding band
// (content .wrap has padding-bottom:70px, so y>=1010 is empty), so it never
// overlaps the main content of any scene.
const BOX_WIDTH = 1500; // fixed width, centered
const FONT_SIZE = 15; // px, per request — small & unobtrusive
const BOTTOM = 22; // px from bottom of the 1080 canvas

// Estimate rendered text width (px). CJK/fullwidth ≈ 1em, latin ≈ 0.55em.
const charWidth = (ch: string): number => {
  const code = ch.codePointAt(0) ?? 0;
  if (
    (code >= 0x1100 && code <= 0x115f) || // Hangul Jamo
    (code >= 0x2e80 && code <= 0x303e) ||
    (code >= 0x3000 && code <= 0x33ff) ||
    (code >= 0x3400 && code <= 0x9fff) || // CJK
    (code >= 0xa000 && code <= 0xa4cf) ||
    (code >= 0xac00 && code <= 0xd7a3) || // Hangul syllables
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xfe30 && code <= 0xfe4f) ||
    (code >= 0xff00 && code <= 0xffef) // fullwidth forms
  ) {
    return FONT_SIZE;
  }
  return FONT_SIZE * 0.55;
};
const estimateWidth = (text: string): number => {
  let w = 0;
  for (const ch of text) w += charWidth(ch);
  return w;
};

const SubtitleTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // global seconds

  const cue: Cue | undefined = SUBTITLES.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;

  const cueDur = cue.end - cue.start;
  const localT = t - cue.start;

  // Fade the cue in/out a touch so it doesn't pop.
  const fade = interpolate(
    localT,
    [0, 0.12, cueDur - 0.12, cueDur],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const text = cue.text;
  const textW = estimateWidth(text);
  const overflow = Math.max(0, textW - BOX_WIDTH);

  // Scroll only if the line is wider than the box. Rate is set by the speech
  // duration: longer lines (more speech) scroll slower, so the speed tracks
  // the narration ("根据语速合理的滚动"). Hold a beat at both ends.
  let translateX = 0;
  if (overflow > 0) {
    const hold = Math.min(0.6, cueDur * 0.18);
    const scrollDur = Math.max(0.1, cueDur - 2 * hold);
    translateX = interpolate(
      localT,
      [hold, hold + scrollDur],
      [0, -overflow],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.ease),
      }
    );
  }

  const boxStyle: React.CSSProperties = {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: BOTTOM,
    display: "flex",
    justifyContent: "center",
    pointerEvents: "none",
    opacity: fade,
  };
  const clipStyle: React.CSSProperties = {
    width: BOX_WIDTH,
    height: FONT_SIZE + 8,
    overflow: "hidden",
    position: "relative",
  };
  const baseFont: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    whiteSpace: "nowrap",
    fontSize: FONT_SIZE,
    lineHeight: 1.2,
    fontFamily: '"PingFang SC", "Helvetica Neue", "Segoe UI", sans-serif',
    fontWeight: 200, // thin/ultralight — "字体要细"
    letterSpacing: "0.3px",
    color: "#d4dbeb",
    textShadow:
      "0 1px 2px rgba(0,0,0,.95), 0 0 6px rgba(0,0,0,.7), 0 0 1px rgba(0,0,0,.9)",
  };

  return (
    <div style={boxStyle}>
      <div style={clipStyle}>
        {overflow > 0 ? (
          <div style={{ ...baseFont, left: 0, transform: `translateY(-50%) translateX(${translateX}px)` }}>
            {text}
          </div>
        ) : (
          <div style={{ ...baseFont, left: "50%", transform: "translateY(-50%) translateX(-50%)" }}>
            {text}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubtitleTrack;