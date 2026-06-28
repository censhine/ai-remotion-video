import React from "react";
import { A, useSceneFade } from "../anim";

const Final: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="wrap" style={{ justifyContent: "center" }}>
        <A level={1} className="pill" style={{ marginBottom: 14 }}>
          一句话总结
        </A>
        <div className="finalBox">
          <A level={2} index={1} className="quote">
            "做医疗险智能问答，核心不是把条款搬上网，
            <br />
            而是把<u style={{ textDecorationColor: "var(--gold)", textDecorationThickness: 2 }}>'能不能买'</u>与
            <u style={{ textDecorationColor: "var(--gold)", textDecorationThickness: 2 }}>'哪个更合适'</u>这两个问题，
            <br />
            用最简单的方式回答清楚。"
          </A>
          <A level={3} index={2} className="learns" style={{ display: "flex" }}>
            <div className="learn"><b>交互能力</b> 学 众安精灵</div>
            <div className="learn"><b>对比展示</b> 学 深蓝保</div>
            <div className="learn"><b>续保解释</b> 学 蚂蚁保</div>
          </A>
        </div>
      </div>
    </div>
  );
};

export default Final;