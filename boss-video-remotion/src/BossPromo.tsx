import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { COLORS } from './theme';
import { Scene1SpotlightSweep } from './scenes/Scene1SpotlightSweep';
import { Scene2MagicianCard } from './scenes/Scene2MagicianCard';
import { Scene3GrazeFaceTour } from './scenes/Scene3GrazeFaceTour';
import { Scene4ParticleSandFill } from './scenes/Scene4ParticleSandFill';
import { Scene5GroupPhotoOutro } from './scenes/Scene5GroupPhotoOutro';
import { SceneTransition } from './components/SceneTransition';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_IN_FRAMES = 780; // 26.0 秒 抖音竖版精编

export const BossPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      {/* 镜头 1: light-play-moves · spotlight-sweep (0 - 3.4s / 102f) */}
      <Sequence from={0} durationInFrames={102}>
        <Scene1SpotlightSweep />
      </Sequence>

      {/* 镜头 1 -> 镜头 2 柔和光脉冲转场 (f88 - f104) */}
      <Sequence from={88} durationInFrames={16}>
        <SceneTransition color={COLORS.bossTeal} duration={16} />
      </Sequence>

      {/* 镜头 2: magician-card-flourish (2.9s - 7.4s / 135f) */}
      <Sequence from={88} durationInFrames={135}>
        <Scene2MagicianCard />
      </Sequence>

      {/* 镜头 2 -> 镜头 3 柔和光脉冲转场 (f208 - f224) */}
      <Sequence from={208} durationInFrames={16}>
        <SceneTransition color={COLORS.aiPurple} duration={16} />
      </Sequence>

      {/* 镜头 3: graze-face-tour (6.9s - 15.4s / 255f) */}
      <Sequence from={208} durationInFrames={255}>
        <Scene3GrazeFaceTour />
      </Sequence>

      {/* 镜头 3 -> 镜头 4 柔和光脉冲转场 (f448 - f464) */}
      <Sequence from={448} durationInFrames={16}>
        <SceneTransition color={COLORS.amberGold} duration={16} />
      </Sequence>

      {/* 镜头 4: particle-sand-fill (14.9s - 20.4s / 165f) */}
      <Sequence from={448} durationInFrames={165}>
        <Scene4ParticleSandFill />
      </Sequence>

      {/* 镜头 4 -> 镜头 5 柔和光脉冲转场 (f598 - f614) */}
      <Sequence from={598} durationInFrames={16}>
        <SceneTransition color={COLORS.amberGold} duration={16} />
      </Sequence>

      {/* 镜头 5: outro-group-photo-launch (19.9s - 26.0s / 182f) */}
      <Sequence from={598} durationInFrames={182}>
        <Scene5GroupPhotoOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
