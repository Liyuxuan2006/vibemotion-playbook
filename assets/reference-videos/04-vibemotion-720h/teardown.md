# REF-04 深度拆解｜《我花 720 小时攻克科普动画：Vibe Motion 标准化与开源流程》

- **创作者**：浙大猫学长（GitHub: `@sxhzju` / org: `vibe-motion`）
- **原片信息**：`https://v.douyin.com/Zy3W8HmslmA/` (`7625546413195283721`)｜`1080×1440` (3:4)｜`03:53` (`233.27s`)｜`22.75 MB`
- **本地归档**：`source.mp4` + `analysis/audio.mp3` + `analysis/sheet_part1_0m_2m.jpg` + `analysis/sheet_part2_2m_4m.jpg`

---

## 一、定位与实操观察
- **行业视角表述**：作者在视频中把 AI 视频大盘概括为“70% 交给视频生成模型（如 Seedance）+ 25% 需要精准控制的科普/图表/物理动效交给 Vibe Motion”。
- **实际操作观察**：作者本人制作这类知识/动效视频时，核心画面几乎全部由 **Vibe Motion** 驱动完成；同时并不局限于单一手段，而是**“从零原创编写 + 灵活借鉴改造开源动效”两条腿走路**。

---

## 二、核心可借鉴知识点（按需选用，不强绑定）

### 知识点 1：从零定制与借鉴开源前端动效灵活结合
既可以根据题材从零编写定制动画，也可以在需要特定高级曲线、文字效果或图表时，直接去成熟开源前端社区借鉴改造：
- **GSAP 社区 / CodePen**：挑任意惊艳的网页文字/卡片/尺子动效（如 `SplitText / Rolling Text`、刻度尺动画），点击右下角 **`Export ZIP`** 拿到现成 `index.html + style.css + script.js`；
- **ECharts / 数据可视化库**：改造现成高精度图表案例（如带动态标签的饼图、折线、K 线）；
- **Three.js / 物理仿真开源原型**：机械臂逆运动学、游动的鱼（`procedural-fish`）、群体算法（`threejs-boids`）、3D 克拉尼图形（`3D-Chladni`）、屏摄鱼眼摩尔纹（`fisheye-motion`）。

### 知识点 2：标准化本地工作台（`create-vibe-motion` · 储备知识，暂不搭建）
- `npx create-vibe-motion` 提供本地预览、参数面板与导出脚手架；目前仅作知识点储备，后续有需要再决定是否引入或自建。

### 知识点 3：AI 读取源码改写 + 参数化暴露
- 借鉴开源网页动效移植时，将关键可变项（文案、颜色、背景透明、尺寸、速度）抽离为清晰的参数/props，大幅减少反复改代码调样式的返工。

### 知识点 4：按需导出透明通道视频（`ProRes 4444` · 储备知识）
- 后续遇到需要把代码动效叠加到真人口播 / 实拍 B-roll / 剪辑软件多轨合成时，可按需导出带 Alpha 透明像素通道的 **`ProRes 4444`（`.mov`）**；无需透明背景时用 `H.264`（`.mp4`）。

---

## 三、长期演进目标：建设我们自己的 GitHub 仓库与专属 Skill
- 借鉴 `vibe-motion/skills` 的资产复利思路，未来建立**我们自己的 GitHub 仓库与 Skill 集合**，沉淀经过实战验证的可复用动效组件、3D IP、物理动画元件、风格卡片与工具脚本。

## 四、已核验的 `vibe-motion` 开源生态宝藏清单
| 开源仓库 (`github.com/vibe-motion/*`) | 核心能力 | 对我们的直接价值 |
| :--- | :--- | :--- |
| `skills` (2.5k+ ★) | 各类可复用动效 Agent Skills 集合 | 学习 Skill 封装规范 & 复用现成动效 |
| `create-vibe-motion` / `create-vibe-motion-3d` | 2D / 3D Vibe Motion 标准脚手架（带预览、调参面板、ProRes 4444 透明导出） | 直接可用于打造独立透明动效元件 |
| `auto-motion` (597 ★) | 自动化 SRT 字幕驱动动效工作流 | 借鉴音画/字幕分镜自动化思路 |
| `sound` (77 ★) | 面向 Agent 的 Pixabay / Freesound / Mixkit / Kenney 多库音效检索 | 补充我们的真实采样 SFX 选材链 |
| `procedural-fish` / `threejs-boids` / `3D-Chladni` | 程序化游动的鱼、群体算法、物理粒子 | **直接呼应你想要的“可复用物理动画元件”！** |
| `fisheye-motion` / `colorize` | 屏摄鱼眼+摩尔纹+暗角 WebGL 滤镜 / 黑白上色旋焦转场 | 顶级“去 PPT 化”光学质感后处理参考 |
