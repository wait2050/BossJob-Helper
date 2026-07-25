import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Img, staticFile } from 'remotion';
import { COLORS, FONT_STACK, SHADOWS } from '../theme';
import { SceneMotionWrapper } from '../components/SceneTransition';

const easeFall = Easing.bezier(0.5, 0.05, 0.6, 1);

const FloatWrap: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => (
  <div style={{ position: 'relative' }}>
    {h > 1.5 && (
      <div style={{
        position: 'absolute', inset: 0,
        transform: `translate(${h * 0.22}px, ${h * 0.42}px) scale(${1 + h * 0.0011})`,
        filter: `blur(${3.5 + h * 0.085}px) brightness(0.28) saturate(0.4)`,
        opacity: Math.min(0.45, 0.16 + h * 0.005),
        pointerEvents: 'none',
      }}>{children}</div>
    )}
    <div style={{ transform: `translate(${-h * 0.34}px, ${-h * 0.78}px)` }}>{children}</div>
  </div>
);

const liftOf = (t: number, land: number, H = 140) => {
  const FALL = 0.34;
  const p = Math.min(1, Math.max(0, (t - (land - FALL)) / FALL));
  return (1 - easeFall(p)) * H;
};

const Sections = [
  {
    title: '⚙️ ① 搜索配置 & 公司黑名单',
    img: 'shot_search.png',
    tags: [
      { text: '🎯 岗位/城市/薪资精筛', land: 0.25, color: COLORS.bossTeal },
      { text: '🚫 独家黑名单：一键剔除烂厂', land: 0.5, color: COLORS.danger },
      { text: '📊 5维筛选规则全覆盖', land: 0.75, color: COLORS.amberGold },
    ],
  },
  {
    title: '📄 ② 多简历管理 & AI 招呼语',
    img: 'shot_run.png',
    tags: [
      { text: '📂 针对不同岗位准备多版简历', land: 0.3, color: COLORS.aiPurple },
      { text: '🤖 DeepSeek AI 自动生成敲门砖', land: 0.55, color: COLORS.bossTeal },
      { text: '⏰ 超过 14 天僵尸 HR 自动跳过', land: 0.8, color: COLORS.amberGold },
    ],
  },
  {
    title: '📜 ③ 实时投递历史 & 自动去重',
    img: 'shot_history.png',
    tags: [
      { text: '⚡ 再次投递自动过滤已投岗位', land: 0.3, color: COLORS.success },
      { text: '🔍 支持公司/岗位快速搜索', land: 0.6, color: COLORS.bossTeal },
      { text: '🛡️ 自适应间隔防止触发风控', land: 0.85, color: COLORS.amberGold },
    ],
  },
];

const SEG_LEN = 85;
const FADE = 10;

export const Scene3GrazeFaceTour: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <SceneMotionWrapper durationInFrames={255} fadeInFrames={12} fadeOutFrames={14}>
      <AbsoluteFill style={{ background: COLORS.bgDark, overflow: 'hidden' }}>
        {Sections.map((sec, i) => {
          const start = i * SEG_LEN;
          const local = frame - start;
          if (local < -FADE || local > SEG_LEN + FADE) return null;
          const t = Math.min(1, Math.max(0, local / SEG_LEN));

          const opacity = interpolate(local, [-FADE, 0, SEG_LEN - FADE, SEG_LEN], [i === 0 ? 1 : 0, 1, 1, i === Sections.length - 1 ? 1 : 0]);

          const camX = interpolate(t, [0, 1], [-80, 80]);
          const camY = interpolate(t, [0, 1], [60, -60]);

          return (
            <AbsoluteFill key={i} style={{ opacity }}>
              <div style={{
                position: 'absolute', inset: 0,
                perspective: 1100, perspectiveOrigin: '50% 45%',
              }}>
                <div style={{
                  position: 'absolute', left: '50%', top: '50%', width: 860, height: 1420,
                  transform: `translate(-50%, -50%) translate3d(${camX}px, ${camY}px, 0) rotateX(14deg) rotateY(-18deg) rotateZ(3deg)`,
                  transformStyle: 'preserve-3d',
                }}>
                  <div style={{
                    width: '100%', height: '100%', borderRadius: 32,
                    background: COLORS.bgCard, border: `3px solid ${COLORS.border}`,
                    overflow: 'hidden', boxShadow: SHADOWS.punch,
                    position: 'relative',
                  }}>
                    <Img src={staticFile(sec.img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>

                  <div style={{
                    position: 'absolute', left: 40, right: 40, bottom: 80,
                    display: 'flex', flexDirection: 'column', gap: 20,
                  }}>
                    {sec.tags.map((tag, idx) => {
                      const h = liftOf(t, tag.land, 150);
                      return (
                        <FloatWrap key={idx} h={h}>
                          <div style={{
                            background: tag.color,
                            color: tag.color === COLORS.amberGold || tag.color === COLORS.bossTeal ? COLORS.bgDark : COLORS.white,
                            fontFamily: FONT_STACK,
                            fontWeight: 900,
                            fontSize: 32,
                            padding: '16px 28px',
                            borderRadius: 20,
                            boxShadow: SHADOWS.punch,
                            border: `2px solid ${COLORS.white}`,
                            display: 'inline-block',
                          }}>
                            {tag.text}
                          </div>
                        </FloatWrap>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div style={{
                position: 'absolute', top: 90, left: 60, right: 60,
                fontFamily: FONT_STACK, fontSize: 44, fontWeight: 900,
                color: COLORS.white, textShadow: '0 4px 12px rgba(0,0,0,0.8)',
              }}>
                {sec.title}
              </div>

              <AbsoluteFill style={{
                background: 'radial-gradient(ellipse 85% 75% at 50% 50%, transparent 45%, rgba(11,13,18,0.7) 80%, rgba(11,13,18,0.95) 100%)',
                pointerEvents: 'none',
              }} />
            </AbsoluteFill>
          );
        })}
      </AbsoluteFill>
    </SceneMotionWrapper>
  );
};
