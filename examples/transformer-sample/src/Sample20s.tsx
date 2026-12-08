import React from "react";
import { Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { DarkCanvas } from "./components/DarkCanvas";
import { SubtitleBar } from "./components/SubtitleBar";
import { CUES, VO_OFFSET_FRAME } from "./data/timeline";
import { Act1Contrast } from "./scenes/Act1Contrast";
import { Act2Collapse } from "./scenes/Act2Collapse";
import { Act3HeartReveal } from "./scenes/Act3HeartReveal";

export const Sample20s: React.FC = () => {
  const frame = useCurrentFrame();

  const accentMode =
    frame < CUES.act2Start
      ? "dual"
      : frame < CUES.act3Start
      ? "purple"
      : "cyan";

  return (
    <DarkCanvas accentMode={accentMode}>
      {/* Royalty-free Mixkit studio BGM (Deep Urban) mastered with EQ vocal carving & sidechain ducking */}
      <Audio src={staticFile("audio/bgm_ducked_20s.mp3")} volume={0.95} />

      {/* Main MiniMax voiceover track */}
      <Sequence from={VO_OFFSET_FRAME}>
        <Audio src={staticFile("audio/s1_vo.mp3")} volume={1.0} />
      </Sequence>

      {/* Peak-aligned studio real-sampled SFX from Mixkit */}
      {/* Act 1: Crisp UI pops synced to "脆" & "卡" (peak at +2f) */}
      <Sequence from={CUES.cuiPop - 2}>
        <Audio src={staticFile("sfx/studio/ui_pop.mp3")} volume={0.52} />
      </Sequence>
      <Sequence from={CUES.kaPop - 2}>
        <Audio src={staticFile("sfx/studio/ui_pop.mp3")} volume={0.58} />
      </Sequence>

      {/* Act 1 -> Act 2 fast cinematic whoosh (peak at +65f) */}
      <Sequence from={CUES.act2Start - 56}>
        <Audio src={staticFile("sfx/studio/whoosh_fast.mp3")} volume={0.42} />
      </Sequence>

      {/* Capability cards soft tech select tones */}
      <Sequence from={CUES.codeChip - 10}>
        <Audio src={staticFile("sfx/studio/ui_select.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={CUES.reasonChip - 6}>
        <Audio src={staticFile("sfx/studio/ui_select.mp3")} volume={0.26} />
      </Sequence>

      {/* Gravity collapse swoosh into Next Token Prediction */}
      <Sequence from={CUES.collapseStart - 38}>
        <Audio src={staticFile("sfx/studio/whoosh_fast.mp3")} volume={0.48} />
      </Sequence>
      <Sequence from={CUES.predictReveal - 2}>
        <Audio src={staticFile("sfx/studio/ui_select.mp3")} volume={0.46} />
      </Sequence>

      {/* Crisp interface clicks for token stream & softmax bars */}
      <Sequence from={CUES.predictReveal + 12}>
        <Audio src={staticFile("sfx/studio/ui_click.mp3")} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.predictReveal + 24}>
        <Audio src={staticFile("sfx/studio/ui_click.mp3")} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.predictReveal + 36}>
        <Audio src={staticFile("sfx/studio/ui_click.mp3")} volume={0.30} />
      </Sequence>

      {/* Act 3: Cinematic trailer riser building right into "Transformer" (peak at +152f) */}
      <Sequence from={CUES.transformerBoom - 152}>
        <Audio src={staticFile("sfx/studio/riser.mp3")} volume={0.46} />
      </Sequence>

      {/* Deep cinematic whoosh impact aligned to exact 0.551s (33f) peak on "Transformer" */}
      <Sequence from={CUES.transformerBoom - 33}>
        <Audio src={staticFile("sfx/studio/impact_boom.mp3")} volume={0.72} />
      </Sequence>

      {/* Three visual acts */}
      <Act1Contrast />
      <Act2Collapse />
      <Act3HeartReveal />

      {/* Precision highlighted subtitle bar inside Douyin safe area */}
      <SubtitleBar />
    </DarkCanvas>
  );
};
