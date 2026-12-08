# Vibe Motion Playbook

可跨电脑复用、可持续进化的 **AI 代码动效视频制作知识库、Antigravity 全局 Skill、风格卡片（Style Cards）、音频/拆片工具脚本与 3D 样片源码**。

---

## 目录结构

```text
vibemotion-playbook/
├── install.ps1                        # Windows 新电脑一键部署脚本
├── install.sh                         # macOS / Linux 新电脑一键部署脚本
├── config/
│   └── GEMINI.template.md             # 精简全局规则模板（不含任何密钥）
├── skills/
│   └── vibemotion-tech-video/         # Antigravity 全局 Skill（按需加载，平时零上下文负担）
│       ├── SKILL.md                   # 总控制作手册与持续进化协议
│       ├── references/
│       │   ├── tech_stack_and_visuals.md      # 多引擎选型（HTML/SVG/Canvas/物理引擎/WebGL/Three.js/p5.brush/生图）与验收清单
│       │   ├── style_cards_and_teardown.md    # Motion Showreel 拆片与风格卡片复刻规范
│       │   ├── reusable_assets.md             # 跨项目可复用元件与 3D IP 资产库架构
│       │   ├── audio_library.md               # Mixkit / Freesound / Kenney / Pixabay / Scott Buckley 音频指南与峰值偏移表
│       │   └── lessons_learned.md             # 持续积累的实战避坑日志（已沉淀 14 条核心经验）
│       └── scripts/
│           ├── fetch_douyin_ref.py            # 抖音公开参考片取片 + FFmpeg 全片解码校验
│           ├── analyze_audio_cues.py          # 配音气口波形对齐 / SFX 精确峰值定位 / BGM 能量曲线扫描
│           └── mix_bgm_ducked.py              # FFmpeg -16 LUFS + 人声频段 EQ 避让 + 动态侧链闪避混音
├── assets/
│   ├── style-cards/
│   │   ├── 01-geek-dual-grid-3d/              # 极客双极方格本 + 3D 实体设备风
│   │   ├── 02-dark-museum-physical-stage/     # 暗黑展厅 3D 实体舞台 + 光学微距摄影风
│   │   └── 03-hybrid-talkinghead-tech-demo/   # 真人口播画中画 + 录屏精包 + 固定 IP 剧场风
│   └── reference-videos/
│       ├── catalog.md                         # REF-01 ~ REF-04 参考视频总索引
│       └── 04-vibemotion-720h/teardown.md     # Vibe Motion 标准化流程拆解笔记
└── examples/
    └── transformer-sample/                    # Remotion + Three.js 9:16 20s 样片源码（含 V2 平面版 & V3 暗黑博物馆 3D 版 + V2 精修脚本）
```

---

## 在另一台电脑上快速启用（3 步）

### 1. 克隆仓库并安装全局 Skill
**Windows (PowerShell):**
```powershell
git clone https://github.com/Liyuxuan2006/vibemotion-playbook.git
cd vibemotion-playbook
.\install.ps1
```

**macOS / Linux:**
```bash
git clone https://github.com/Liyuxuan2006/vibemotion-playbook.git
cd vibemotion-playbook
chmod +x install.sh && ./install.sh
```

> 安装脚本会自动把 `skills/vibemotion-tech-video/` 部署到 `~/.gemini/config/skills/`，并在 `~/.gemini/antigravity/scratch/vibemotion-assets/` 初始化你的跨项目资产库与风格卡片；已有的全局 `GEMINI.md` 不会被覆盖。

### 2. 配置本地环境变量（如需 MiniMax 配音）
请勿将 API Key 写入任何代码或仓库，直接配置为本机环境变量即可：
```powershell
# Windows (PowerShell)
[Environment]::SetEnvironmentVariable("MINIMAX_API_KEY", "<你的 MiniMax API Key>", "User")
```

### 3. 本地前置工具检查
- **Node.js**（推荐 v20+，用于 Remotion / Three.js 渲染）
- **Python 3.10+**（用于音频分析、混音与参考片脚本）
- **FFmpeg / ffprobe**（加入系统 `PATH`）

---

## 跑通内置的 Transformer 3D 样片源码（可选）

```bash
cd examples/transformer-sample
npm install
# 先按 scripts/ 里的脚本拉取 Mixkit 音频并生成配音（或放入自己的音频到 public/audio & public/sfx/studio）
npx remotion studio
# 渲染 V3 3D 暗黑博物馆样片：
npx remotion render src/index.ts Sample20sV3 out/sample_20s_v3_3d.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --gl=angle
```

---

## 双机持续同步经验的工作流
在任意电脑积累了新的避坑经验（`lessons_learned.md`）、新风格卡（`style-cards/`）或可复用元件后，将更新同步回本仓库并 `git push`，另一台电脑 `git pull` + 重新运行 `install.ps1` / `install.sh` 即可无缝同步最新经验。
