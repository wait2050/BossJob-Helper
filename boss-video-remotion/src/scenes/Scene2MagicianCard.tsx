import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Img, staticFile } from 'remotion';
import { COLORS, FONT_STACK, SHADOWS } from '../theme';
import { SceneMotionWrapper } from '../components/SceneTransition';

const CARD_W = 780;
const CARD_H = 1380;
const AX = CARD_W / Math.hypot(CARD_W, CARD_H);
const AY = CARD_H / Math.hypot(CARD_W, CARD_H);

const TAKEOFF = 9;
const FLASH_END = 12;
const FLIGHT = 50;
const LAND = TAKEOFF + FLIGHT;
const SHEEN_START = LAND + 8;
const SHEEN_DUR = 26;
const TURNS = 13;

const CardFace: React.FC = () => (
  <div style={{
    width: CARD_W,
    height: CARD_H,
    borderRadius: 36,
    background: COLORS.bgCard,
    border: `3px solid ${COLORS.bossTeal}`,
    boxSizing: 'border-box',
    padding: 40,
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    overflow: 'hidden',
    boxShadow: SHADOWS.tealGlow,
    position: 'relative',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div style={{ fontSize: 48 }}>🤖</div>
      <div>
        <div style={{ fontFamily: FONT_STACK, fontSize: 38, fontWeight: 900, color: COLORS.white }}>
          BOSS 海投助手
        </div>
        <div style={{ fontFamily: FONT_STACK, fontSize: 24, color: COLORS.bossTeal, fontWeight: 600 }}>
          v1.1.1 自动化主控台
        </div>
      </div>
      <div style={{
        marginLeft: 'auto',
        background: COLORS.bossTeal,
        color: COLORS.bgDark,
        fontSize: 22,
        fontWeight: 900,
        padding: '6px 16px',
        borderRadius: 99,
      }}>
        已就绪
      </div>
    </div>

    <div style={{
      flex: 1,
      borderRadius: 24,
      overflow: 'hidden',
      border: `2px solid ${COLORS.border}`,
      boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)',
      position: 'relative',
    }}>
      <Img src={staticFile('shot_search.png')} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
    </div>

    <div style={{ display: 'flex', gap: 16 }}>
      <div style={{ flex: 1, background: 'rgba(0,190,189,0.12)', border: `1.5px solid ${COLORS.bossTeal}`, borderRadius: 18, padding: '16px 20px' }}>
        <div style={{ fontFamily: FONT_STACK, fontSize: 20, color: COLORS.textSecondary }}>投递模式</div>
        <div style={{ fontFamily: FONT_STACK, fontSize: 28, fontWeight: 900, color: COLORS.amberGold, marginTop: 4 }}>自动海投 + 防封</div>
      </div>
      <div style={{ flex: 1, background: 'rgba(138,92,245,0.12)', border: `1.5px solid ${COLORS.aiPurple}`, borderRadius: 18, padding: '16px 20px' }}>
        <div style={{ fontFamily: FONT_STACK, fontSize: 20, color: COLORS.textSecondary }}>AI 招呼引擎</div>
        <div style={{ fontFamily: FONT_STACK, fontSize: 28, fontWeight: 900, color: COLORS.white, marginTop: 4 }}>DeepSeek V3</div>
      </div>
    </div>
  </div>
);

const CardBack: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0, borderRadius: 36, background: '#111622',
    border: `3px solid ${COLORS.aiPurple}`, boxSizing: 'border-box', overflow: 'hidden',
  }}>
    <div style={{
      position: 'absolute', inset: 0,
      background: 'repeating-linear-gradient(45deg, rgba(138,92,245,0.08) 0 20px, transparent 20px 40px)',
    }} />
    <div style={{
      position: 'absolute', inset: 50, borderRadius: 24, border: '2px solid rgba(255,255,255,0.15)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
    }}>
      <div style={{ fontSize: 100 }}>🤖</div>
      <div style={{ fontFamily: FONT_STACK, fontSize: 36, fontWeight: 900, color: COLORS.bossTeal, letterSpacing: '0.1em' }}>
        BOSS HELPER
      </div>
    </div>
  </div>
);

