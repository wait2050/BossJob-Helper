import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { COLORS, FONT_STACK, SHADOWS } from '../theme';
import { SceneMotionWrapper } from '../components/SceneTransition';

const frac = (x: number) => x - Math.floor(x);
const rnd = (i: number, salt: number) => frac(Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453);

const Elements = [
  { text: '🎯 岗位搜索精筛', x: 120, y: 520, startAngle: -15, dx: -450, dy: -350, cue: 4, color: COLORS.bossTeal },
  { text: '城市/薪资5维规则', x: 620, y: 540, startAngle: 20, dx: 450, dy: -380, cue: 7, color: COLORS.white },
  { text: '🚫 独家公司黑名单', x: 180, y: 720, startAngle: 18, dx: -480, dy: 100, cue: 10, color: COLORS.danger },
  { text: '📂 多简历管理', x: 640, y: 740, startAngle: -12, dx: 480, dy: 150, cue: 13, color: COLORS.aiPurple },
  { text: '🤖 DeepSeek AI 招呼', x: 140, y: 940, startAngle: -22, dx: -420, dy: 450, cue: 16, color: COLORS.bossTeal },
  { text: '⏰ 过滤僵尸 HR', x: 620, y: 960, startAngle: 15, dx: 420, dy: 420, cue: 19, color: COLORS.amberGold },
  { text: '⚡ 自动去重不浪投', x: 160, y: 1160, startAngle: 12, dx: -400, dy: 500, cue: 22, color: COLORS.success },
  { text: '🛡️ 自适应防封调度', x: 640, y: 1180, startAngle: -16, dx: 400, dy: 520, cue: 25, color: COLORS.amberGold },
  { text: '📈 150+ 投递量化爆发', x: 380, y: 1340, startAngle: 8, dx: 0, dy: 600, cue: 28, color: COLORS.amberGold, isHero: true },
];

export const Scene5GroupPhotoOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const craneProgress = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const rx = interpolate(craneProgress, [0, 1], [4, 0]);
  const baseScale = interpolate(craneProgress, [0, 1], [1.06, 1.0]);
  const slowPush = frame > 40 ? (frame - 40) * 0.0008 : 0;
  const scale = baseScale + slowPush;

  const stageLightOp = interpolate(frame, [35, 45, 55], [0, 0.5, 0.25], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const brandStart = 42;
  const brandProgress = interpolate(frame, [brandStart, brandStart + 16], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.8)),
  });

  const ruleProgress = interpolate(frame, [58, 70], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <SceneMotionWrapper durationInFrames={182} fadeInFrames={12} fadeOutFrames={1}>
      <AbsoluteFill style={{ background: COLORS.bgDark, overflow: 'hidden' }}>
        <AbsoluteFill style={{
          opacity: stageLightOp,
          background: `radial-gradient(ellipse 600px 500px at 50% 320px, rgba(0,190,189,0.35) 0%, rgba(245,158,11,0.15) 50%, rgba(0,0,0,0) 80%)`,
          pointerEvents: 'none',
        }} />

        {Array.from({ length: 20 }).map((_, i) => {
          const speed = 1.2 + rnd(i, 1) * 1.5;
          const py = (1920 - ((frame * speed + rnd(i, 2) * 1920) % 1920));
          const px = 100 + rnd(i, 3) * 880;
          const pSize = 3 + rnd(i, 4) * 4;
          const pOp = 0.15 + rnd(i, 5) * 0.35;
          return (
            <div key={i} style={{
              position: 'absolute', left: px, top: py,
              width: pSize, height: pSize, borderRadius: pSize / 2,
              background: COLORS.amberGold, opacity: pOp,
              boxShadow: `0 0 8px ${COLORS.amberGold}`,
              pointerEvents: 'none',
            }} />
          );
        })}

        <div style={{
          position: 'absolute', inset: 0,
          perspective: 1400, perspectiveOrigin: '50% 50%',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            transform: `rotateX(${rx}deg) scale(${scale})`,
            transformStyle: 'preserve-3d',
          }}>
            {Elements.map((el, i) => {
              const local = frame - el.cue;
              if (local < 0) return null;

              const flightProgress = interpolate(local, [0, 12], [0, 1], {
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.34, 1.4, 0.44, 1),
              });

              const curX = el.x + el.dx * (1 - flightProgress);
              const curY = el.y + el.dy * (1 - flightProgress);
              const rot = el.startAngle * (1 - flightProgress);
              const elScale = interpolate(flightProgress, [0, 1], [1.12, 1.0]);

              const glowVal = local >= 12 && local <= 18
                ? 0.35 * Math.sin(((local - 12) / 6) * Math.PI)
                : 0;

              const backRowOp = frame >= brandStart ? 0.88 : 1.0;

              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: curX,
                    top: curY,
                    transform: `rotate(${rot}deg) scale(${elScale})`,
                    opacity: backRowOp,
                    background: el.isHero
                      ? `linear-gradient(135deg, ${COLORS.amberGold}, #D97706)`
                      : COLORS.bgCard,
                    color: el.isHero ? COLORS.bgDark : el.color,
                    fontFamily: FONT_STACK,
                    fontWeight: 900,
                    fontSize: el.isHero ? 34 : 28,
                    padding: el.isHero ? '18px 36px' : '14px 28px',
                    borderRadius: 22,
                    border: `2px solid ${el.isHero ? COLORS.amberGold : COLORS.border}`,
                    boxShadow: glowVal > 0
                      ? `0 0 35px ${COLORS.amberGold}, ${SHADOWS.punch}`
                      : SHADOWS.punch,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {el.text}
                </div>
              );
            })}

            {frame >= brandStart && (
              <div style={{
                position: 'absolute', top: 220, width: '100%',
                textAlign: 'center', opacity: brandProgress,
                transform: `scale(${interpolate(brandProgress, [0, 1], [0.6, 1.0])})`,
              }}>
                <div style={{ fontSize: 130 }}>🤖</div>
                <div style={{
                  fontFamily: FONT_STACK, fontSize: 72, fontWeight: 900,
                  color: COLORS.white, textShadow: `0 0 40px ${COLORS.bossTeal}, 0 6px 0 rgba(0,0,0,0.6)`,
                  letterSpacing: '0.04em',
                }}>
                  BOSS 海投助手
                </div>

                {ruleProgress > 0 && (
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: 24, marginTop: 24,
                  }}>
                    <div style={{
                      width: 190 * ruleProgress, height: 3,
                      background: `linear-gradient(to right, transparent, ${COLORS.amberGold})`,
                    }} />
                    <div style={{
                      fontFamily: FONT_STACK, fontSize: 36, fontWeight: 800,
                      color: COLORS.amberGold, letterSpacing: '0.15em',
                    }}>
                      解脱双手 · 抢占先机
                    </div>
                    <div style={{
                      width: 190 * ruleProgress, height: 3,
                      background: `linear-gradient(to left, transparent, ${COLORS.amberGold})`,
                    }} />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </SceneMotionWrapper>
  );
};
