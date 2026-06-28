import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { A, useSceneFade } from "../anim";

const datasets: Record<string, [string, number][]> = {
  qa: [["微保", 4], ["蚂蚁保", 3], ["众安精灵", 5], ["平安好医生", 4], ["深蓝保", 2], ["慧择网", 3]],
  buy: [["微保", 4], ["蚂蚁保", 3], ["众安精灵", 5], ["平安好医生", 4], ["深蓝保", 4], ["慧择网", 3]],
  renew: [["微保", 4], ["蚂蚁保", 5], ["众安精灵", 4], ["平安好医生", 3], ["深蓝保", 5], ["慧择网", 3]],
  comp: [["微保", 3], ["蚂蚁保", 4], ["众安精灵", 5], ["平安好医生", 3], ["深蓝保", 5], ["慧择网", 4]],
};

const chartMeta: { key: keyof typeof datasets; title: string; sub: string }[] = [
  { key: "qa", title: "智能问答 · 自然语言理解", sub: "NLU 评级 1–5★" },
  { key: "buy", title: "投保规则问答", sub: "结构化+个性化推荐" },
  { key: "renew", title: "续保规则问答", sub: "保证续保+停售风险" },
  { key: "comp", title: "产品对比能力", sub: "维度+评分+结论" },
];

const maxScore = 5;

const BarRow: React.FC<{ name: string; value: number; ci: number; bi: number }> = ({ name, value, ci, bi }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = 8 + ci * 8 + bi * 6;
  const p = Math.max(0, Math.min(1, spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 120, mass: 1 } })));
  const pct = (value / maxScore) * p * 100;
  return (
    <div className="bar">
      <div className="nm">{name}</div>
      <div className="track">
        <div className="seg" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#5b8cff,#22d3ee)" }} />
      </div>
      <div className="sc">
        {"★".repeat(value)}
        <span style={{ opacity: 0.4 }}>{"★".repeat(maxScore - value)}</span>
      </div>
    </div>
  );
};

const Charts: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="wrap">
        <A level={1} className="eyebrow">03 · 核心能力横向对比</A>
        <A level={2} index={1}>
          <h2 className="stitle">四象限能力雷达 · 量化评分</h2>
        </A>
        <div className="chartGrid">
          {chartMeta.map((m, ci) => (
            <A key={m.key} level={3} index={2 + ci} className="chart">
              <h4>{m.title} <small>{m.sub}</small></h4>
              <div className="bars">
                {datasets[m.key].map((d, bi) => (
                  <BarRow key={d[0]} name={d[0]} value={d[1]} ci={ci} bi={bi} />
                ))}
              </div>
            </A>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Charts;