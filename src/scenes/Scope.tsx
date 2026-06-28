import React from "react";
import { A, useSceneFade } from "../anim";

const comps: [string, string, string, string][] = [
  [`A`, `微保`, `腾讯`, `保险代理平台 + AI智能管家，微信生态 + 混元大模型`],
  [`B`, `蚂蚁保·好医保`, `阿里`, `超级App保险频道 + FAQ机器人，停售案例化说明`],
  [`C`, `众安精灵`, `众安在线`, `互联网保险公司 + AI保顾，知识图谱 + 行业首个评分模型`],
  [`D`, `平安好医生`, `平安集团`, `医疗平台 + 医险协同，"安主任"AI助手，先问诊再配险`],
  [`E`, `深蓝保`, `知乎系IP`, `内容平台 + 智能工具，700+款对比矩阵 + 红黄黑榜`],
  [`F`, `慧择网`, `在线经纪`, `经纪平台 + AI配保系统，AI+人工顾问混合模式`],
];

const Scope: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const fade = useSceneFade(durationInFrames);
  return (
    <div className="scene" style={fade}>
      <div className="wrap">
        <A level={1} className="eyebrow">01 · 分析范围</A>
        <A level={2} index={1}>
          <h2 className="stitle">本报告聚焦售前 · 投保/续保/产品对比</h2>
        </A>
        <div className="twocol">
          <A level={3} index={2} className="col">
            <h3>✓ 包含</h3>
            <ul>
              <li><span className="ic">✅</span> 智能问答 / 对话系统能力</li>
              <li><span className="ic">✅</span> 投保规则展示与解释</li>
              <li><span className="ic">✅</span> 续保规则展示与解释</li>
              <li><span className="ic">✅</span> 产品对比功能</li>
            </ul>
          </A>
          <A level={3} index={3} className="col" style={{ marginLeft: 24 }}>
            <h3 style={{ color: "var(--dim)" }}>✗ 不包含</h3>
            <ul>
              <li className="bad"><span className="ic">❌</span> 核保流程、理赔服务</li>
              <li className="bad"><span className="ic">❌</span> 健康告知、增值服务</li>
              <li className="bad"><span className="ic">❌</span> 售后客服、客户运营</li>
              <li className="bad"><span className="ic">—</span></li>
            </ul>
          </A>
        </div>
        <div style={{ marginTop: 18 }}>
          <A level={2} index={4} className="pill" style={{ marginBottom: 8 }}>选取竞品 · 6 家</A>
        </div>
        <div className="cards">
          {comps.map((x, i) => (
            <A key={x[0]} level={4} index={5 + i} className="ccard">
              <span className="badge">{x[0]}</span>
              <h4 style={{ marginTop: 6 }}>{x[1]}</h4>
              <div className="kind">{x[2]}</div>
              <div className="feat">{x[3]}</div>
            </A>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Scope;