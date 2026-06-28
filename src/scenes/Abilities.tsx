import React from "react";
import { A, useSceneFade } from "../anim";

const data: { k: string; name: string; tech: string; hl: string; weak: string }[] = [
  { k: `A`, name: `微保 · 智能管家`, tech: `腾讯混元大模型 + 保险知识库`, hl: `AI管家嵌入微信生态，小程序内完成 提问→了解→投保 全流程`, weak: `对话深度有限，复杂场景一次讲不清` },
  { k: `B`, name: `蚂蚁保 · 好医保`, tech: `知识库 + 规则匹配 + 高频问题模板`, hl: `"停售后续保方案"案例化回答 — 用户看了就懂`, weak: `以点击为主，缺多轮对话；对比限于自家产品` },
  { k: `C`, name: `众安精灵 · AI保顾`, tech: `知识图谱 + NLP + 语音交互`, hl: `业内首个保险智能评分模型，五维度自动打分`, weak: `知识库运营成本高；语音在保险场景实用性有限` },
  { k: `D`, name: `平安好医生 · 安主任`, tech: `平安医博通医疗大模型 + 五大医疗知识库`, hl: `"先问诊再配保险"，对已有疾病用户特别有吸引力`, weak: `偏医疗问诊，保险规则对比深度不如纯保险平台` },
  { k: `E`, name: `深蓝保 · 大师兄`, tech: `结构化产品数据库 + 测评矩阵引擎`, hl: `700+款百万医疗险对比矩阵 + 红黄黑榜 — 决策最强工具`, weak: `对话交互弱，以浏览文章为主，缺真正智能问答` },
  { k: `F`, name: `慧择网 · AI配保`, tech: `AI推荐引擎 + 产品数据库`, hl: `AI + 人工顾问混合模式，对比更深入`, weak: `依赖人力成本，难以规模化` },
];

const Abilities: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="wrap">
        <A level={1} className="eyebrow">02 · 各竞品售前问答能力</A>
        <A level={2} index={1}>
          <h2 className="stitle">六家竞品 · 技术底座 / 亮点 / 不足</h2>
        </A>
        <div className="cards">
          {data.map((x, i) => (
            <A key={x.k} level={3} index={2 + i} className="ccard">
              <span className="badge">{x.k}</span>
              <h4>{x.name}</h4>
              <div className="kind">{x.tech}</div>
              <div className="hl"><span className="lbl">亮点</span><br />{x.hl}</div>
              <div className="weak"><span className="lbl">不足</span><br />{x.weak}</div>
            </A>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Abilities;