export const FPS = 60;
export const VO_OFFSET_SEC = 0.15;
export const VO_OFFSET_FRAME = Math.round(VO_OFFSET_SEC * FPS); // frame 9

export const secToFrame = (sec: number) => Math.round((sec + VO_OFFSET_SEC) * FPS);

export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
  highlights?: Array<{ word: string; color: string }>;
}

// Measured precisely via FFmpeg silencedetect on public/audio/s1_vo.mp3 (17.712s)
export const SUBTITLES: SubtitleCue[] = [
  {
    startSec: 0.0,
    endSec: 1.55,
    text: "同样是「苹果」两个字",
    highlights: [{ word: "「苹果」", color: "#F8FAFC" }],
  },
  {
    startSec: 1.9,
    endSec: 3.45,
    text: "凭什么大模型一眼就知道",
    highlights: [{ word: "大模型", color: "#38BDF8" }],
  },
  {
    startSec: 3.78,
    endSec: 4.95,
    text: "这句该接「脆」",
    highlights: [{ word: "「脆」", color: "#FB923C" }],
  },
  {
    startSec: 5.38,
    endSec: 7.05,
    text: "那句却该接「卡」？",
    highlights: [{ word: "「卡」", color: "#38BDF8" }],
  },
  {
    startSec: 7.62,
    endSec: 10.52,
    text: "其实，大模型写代码、做推理",
    highlights: [
      { word: "写代码", color: "#38BDF8" },
      { word: "做推理", color: "#A855F7" },
    ],
  },
  {
    startSec: 10.56,
    endSec: 12.25,
    text: "底层全在做同一件事",
    highlights: [{ word: "同一件事", color: "#F8FAFC" }],
  },
  {
    startSec: 12.58,
    endSec: 13.75,
    text: "预测下一个字",
    highlights: [{ word: "预测下一个字", color: "#38BDF8" }],
  },
  {
    startSec: 14.22,
    endSec: 16.35,
    text: "今天两分钟，钻进它的心脏",
    highlights: [{ word: "心脏", color: "#38BDF8" }],
  },
  {
    startSec: 16.75,
    endSec: 18.8,
    text: "Transformer",
    highlights: [{ word: "Transformer", color: "#38BDF8" }],
  },
];

// Keyframe milestones (absolute video frames, including VO_OFFSET_FRAME)
export const CUES = {
  cuiPop: secToFrame(4.30), // "脆" pops
  kaPop: secToFrame(6.02), // "卡" pops
  act2Start: secToFrame(7.35), // Transition to Act 2
  codeChip: secToFrame(8.50), // "写代码"
  reasonChip: secToFrame(9.65), // "做推理"
  collapseStart: secToFrame(10.65), // "底层全在做同一件事"
  predictReveal: secToFrame(12.58), // "预测下一个字"
  act3Start: secToFrame(13.95), // Transition to Act 3
  heartAssemble: secToFrame(15.35), // "钻进它的心脏"
  transformerBoom: secToFrame(16.78), // "Transformer"
} as const;
