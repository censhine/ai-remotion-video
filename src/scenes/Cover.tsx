import React from "react";
import { A, useSceneFade } from "../anim";

const Cover: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="coverBg">
        <span style={{ width: 520, height: 520, left: -120, top: -120, background: "#5b8cff" }} />
        <span style={{ width: 420, height: 420, right: -80, bottom: -120, background: "#22d3ee" }} />
        <span style={{ width: 280, height: 280, right: "30%", top: "20%", background: "#f472b6", opacity: 0.25 }} />
      </div>
      <div className="wrap" style={{ position: "relative" }}>
        <A level={1} className="eyebrow">
          COMPETITIVE ANALYSIS · 售前阶段
        </A>
        <A level={1} index={1} className="pill" style={{ marginTop: 2 }}>
          医疗险 · 智能问答 · 6 家竞品
        </A>
        <A level={2} index={2}>
          <h1 className="title" style={{ marginTop: 18 }}>
            医疗险智能问答
            <br />
            竞品分析报告
          </h1>
        </A>
        <A level={3} index={3}>
          <p className="sub" style={{ marginTop: 18 }}>
            聚焦投保养老规则、续保规则与产品对比 — 在用户最焦虑的问题上，把"条件→结果"用一句话讲清楚。
          </p>
        </A>
        <A level={4} index={4}>
          <div className="coverMeta">
            <span>报告日期 <b>2026·06</b></span>
            <span>竞品 <b>6 家</b></span>
            <span>维度 <b>4 项核心</b></span>
            <span>阶段 <b>售前</b></span>
          </div>
        </A>
      </div>
    </div>
  );
};

export default Cover;