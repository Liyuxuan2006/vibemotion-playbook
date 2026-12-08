import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { CUES, VO_OFFSET_FRAME } from "./data/timeline";
import { VIDEO } from "./theme";
import { MuseumStage3D } from "./v3/MuseumStage3D";
import { OpticalOverlay } from "./v3/OpticalOverlay";

export const Sample20sV3: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#06080D" }}>
      {/* Mastered Studio Mixkit BGM (EQ vocal carve + Sidechain Ducking) */}
      <Audio src={staticFile("audio/bgm_ducked_20s.mp3")} volume={0.95} />

      {/* Main MiniMax Voiceover */}
      <Sequence from={VO_OFFSET_FRAME}>
        <Audio src={staticFile("audio/s1_vo.mp3")} volume={1.0} />
      </Sequence>

      {/* Peak-aligned real-sampled studio SFX */}
      <Sequence from={CUES.cuiPop - 2}>
        <Audio src={staticFile("sfx/studio/ui_pop.mp3")} volume={0.52} />
      </Sequence>
      <Sequence from={CUES.kaPop - 2}>
        <Audio src={staticFile("sfx/studio/ui_pop.mp3")} volume={0.58} />
      </Sequence>
      <Sequence from={CUES.act2Start - 56}>
        <Audio src={staticFile("sfx/studio/whoosh_fast.mp3")} volume={0.44} />
      </Sequence>
      <Sequence from={CUES.codeChip - 10}>
        <Audio src={staticFile("sfx/studio/ui_select.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={CUES.reasonChip - 6}>
        <Audio src={staticFile("sfx/studio/ui_select.mp3")} volume={0.26} />
      </Sequence>
      <Sequence from={CUES.collapseStart - 38}>
        <Audio src={staticFile("sfx/studio/whoosh_fast.mp3")} volume={0.48} />
      </Sequence>
      <Sequence from={CUES.predictReveal - 2}>
        <Audio src={staticFile("sfx/studio/ui_select.mp3")} volume={0.46} />
      </Sequence>
      <Sequence from={CUES.predictReveal + 12}>
        <Audio src={staticFile("sfx/studio/ui_click.mp3")} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.predictReveal + 24}>
        <Audio src={staticFile("sfx/studio/ui_click.mp3")} volume={0.28} />
      </Sequence>
      <Sequence from={CUES.predictReveal + 36}>
        <Audio src={staticFile("sfx/studio/ui_click.mp3")} volume={0.30} />
      </Sequence>
      <Sequence from={CUES.transformerBoom - 152}>
        <Audio src={staticFile("sfx/studio/riser.mp3")} volume={0.46} />
      </Sequence>
      <Sequence from={CUES.transformerBoom - 33}>
        <Audio src={staticFile("sfx/studio/impact_boom.mp3")} volume={0.72} />
      </Sequence>

      {/* True WebGL Three.js 3D Museum Stage */}
      <ThreeCanvas
        width={VIDEO.width}
        height={VIDEO.height}
        shadows
        camera={{ fov: 44, near: 0.1, far: 100, position: [0, 2, 8.5] }}
        gl={{ antialias: true }}
      >
        <MuseumStage3D />
      </ThreeCanvas>

      {/* Cinematic optical vignette, titles & borderless subtitles */}
      <OpticalOverlay />
    </AbsoluteFill>
  );
};
