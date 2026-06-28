import React from "react";
import { A, useSceneFade } from "../anim";

const cards: { num: string; h: string; q: React.ReactNode; key: React.ReactNode; ml?: number }[] = [
  {
    num: `01`, h: `投保规则`,
    q: (<><b>5 类问题：</b>谁能买 / 多少钱 / 保什么 / 怎么买 / 何时生效。<br /><br />代表提问："<b>我45岁能买吗？高血压可以吗？</b>"</>),
    key: `用户不需要完整条款，要 "条件→结果" 的直接回答 — AI核心价值是把条款翻译成自然语言。`,
  },
  {
    num: `02`, h: `续保规则（最大焦虑点）`, ml: 16,
    q: (<><b>4 类痛点：</b>会停售吗 / 理赔后还能续吗 / 停售了怎么办 / 费用会变吗。<br /><br />代表提问："<b>保证续保20年后怎么办？</b>"</>),
    key: `"保证续保 20 年" 与 "不保证续保" 必须用案例+高亮讲清 — 谁讲清谁就赢信任。`,
  },
  {
    num: `03`, h: `产品对比（6 大优先维度）`, ml: 16,
    q: (<>①保证续保年限 ②免赔额 ③外购药/特药 ④保费 ⑤健康告知宽松度 ⑥保障范围细节</>),
    key: `标杆：众安评分模型(技术最强) · 深蓝红黄黑榜(结论最明确) · 蚂蚁内部矩阵(场景最细)。`,
  },
];

const Findings: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="wrap">
        <A level={1} className="eyebrow">04 · 关键发现</A>
        <A level={2} index={1}>
          <h2 className="stitle">用户问的 · 用户的焦虑 · 用户在比的</h2>
        </A>
        <div className="findGrid">
          {cards.map((f, i) => (
            <A key={f.num} level={3} index={2 + i} className="fcard" style={{ marginLeft: f.ml }}>
              <div className="num">{f.num}</div>
              <h4>{f.h}</h4>
              <div className="q">{f.q}</div>
              <div className="key">{f.key}</div>
            </A>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Findings;