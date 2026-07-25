import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { COLORS, FONT_STACK } from '../theme';
import { SceneMotionWrapper } from '../components/SceneTransition';

const CX = 540;
const CY = 960;
const AMP = 360;
const PERIOD = 55;
const SWEEP_END = 90;
const REVEAL_END = 102;

const titleStyle: React.CSSProperties = {
  fontFamily: FONT_STACK,
  fontSize: 92,
  fontWeight: 900,
  lineHeight: 1.25,
  letterSpacing: '0.04em',
  color: COLORS.white,
  textAlign: 'center',
  whiteSpace: 'pre',
};

const TitleText: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
    <div style={titleStyle}>
      {'BOSS 海投助手\n全自动化求职神器'}
    </div>
    <div style={{
      marginTop: 40,
      fontSize: 32,
      fontWeight: 700,
      color: COLORS.bossTeal,
      letterSpacing: '0.15em',
      background: 'rgba(0, 190, 189, 0.12)',
      border: `2px solid ${COLORS.bossTeal}`,
      borderRadius: 99,
      padding: '12px 36px',
    }}>
      DeepSeek AI 智能驱动
    </div>
  </AbsoluteFill>
);

export const Scene1SpotlightSweep: React.FC = () => {
  const f = useCurrentFrame();

  const sweepF = Math.min(f, SWEEP_END);
  const x = CX + AMP * Math.sin((2 * Math.PI * sweepF) / PERIOD);

  const brighten = interpolate(f, [SWEEP_END, REVEAL_END], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const fadeOut = interpolate(f, [SWEEP_END, REVEAL_END], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sweepAlive = f < REVEAL_END;

  const maskGrad = `radial-gradient(circle 380px at ${x}px ${CY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0) 100%)`;

  return (
    <SceneMotionWrapper durationInFrames={102} fadeInFrames={1} fadeOutFrames={14}>
      <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
        <AbsoluteFill style={{ opacity: 0.07 }}>
          <TitleText />
        </AbsoluteFill>

        {sweepAlive && (
          <>
            <AbsoluteFill
              style={{
                opacity: fadeOut,
                clipPath: `polygon(${CX - 80}px 0px, ${CX + 80}px 0px, ${x + 360}px ${CY + 260}px, ${x - 360}px ${CY + 260}px)`,
                background:
                  'linear-gradient(to bottom, rgba(0,190,189,0.22), rgba(0,190,189,0.05) 85%, rgba(0,190,189,0) 100%)',
              }}
            />
            <AbsoluteFill
              style={{
                opacity: fadeOut,
                background: `radial-gradient(circle 420px at ${x}px ${CY}px, rgba(0,190,189,0.25) 0%, rgba(0,190,189,0.08) 55%, rgba(0,190,189,0) 100%)`,
              }}
            />
            <AbsoluteFill
              style={{
                opacity: fadeOut === 1 ? 1 : Math.max(fadeOut, 0),
                WebkitMaskImage: maskGrad,
                maskImage: maskGrad,
              }}
            >
              <TitleText />
            </AbsoluteFill>
          </>
        )}

        <AbsoluteFill style={{ opacity: brighten }}>
          <TitleText />
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneMotionWrapper>
  );
};
