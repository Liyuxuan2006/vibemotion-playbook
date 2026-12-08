import React from "react";
import { Composition } from "remotion";
import { Sample20s } from "./Sample20s";
import { Sample20sV3 } from "./Sample20sV3";
import { VIDEO } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Sample20s"
        component={Sample20s}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="Sample20sV3"
        component={Sample20sV3}
        durationInFrames={VIDEO.durationInFrames}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
