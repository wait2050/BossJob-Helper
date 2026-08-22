import React from 'react';
import {Composition} from 'remotion';
import {BossPromo, FPS, DURATION_IN_FRAMES, WIDTH, HEIGHT} from './BossPromo';
import {
  BossIconHero,
  HERO_FPS,
  HERO_DURATION,
  HERO_WIDTH,
  HERO_HEIGHT,
} from './BossIconHero';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="BossPromo"
        component={BossPromo}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BossIconHero"
        component={BossIconHero}
        durationInFrames={HERO_DURATION}
        fps={HERO_FPS}
        width={HERO_WIDTH}
        height={HERO_HEIGHT}
      />
    </>
  );
};
