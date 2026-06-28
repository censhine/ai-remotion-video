import Cover from "./scenes/Cover";
import Scope from "./scenes/Scope";
import Abilities from "./scenes/Abilities";
import Charts from "./scenes/Charts";
import Findings from "./scenes/Findings";
import Priority from "./scenes/Priority";
import Journey from "./scenes/Journey";
import Final from "./scenes/Final";

export const FPS = 30;

// durations (frames) computed from audio durations (ceil(audioSec * 30))
interface SceneSpec {
  id: string;
  name: string;
  audio: string;
  dur: number;
  Component: React.FC<{ durationInFrames: number }>;
  srt: string; // path to subtitle file (relative to remotion-video root)
}

const specs: SceneSpec[] = [
  { id: "cover",   name: "封面",          audio: "audio/scene01_cover.mp3",     srt: "subtitles/scene01_cover.ass",    dur: 370,  Component: Cover },
  { id: "scope",   name: "范围与竞品",     audio: "audio/scene02_scope.mp3",     srt: "subtitles/scene02_scope.ass",    dur: 401,  Component: Scope },
  { id: "cards",   name: "竞品能力",       audio: "audio/scene03_abilities.mp3", srt: "subtitles/scene03_abilities.ass", dur: 965, Component: Abilities },
  { id: "charts",  name: "横向对比",       audio: "audio/scene04_charts.mp3",    srt: "subtitles/scene04_charts.ass",    dur: 536,  Component: Charts },
  { id: "find",    name: "关键发现",       audio: "audio/scene05_findings.mp3",  srt: "subtitles/scene05_findings.ass",  dur: 841,  Component: Findings },
  { id: "pri",     name: "功能优先级",     audio: "audio/scene06_priority.mp3",  srt: "subtitles/scene06_priority.ass",  dur: 687,  Component: Priority },
  { id: "flow",    name: "用户旅程",       audio: "audio/scene07_journey.mp3",   srt: "subtitles/scene07_journey.ass",   dur: 770,  Component: Journey },
  { id: "final",   name: "一句话总结",     audio: "audio/scene08_final.mp3",     srt: "subtitles/scene08_final.ass",     dur: 489,  Component: Final },
];

export function buildTimeline() {
  let from = 0;
  return specs.map((s) => {
    const scene = { ...s, from, end: from + s.dur };
    from += s.dur;
    return scene;
  });
}

export const SCENES = buildTimeline();
export const TOTAL_DURATION = SCENES.reduce((a, s) => a + s.dur, 0);
export const WIDTH = 1920;
export const HEIGHT = 1080;