const SpawnFlash: React.FC<{ f: number }> = ({ f }) => {
  if (f > FLASH_END) return null;
  const grow = interpolate(f, [0, 2.5], [0.2, 1], {
    extrapolateRight: 'clamp', easing: Easing.out(Easing.quad),
  });
  const shrink = interpolate(f, [6, TAKEOFF, FLASH_END], [1, 0.3, 0.05], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad),
  });
  const s = grow * shrink;
  const flicker = 0.94 + 0.06 * (0.5 + 0.5 * Math.sin(f * 1.9) * Math.sin(f * 0.83 + 1.7));
  const opacity = interpolate(f, [0, 2, 6, FLASH_END], [0, 1, 1, 0], {
    extrapolateRight: 'clamp',
  }) * flicker;
  const rot = interpolate(f, [0, FLASH_END], [0, 90], { extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad) });

  const SPIKE_ID = 'magician-spike-gradient-2';
  const needle = (deg: number, len: number, w0: number, op: number) => (
    <g key={`${deg}-${len}`} transform={`rotate(${deg})`} opacity={op}>
      <path d={`M 0 ${-w0 / 2} L ${len} 0 L 0 ${w0 / 2} Z`} fill={`url(#${SPIKE_ID})`} />
      <path d={`M 0 ${-w0 / 2} L ${len} 0 L 0 ${w0 / 2} Z`} fill={`url(#${SPIKE_ID})`} transform="scale(-1,1)" />
    </g>
  );

  return (
    <div style={{
      position: 'absolute', left: 540, top: 960, width: 0, height: 0,
      transform: `scale(${s})`, opacity, pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute', left: -13, top: -13, width: 26, height: 26, borderRadius: 13,
        background: 'radial-gradient(circle, #ffffff 0%, rgba(225,245,255,0.95) 45%, rgba(140,215,255,0) 80%)',
        filter: 'blur(0.6px)',
      }} />
      <div style={{
        position: 'absolute', left: -70, top: -70, width: 140, height: 140, borderRadius: 70,
        background: 'radial-gradient(circle, rgba(90,175,255,0.85) 0%, rgba(50,130,245,0.4) 45%, rgba(40,110,235,0) 75%)',
        filter: 'blur(4px)',
      }} />

      <svg width={260} height={260} viewBox="-130 -130 260 260" style={{
        position: 'absolute', left: -130, top: -130, transform: `rotate(${-rot * 0.6}deg)`,
      }}>
        {[15, 52, 88, 123, 160, 197, 231, 268, 305, 341].map((deg, i) => {
          const ln = 46 + ((i * 37) % 3) * 16;
          return (
            <g key={deg} transform={`rotate(${deg})`} opacity={0.75}>
              <path d={`M 8 -1.1 L ${ln} 0 L 8 1.1 Z`} fill="rgba(150,210,255,0.85)" filter="blur(0.8px)" />
            </g>
          );
        })}
      </svg>

      <svg width={3200} height={3200} viewBox="-1600 -1600 3200 3200" style={{
        position: 'absolute', left: -1600, top: -1600, transform: `rotate(${rot}deg)`,
      }}>
        <defs>
          <linearGradient id={SPIKE_ID} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#eaf6ff" stopOpacity="1" />
            <stop offset="0.05" stopColor="#8cc8ff" stopOpacity="0.95" />
            <stop offset="0.3" stopColor="#3f9bff" stopOpacity="0.88" />
            <stop offset="0.62" stopColor="#2277f2" stopOpacity="0.6" />
            <stop offset="0.88" stopColor="#1b64e0" stopOpacity="0.25" />
            <stop offset="1" stopColor="#1a5fd8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g filter="blur(7px)" opacity={0.75}>{needle(-38, 750, 26, 1)}</g>
        <g filter="blur(1.8px)">{needle(-38, 760, 8, 1)}</g>
        {needle(-38, 740, 3, 1)}
        <g filter="blur(5px)" opacity={0.75}>{needle(52, 400, 20, 1)}</g>
        <g filter="blur(1.5px)">{needle(52, 410, 6.5, 1)}</g>
        {needle(52, 395, 2.6, 1)}
      </svg>
    </div>
  );
};

