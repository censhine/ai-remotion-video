# 医疗险智能问答竞品分析 · Remotion 视频

把 `../医疗险智能问答竞品分析动画.html` 的 8 屏动画用 [Remotion](https://www.remotion.dev/) 重做成程序化视频：画面分屏独立编排、按配音同步时长、字幕内嵌（固定位置/宽度，长字幕按语速滚动）。成片无播放器控制条。

输出：`../医疗险智能问答竞品分析.mp4`（1920×1080 / 30fps / H.264+AAC / ~168.7s）。

---

## 一键构建

```bash
cd remotion-video
node generate-srt.js            # 合并 .ass -> subtitles.srt + src/subtitles.data.ts
npx remotion render Main ../医疗险智能问答竞品分析.mp4 --gl=angle --concurrency=6
```

或直接：

```bash
./build-video.sh                # 上面两步 + 拷贝外挂 srt
```

> 注：`npx remotion render` 需要 `react-dom` 才能跑；已在本项目 `package.json` 里补上，首次务必 `npm install --legacy-peer-deps`（remotion 与 types/react 的 peer 范围偶有冲突）。

预览（Remotion Studio 浏览器实时编辑）：

```bash
npm run dev
```

---

## 目录结构

```
remotion-video/
├─ audio/               # 8 段配音（源），按场景命名
├─ subtitles/           # 8 个 .ass（实为 SRT 格式，每屏从 0 计时）
├─ public/audio/         # 同 audio/，Remotion 用 staticFile() 读取
├─ src/
│  ├─ index.tsx          # registerRoot
│  ├─ RemotionVideo.tsx  # Composition + Sequence 编排 + <Audio> + HUD + <SubtitleTrack>
│  ├─ scenes.config.ts   # 8 屏元数据 & 时间轴 & 全局尺寸
│  ├─ anim.tsx           # <A> 入场组件 / useSceneFade（移植自 HTML runtime）
│  ├─ SubtitleTrack.tsx  # 内嵌字幕组件（固定底部条 + 滚动）
│  ├─ subtitles.data.ts  # 【自动生成】全局时间轴字幕数据
│  ├─ theme.css          # 端口自 HTML <style>，缩放到 1920×1080
│  └─ scenes/            # 8 屏 React 组件
│     ├─ Cover.tsx Scope.tsx Abilities.tsx Charts.tsx
│     └─ Findings.tsx Priority.tsx Journey.tsx Final.tsx
├─ generate-srt.js       # .ass -> 全局 srt + ts 数据
├─ build-video.sh        # 一键构建脚本
├─ out-frames/          # 渲染产物（中间/输出）
└─ package.json
```

---

## 画面 ↔ 配音 同步策略

每屏 `durationInFrames = ⌈audio时长 × 30⌉`，8 段配音正好填满各自画面，无静音间隙：

| # | 屏                 | 配音 (s) | 起始帧 | 帧数 | 结束 (s) |
|---|--------------------|---------:|-------:|-----:|---------:|
| 1 | cover  封面        | 12.312  | 0      | 370  | 12.33   |
| 2 | scope  范围与竞品  | 13.344  | 370    | 401  | 25.70   |
| 3 | cards  竞品能力    | 32.160  | 771    | 965  | 57.87   |
| 4 | charts 横向对比    | 17.856  | 1736   | 536  | 75.87   |
| 5 | findings 关键发现  | 28.032  | 2272   | 841  | 103.90  |
| 6 | priority 优先级   | 22.872  | 3113   | 687  | 126.80  |
| 7 | journey 用户旅程  | 25.656  | 3800   | 770  | 152.50  |
| 8 | final   一句话总结 | 16.272  | 4570   | 489  | 168.68  |

总时长 **5059 帧 / 168.68 s**。改配音后只需重新 `ffprobe` 各 mp3、把对应 `dur` 写回 `src/scenes.config.ts` 即可自适应。

---

## 动画系统（`src/anim.tsx`）

移植自 HTML 原文件的 runtime：

- **`<A level index>` 入场组件**：还原 `.o1`–`.o4` 子元素级联，`delay = level*10 + (index%8)*4`，spring 配置 `damping:14 / stiffness:120`，进度输出 **clamp 到 [0,1]** 后再做 `opacity=p / translateY=(1-p)*22`。  
  > ⚠️ 务必 clamp：Remotion 真实 spring 在该参数下欠阻尼 (ζ≈0.64) 会过冲振荡，画面会出现"每屏抖动"。HTML 原版自制 spring 自带 clamp 才不抖；这里等价复刻。
- **`useSceneFade(durationInFrames)`**：屏级淡入前 18 帧、淡出后 14 帧 + 轻微上移。
- 专用蠕动特效：`Charts.tsx` 柱条按 `8 + ci*8 + bi*6` 帧延迟增长；`Journey.tsx` 流程箭头按 `120 + i*30` 脉冲进入。两处同样 clamp 到 [0,1]。

---

## 字幕系统（`src/SubtitleTrack.tsx`）

字幕在 Remotion 内部渲染（**不用 ffmpeg 烧录**），随成片一起出，避免外挂字幕尺寸/字体不可控。

设计要点（满足"固定位置+固定宽度+15px 细体+按语速滚动"）：

- **固定位置**：绝对定位到底部 22px，落在所有屏 `.wrap` 的 70px 底部留白条内（内容止于 y=1010，字幕在 y≈1028–1068），任何场景都不压正文。
- **固定宽度**：1500px 居中盒子 + `overflow:hidden` 裁切。
- **15px 细体**：`PingFang SC` `font-weight:200`（Ultralight），带 `textShadow` 保证小字在深底上可读。
- **按语速滚动**：按字符宽度（多字节字≈1em，拉丁字≈0.55em）估算文本像素宽；超出 1500px 才横向平移，时长等于该条配音时长，hold 头尾各 0.6s 后用 `ease-in-out` 平滑滚动。长字幕→慢滚，短字幕→居中静止，速率自然贴合语速。
- **数据来源**：`generate-srt.js` 把 8 个 .ass（SRT 格式）解析、按各屏起始帧偏移到全局时间轴、并钳制每条不跨屏结尾，输出 `out-frames/subtitles.srt`（外挂用）和 `src/subtitles.data.ts`（内嵌用）。

改字幕：编辑对应 `subtitles/sceneXX_*.ass` → `node generate-srt.js` → 重新 render。

---

## 调整与扩展

**改一屏内容**：直接改 `src/scenes/<Name>.tsx`（数据用反引号 ` `` ` 包字符串以避免中文双引号误解析为 JS 字符串边界）。

**加一屏**：建 `src/scenes/Xxx.tsx` → 在 `src/scenes.config.ts` 的 `specs` 加一行（`audio` 指向新 mp3、`srt` 指向新 .ass、`dur=⌈audio×30⌉`）→ 在 `RemotionVideo.tsx` 不需改动（`SCENES` 自动展开）。

**改分辨率/帧率**：`src/scenes.config.ts` 的 `WIDTH / HEIGHT / FPS`；时间轴基于帧计数，改 FPS 时记得同步 `dur`。

**改配音**：替换 `audio/` 与 `public/audio/` 同名文件 → `ffprobe` 看新时长 → 更新 `scenes.config.ts` 的 `dur` 与 `generate-srt.js` 的 `from/dur` → `node generate-srt.js` → render。`public/audio/` 是 Remotion `staticFile()` 的实际读取目录，二者要一致。

---

## 依赖

- remotion / @remotion/cli 4.0.258
- react 18.3 / react-dom 18.3
- 重渲染需要本机 `ffmpeg` + `ffprobe`（仅 `generate-srt.js` 的钳制用 ffprobe 校验、渲染由 Remotion 内置 ffmpeg 完成）