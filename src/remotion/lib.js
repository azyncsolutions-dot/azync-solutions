import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from './theme';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };

/**
 * Timeline helpers. Every time value is in SECONDS and converted through fps,
 * so no composition ever contains a magic frame number.
 */
export const useTimeline = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const s = (sec) => Math.round(sec * fps);
  const t = frame / fps;
  /** spring progress (0 → ~1, may overshoot) starting at `at` seconds */
  const sp = (at, config = theme.spring.smooth) => spring({ frame: frame - s(at), fps, config });
  /** eased 0 → 1 between two times */
  const ramp = (from, to, easing = theme.ease.out) =>
    interpolate(frame, [s(from), s(to)], [0, 1], { ...CLAMP, easing });
  /** 1 inside [from, to] with eased edges, 0 outside */
  const windowed = (from, to, edge = 0.25) =>
    ramp(from, from + edge) * (1 - ramp(to - edge * 0.6, to, theme.ease.in));
  /** loop-safe phase in radians: completes `cycles` full turns per loop */
  const phase = (cycles = 1) => (frame / durationInFrames) * Math.PI * 2 * cycles;
  return {
    frame,
    t,
    fps,
    durationInFrames,
    width,
    height,
    wide: width > height * 1.25,
    s,
    sp,
    ramp,
    windowed,
    phase,
  };
};

export const clamp01 = (v) => Math.max(0, Math.min(1, v));
export const mix = (p, a, b) => a + (b - a) * p;

/** Three-property entrance (opacity + rise + scale) from a spring progress. */
export const enter = (p, { y = 26, x = 0, scale = 0.94, blur = 0 } = {}) => ({
  opacity: clamp01(p * 1.25),
  transform: `translate3d(${(1 - p) * x}px, ${(1 - p) * y}px, 0) scale(${mix(p, scale, 1)})`,
  filter: blur ? `blur(${Math.max(0, (1 - p) * blur)}px)` : undefined,
});

/** Fast exit (ease-in) layered on top of an entrance. */
export const exitStyle = (q, { y = -18, scale = 0.97 } = {}) => ({
  opacity: 1 - q,
  transform: `translate3d(0, ${q * y}px, 0) scale(${mix(q, 1, scale)})`,
});

/** mm:ss clock */
export const clock = (sec) => {
  const v = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
};

export const money = (v) => `$${Math.round(v).toLocaleString('en-US')}`;

/** deterministic pseudo-noise in [0, 1] — never Math.random in a composition */
export const noise = (seed) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** point on a cubic bezier */
export const bezierPoint = (p0, p1, p2, p3, u) => {
  const v = 1 - u;
  return {
    x: v * v * v * p0.x + 3 * v * v * u * p1.x + 3 * v * u * u * p2.x + u * u * u * p3.x,
    y: v * v * v * p0.y + 3 * v * v * u * p1.y + 3 * v * u * u * p2.y + u * u * u * p3.y,
  };
};
