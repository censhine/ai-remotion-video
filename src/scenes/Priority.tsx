import React from "react";
import { A, useSceneFade } from "../anim";

const rows: { l: string; cls: string; mod: string; rec: string; ref: string }[] = [
  { l: `P0`, cls: `p0`, mod: `投保规则自然语言问答`, rec: `支持"谁能买/多少钱/保什么"四类核心提问的自然语言回答，输出条件→结果`, ref: `众安精灵 · 微保` },
  { l: `P0`, cls: `p0`, mod: `产品对比矩阵`, rec: `按 保证续保/免赔额/外购药/保费 四维度自动对比，输出对比表格`, ref: `深蓝保 · 众安精灵` },
  { l: `P1`, cls: `p1`, mod: `续保规则智能解释`, rec: `"保证续保vs不保证""停售怎么办""理赔后能否续"，案例说明`, ref: `蚂蚁保 · 深蓝保` },
  { l: `P1`, cls: `p1`, mod: `个性化推荐引擎`, rec: `按 年龄/健康/预算 自动筛选+排序推荐，附推荐理由`, ref: `平安好医生 · 慧择` },
  { l: `P2`, cls: `p2`, mod: `多轮对话+上下文`, rec: `支持"那70岁的呢？""能加保外购药吗？"追问场景`, ref: `众安精灵 · 微保` },
  { l: `P2`, cls: `p2`, mod: `健康档案联动推荐`, rec: `读取体检/病史匹配产品（对用户最敏感）`, ref: `平安好医生` },
];

const pcard: { i: string; h: string; p: string }[] = [
  { i: `原则1`, h: `一句话回答`, p: `不要条款原文，要"你的情况能不能买"的直接答案。` },
  { i: `原则2`, h: `续保优先于保障`, p: `"能不能一直保"比"保多少"更重要。` },
  { i: `原则3`, h: `对比要给结论`, p: `不要用户自己比，AI要给明确推荐意见。` },
  { i: `原则4`, h: `案例胜过规则`, p: `"停售后免健告续指定产品"比10页条款有用。` },
  { i: `原则5`, h: `条件→结果`, p: `问"能买吗"→输出"能/不能+原因"，别让用户对照30条健康告知。` },
];

const Priority: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="wrap">
        <A level={1} className="eyebrow">05 · 对你项目的建议</A>
        <A level={2} index={1}>
          <h2 className="stitle">功能优先级 P0→P2 · 五大设计原则</h2>
        </A>
        <div className="priGrid">
          {rows.map((r, i) => (
            <A key={i} level={2} index={2 + i} className="pri">
              <div className={`lvl ${r.cls}`}>{r.l}</div>
              <div className="mod">{r.mod}</div>
              <div className="rec">{r.rec}</div>
              <div className="ref">↳ {r.ref}</div>
            </A>
          ))}
        </div>
        <div className="prinGrid">
          {pcard.map((p, i) => (
            <A key={i} level={3} index={8 + i} className="pcard">
              <div className="pi">{p.i}</div>
              <h5>{p.h}</h5>
              <p>{p.p}</p>
            </A>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Priority;