import { AbsoluteFill } from 'remotion';
import { theme, alpha } from '../theme';
import { useTimeline } from '../lib';

/* Layer 1 — drifting gradient mesh. Loop-safe: every drift is a whole number of cycles. */
const BgMesh = ({ tint, tint2 }) => {
  const { phase } = useTimeline();
  const a = phase(1);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 90% at 50% 0%, ${theme.colors.bgAlt} 0%, ${theme.colors.bg} 62%)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: '95%',
          aspectRatio: '1',
          left: '-28%',
          top: '-48%',
          borderRadius: '50%',
          transform: `translate3d(${Math.sin(a) * 40}px, ${Math.cos(a) * 30}px, 0)`,
          background: `radial-gradient(circle, ${alpha(theme.colors[tint], 0.3)} 0%, transparent 62%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: '85%',
          aspectRatio: '1',
          right: '-30%',
          bottom: '-50%',
          borderRadius: '50%',
          transform: `translate3d(${Math.cos(a) * -36}px, ${Math.sin(a * 2) * 24}px, 0)`,
          background: `radial-gradient(circle, ${alpha(theme.colors[tint2], 0.24)} 0%, transparent 64%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${alpha(theme.colors.primarySoft, 0.05)} 1px, transparent 1px), linear-gradient(90deg, ${alpha(theme.colors.primarySoft, 0.05)} 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 20%, transparent 80%)',
        }}
      />
    </AbsoluteFill>
  );
};

/* Layer 4 — color grade: unifies every panel into one look. */
const Grade = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.primary, mixBlendMode: 'soft-light', opacity: 0.14 }} />
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${alpha(theme.colors.black, 0.18)}, transparent 24%, transparent 76%, ${alpha(theme.colors.black, 0.28)})`,
      }}
    />
  </AbsoluteFill>
);

/* Layer 5a — procedural film grain, moved with transforms only (compositor-cheap). */
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;
const Grain = () => {
  const { frame } = useTimeline();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: -200,
          backgroundImage: NOISE,
          backgroundSize: '200px 200px',
          transform: `translate3d(${(frame * 37) % 200}px, ${(frame * 59) % 200}px, 0)`,
          opacity: 0.07,
          mixBlendMode: 'overlay',
        }}
      />
    </AbsoluteFill>
  );
};

/* Layer 5b — vignette, always on top. */
const Vignette = () => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse at center, transparent 58%, ${alpha(theme.colors.black, 0.38)} 100%)`,
    }}
  />
);

/**
 * Five-layer stack used by every composition:
 * mesh → content (layers 2+3) → grade → grain → vignette.
 * `loopExit` plays a fast exit over the last 0.4s so loops restart cleanly.
 */
export const Stage = ({ children, tint = 'primary', tint2 = 'indigo', loopExit = true }) => {
  const { durationInFrames, fps, ramp } = useTimeline();
  const end = durationInFrames / fps;
  const q = loopExit ? ramp(end - 0.4, end, theme.ease.in) : 0;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.bg,
        fontFamily: theme.fonts.body,
        color: theme.colors.text,
        overflow: 'hidden',
      }}
    >
      <BgMesh tint={tint} tint2={tint2} />
      <AbsoluteFill
        style={{
          opacity: 1 - q,
          transform: `translate3d(0, ${-16 * q}px, 0) scale(${1 - 0.025 * q})`,
          filter: q > 0.01 ? `blur(${q * 5}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
      <Grade />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};
