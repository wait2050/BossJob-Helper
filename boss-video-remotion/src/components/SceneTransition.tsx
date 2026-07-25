import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';

/**
 * 电影感转场组件: 提供光爆 (FlashBloom) 与 柔和运镜融合
 */
export const SceneTransition: React.FC<{
  duration?: number;
  color?: string;
}> = ({ duration = 12, color = COLORS.bossTeal }) => {
  const frame = useCurrentFrame();

  // 0 -> peak -> 0 柔和呼吸光脉冲
  const opacity = interpolate(
    frame,
    [0, duration * 0.4, duration],
    [0, 0.75, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const scale = interpolate(
    frame,
    [0, duration * 0.5, duration],
    [0.85, 1.15, 1.3],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity }}>
      <div style={{
        position: 'absolute', inset: -100,
        background: `radial-gradient(ellipse at 50% 50%, ${color} 0%, rgba(0,190,189,0.3) 45%, transparent 75%)`,
        transform: `scale(${scale})`,
        filter: 'blur(20px)',
      }} />
    </AbsoluteFill>
  );
};

/**
 * 镜头平滑入场/出场包裹层 (带微缩放与渐变融入)
 */
export const SceneMotionWrapper: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}> = ({
  children,
  durationInFrames,
  fadeInFrames = 12,
  fadeOutFrames = 12,
}) => {
  const frame = useCurrentFrame();

  // 入场渐入 + 微放大 (0.96 -> 1.0)
  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scaleIn = interpolate(frame, [0, fadeInFrames], [0.96, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 出场渐隐 + 微推近 (1.0 -> 1.04)
  const fadeOut = interpolate(
    frame,
    [durationInFrames - fadeOutFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const scaleOut = interpolate(
    frame,
    [durationInFrames - fadeOutFrames, durationInFrames],
    [1.0, 1.04],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = Math.min(fadeIn, fadeOut);
  const currentScale = frame < fadeInFrames ? scaleIn : scaleOut;
  const blur = frame > durationInFrames - fadeOutFrames
    ? interpolate(frame, [durationInFrames - fadeOutFrames, durationInFrames], [0, 8])
    : 0;

  return (
    <AbsoluteFill style={{
      opacity,
      transform: `scale(${currentScale})`,
      filter: blur > 0 ? `blur(${blur}px)` : undefined,
    }}>
      {children}
    </AbsoluteFill>
  );
};
