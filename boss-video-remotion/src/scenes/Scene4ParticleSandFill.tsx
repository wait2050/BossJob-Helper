import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { COLORS, FONT_STACK, SHADOWS } from '../theme';
import { SceneMotionWrapper } from '../components/SceneTransition';

const frac = (x: number) => x - Math.floor(x);
const rnd = (i: number, salt: number) => frac(Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453);

const CARD = { x: 90, y: 520, w: 900, h: 960 };
const PLOT_BOTTOM = CARD.y + CARD.h - 120;
const GRAIN = 18;
const PER_LAYER = 7;
const BAR_W = GRAIN * PER_LAYER;
const DROP_FROM = 380;
const GRAV = 1.8;
const STAGGER = 6;
const RATE = 0.28;

const BARS = [
  { cx: CARD.x + 130, h: 210, label: '20次/日', sub: '手动投递', color: COLORS.textFaint },
  { cx: CARD.x + 350, h: 620, label: '150+次', sub: '海投助手', color: COLORS.amberGold, isHero: true },
  { cx: CARD.x + 570, h: 440, label: '3倍↑', sub: '面试邀约', color: COLORS.bossTeal },
  { cx: CARD.x + 770, h: 540, label: '90%↑', sub: '节省时间', color: COLORS.aiPurple },
].map((b) => ({ ...b, layers: Math.round(b.h / GRAIN), n: Math.round(b.h / GRAIN) * PER_LAYER }));

const fallTime = (dist: number) => Math.sqrt((2 * dist) / GRAV);
const departOf = (bar: number, i: number) => 8 + bar * STAGGER + i * RATE + rnd(i, bar * 7 + 1) * 1.5;

export const Scene4ParticleSandFill: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <SceneMotionWrapper durationInFrames={165} fadeInFrames={12} fadeOutFrames={14}>
      <AbsoluteFill style={{ background: COLORS.bgDark, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 180, width: '100%', textAlign: 'center' }}>
          <div style={{
            fontFamily: FONT_STACK, fontSize: 68, fontWeight: 900,
            color: COLORS.white, textShadow: '0 6px 20px rgba(0,0,0,0.8)',
          }}>
            求职效能 · 几何级爆发
          </div>
          <div style={{
            fontFamily: FONT_STACK, fontSize: 32, fontWeight: 700,
            color: COLORS.amberGold, marginTop: 16, letterSpacing: '0.1em',
          }}>
            一键开启全自动量化投递
          </div>
        </div>

        <div style={{
          position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h,
          background: COLORS.bgCard, border: `3px solid ${COLORS.border}`, borderRadius: 36,
          boxSizing: 'border-box', padding: 40, boxShadow: SHADOWS.punch,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontFamily: FONT_STACK, fontSize: 32, fontWeight: 800, color: COLORS.white }}>
              📊 投递产出对比 (每日)
            </div>
            <div style={{ fontFamily: FONT_STACK, fontSize: 24, color: COLORS.bossTeal, fontWeight: 700 }}>
              实时数据模拟
            </div>
          </div>
        </div>

        <div style={{
          position: 'absolute', left: CARD.x + 40, top: PLOT_BOTTOM,
          width: CARD.w - 80, height: 4, background: COLORS.border,
        }} />

        {BARS.map((bar, b) => {
          const left = bar.cx - BAR_W / 2;
          const lastLand = departOf(b, bar.n - 1) + fallTime(DROP_FROM);
          const doneAt = lastLand + 7;

          const solidOp = interpolate(frame, [doneAt, doneAt + 10], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });

          const labelScale = interpolate(frame, [doneAt + 4, doneAt + 16], [0, 1], {
            easing: Easing.out(Easing.back(2.2)),
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });

          return (
            <React.Fragment key={b}>
              {solidOp > 0 && (
                <div style={{
                  position: 'absolute', left, top: PLOT_BOTTOM - bar.h,
                  width: BAR_W, height: bar.h,
                  background: bar.isHero
                    ? `linear-gradient(to top, ${COLORS.amberGold}, #FBBF24)`
                    : bar.color,
                  borderRadius: '12px 12px 0 0', opacity: solidOp,
                  boxShadow: bar.isHero ? SHADOWS.amberGlow : 'none',
                }} />
              )}

              {labelScale > 0 && (
                <>
                  <div style={{
                    position: 'absolute', left: bar.cx - 90, top: PLOT_BOTTOM - bar.h - 80, width: 180,
                    textAlign: 'center', fontFamily: FONT_STACK, fontWeight: 900,
                    fontSize: bar.isHero ? 48 : 38, color: bar.color,
                    transform: `scale(${labelScale})`,
                    textShadow: '0 4px 12px rgba(0,0,0,0.8)',
                  }}>
                    {bar.label}
                  </div>
                  <div style={{
                    position: 'absolute', left: bar.cx - 80, top: PLOT_BOTTOM + 24, width: 160,
                    textAlign: 'center', fontFamily: FONT_STACK, fontWeight: 800,
                    fontSize: 26, color: bar.isHero ? COLORS.amberGold : COLORS.textSecondary,
                  }}>
                    {bar.sub}
                  </div>
                </>
              )}

              {solidOp < 1 && Array.from({ length: bar.n }).map((_, i) => {
                const depart = departOf(b, i);
                const age = frame - depart;
                if (age <= 0) return null;
                const layer = Math.floor(i / PER_LAYER);
                const col = i % PER_LAYER;
                const targetTop = PLOT_BOTTOM - (layer + 1) * GRAIN;
                const startTop = targetTop - DROP_FROM - rnd(i, b * 13 + 3) * 80;
                const dist = targetTop - startTop;
                const tLand = fallTime(dist);
                let top: number;
                if (age < tLand) {
                  top = startTop + 0.5 * GRAV * age * age;
                } else {
                  const ba = age - tLand;
                  const bounce = ba < 6 ? Math.sin((ba / 6) * Math.PI) * GRAIN * 2 * 0.15 * (1 + rnd(i, b * 13 + 9)) : 0;
                  top = targetTop - bounce;
                }
                return (
                  <div key={i} style={{
                    position: 'absolute', left: left + col * GRAIN + 1, top,
                    width: GRAIN - 2, height: GRAIN - 2,
                    background: bar.isHero ? COLORS.amberGold : bar.color,
                    opacity: 1 - solidOp,
                    borderRadius: 3,
                  }} />
                );
              })}
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
    </SceneMotionWrapper>
  );
};
