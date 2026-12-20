import React from "react";
import { Composition, Folder } from "remotion";
import { ReelsBlockerPromo } from "./ReelsBlockerPromo";
import { ReelsBlockerShorts } from "./ReelsBlockerShorts";
import { ProblemScene } from "./scenes/ProblemScene";
import { SolutionScene } from "./scenes/SolutionScene";
import { ActionScene } from "./scenes/ActionScene";
import { OutroScene } from "./scenes/OutroScene";
import { ShotBefore, ShotAfter, ShotControls, PromoTile } from "./Screenshots";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 15-Second Master Landscape Promo (1920x1080, 30fps) */}
      <Composition
        id="ReelsBlockerPromo"
        component={ReelsBlockerPromo}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* 15-Second Vertical Short for Reels/Shorts/TikTok (1080x1920, 30fps) */}
      <Composition
        id="ReelsBlockerShorts"
        component={ReelsBlockerShorts}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />

      <Folder name="Store">
        <Composition id="Shot1-Before" component={ShotBefore} durationInFrames={1} fps={30} width={1280} height={800} />
        <Composition id="Shot2-After" component={ShotAfter} durationInFrames={1} fps={30} width={1280} height={800} />
        <Composition id="Shot3-Controls" component={ShotControls} durationInFrames={1} fps={30} width={1280} height={800} />
        <Composition id="PromoTile" component={PromoTile} durationInFrames={1} fps={30} width={440} height={280} />
      </Folder>

      {/* Connected Individual Scene Compositions for Studio Editing */}
      <Folder name="Scenes">
        <Composition
          id="Scene1-Problem"
          component={ProblemScene}
          durationInFrames={120}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene2-Solution"
          component={SolutionScene}
          durationInFrames={125}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene3-Action"
          component={ActionScene}
          durationInFrames={125}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Scene4-Outro"
          component={OutroScene}
          durationInFrames={125}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
