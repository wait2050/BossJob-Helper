import React from 'react';
import {Composition} from 'remotion';
import {BossPromo, FPS, DURATION_IN_FRAMES, WIDTH, HEIGHT} from './BossPromo';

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
    </>
  );
};
