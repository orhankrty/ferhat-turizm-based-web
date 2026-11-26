import React from "react";
import { Composition } from "remotion";
import { FerhatTurizmTanitim, FPS, TOTAL_FRAMES } from "./FerhatTurizmTanitim";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FerhatTurizmTanitim"
        component={FerhatTurizmTanitim}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
