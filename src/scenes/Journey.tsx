import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { A, useSceneFade } from "../anim";

const steps: { i: string; h: string; p: string }[] = [
  { i: `STEP 1`, h: `收集条件`, p: `"请问您的年龄和基本情况是？" → 自动获取 年龄/性别/健康状况` },
  { i: `STEP 2`, h: `匹配可投产品`, p: `"根据您的情况，3款可投：" → 输出清单（含能否投的原因）` },
  { i: `STEP 3`, h: `展示对比`, p: `"3款核心差异：" → 对比表 续保年限/免赔额/外购药/保费` },
  { i: `STEP 4`, h: `给出推荐`, p: `"最推荐A，原因是…" → 匹配用户场景的推荐理由` },
  { i: `STEP 5`, h: `补充说明`, p: `"关于续保需注意…" → 停售方案/保证续保风险提示` },
  { i: `STEP 6`, h: `支持追问`, p: `"还有问题吗？比如：保费、保障范围…" → 多轮追问` },
];

const Arrow: React.FC<{ index: number }> = ({ index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = 120 + index * 30;
  const p = Math.max(0, Math.min(1, spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 90, mass: 1 } })));
  const o = p;
  return (
    <div className="arrow" style={{ opacity: o, transform: `translateY(-50%) translateX(${(1 - p) * -12}px)` }}>
      →
    </div>
  );
};

const Journey: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="wrap">
        <A level={1} className="eyebrow">06 · 用户旅程</A>
        <A level={2} index={1}>
          <h2 className="stitle">售前对话流程设计 · 六步闭环</h2>
        </A>
        <div className="flow">
          {steps.map((s, i) => (
            <A key={i} level={2} index={2 + i} className="step">
              <div className="si">{s.i}</div>
              <h5>{s.h}</h5>
              <p>{s.p}</p>
              {i < steps.length - 1 && <Arrow index={i} />}
            </A>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Journey;