export const Scene2MagicianCard: React.FC = () => {
  const f = useCurrentFrame();

  const tEff = Math.min(1, Math.max(0, (f - TAKEOFF) / FLIGHT));
  const airborne = f >= TAKEOFF;

  const spinP = tEff < 0.4
    ? tEff * 1.55
    : 0.62 + 0.38 * (1 - Math.pow(1 - (tEff - 0.4) / 0.6, 2.4));
  const theta = TURNS * 360 * Math.min(1, spinP);

  const tp = tEff < 0.14
    ? 0.06 * (tEff / 0.14) * (tEff / 0.14)
    : 0.06 + 0.94 * (1 - Math.pow(1 - (tEff - 0.14) / 0.86, 3));
  const arc = Math.sin(tp * Math.PI);
  const cx = 540 + arc * 220;
  const cy = 960 - arc * 180;

  const FOCAL = 900;
  const z = interpolate(tp, [0, 1], [14000, 0]);
  const scale = 1.0 * (FOCAL / (FOCAL + z));

  const facingBack = Math.cos((theta * Math.PI) / 180) < 0;

  const sheenP = interpolate(f, [SHEEN_START, SHEEN_START + SHEEN_DUR], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const sheenVisible = f >= SHEEN_START && f <= SHEEN_START + SHEEN_DUR;
  const sheenLift = sheenVisible ? 0.08 * Math.sin(sheenP * Math.PI) : 0;

  return (
    <SceneMotionWrapper durationInFrames={135} fadeInFrames={12} fadeOutFrames={14}>
      <AbsoluteFill style={{ background: COLORS.bgDark, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          left: cx - CARD_W / 2,
          top: cy - CARD_H / 2,
          width: CARD_W,
          height: CARD_H,
          transform: `scale(${scale})`,
          transformOrigin: '50% 50%',
          opacity: airborne ? 1 : 0,
        }}>
          <div style={{
            width: '100%', height: '100%',
            transform: `perspective(1300px) rotate3d(${AX}, ${AY}, 0, ${theta}deg)`,
            transformOrigin: '50% 50%',
            position: 'relative',
            borderRadius: 36,
            filter: sheenLift > 0 ? `brightness(${1 + sheenLift})` : undefined,
          }}>
            <CardFace />
            <div style={{ opacity: facingBack ? 1 : 0, position: 'absolute', inset: 0 }}>
              <CardBack />
            </div>

            {sheenVisible && (
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden',
                pointerEvents: 'none',
              }}>
                <div style={{
                  position: 'absolute', top: '-45%', bottom: '-45%',
                  left: `${-70 + sheenP * 215}%`, width: '42%',
                  background: 'linear-gradient(100deg, rgba(200,200,205,0) 0%, rgba(255,255,255,0.6) 34%, rgba(255,255,255,0.95) 50%, rgba(255,255,255,0.6) 66%, rgba(200,200,205,0) 100%)',
                  transform: 'rotate(16deg)',
                  mixBlendMode: 'overlay',
                }} />
                <div style={{
                  position: 'absolute', top: '-45%', bottom: '-45%',
                  left: `${-70 + sheenP * 215}%`, width: '26%',
                  background: 'linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 45%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0.5) 55%, rgba(255,255,255,0) 100%)',
                  transform: 'rotate(16deg)',
                  mixBlendMode: 'screen',
                }} />
              </div>
            )}
          </div>
        </div>

        <SpawnFlash f={f} />
      </AbsoluteFill>
    </SceneMotionWrapper>
  );
};
