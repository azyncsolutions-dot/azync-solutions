import { Easing } from 'remotion';

// Single source of truth for every AZync live animation.
// Never inline colors, easings or spring configs inside a composition.
export const theme = {
  colors: {
    bg: '#050915',
    bgAlt: '#0B1430',
    panel: 'rgba(14, 23, 48, 0.82)',
    panelHi: 'rgba(24, 38, 78, 0.92)',
    line: 'rgba(130, 165, 255, 0.14)',
    lineHi: 'rgba(130, 175, 255, 0.38)',
    primary: '#2F8CFF', // hero blue: at most one glowing element per frame
    primarySoft: '#86BFFF',
    indigo: '#5B5CF6',
    accent: '#22D3EE',
    success: '#34D399',
    alert: '#FF5C7A',
    amber: '#FBBF24',
    text: '#EEF3FF',
    textDim: '#9AA8CC',
    textFaint: '#5F6E96',
    paper: '#F5F8FF',
    ink: '#0F172A',
    black: '#000000',
    white: '#FFFFFF',
  },
  fonts: {
    display: "'Plus Jakarta Sans', 'Inter', sans-serif",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },
  // Linear is forbidden.
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1), // easeOutExpo: entrances
    inOut: Easing.bezier(0.83, 0, 0.17, 1), // easeInOutQuint: moves
    in: Easing.bezier(0.7, 0, 0.84, 0), // exits only
    steady: Easing.bezier(0.33, 0, 0.67, 1), // typing / streaming text
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
    glide: { damping: 26, stiffness: 120, mass: 1 },
  },
  radius: { sm: 10, md: 14, lg: 22, pill: 999 },
};

/** Hex color + alpha → rgba() string. Keeps every tint derived from the theme. */
export const alpha = (hex, a) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

export const glow = (color, strength = 1) =>
  `0 0 ${36 * strength}px ${alpha(color, 0.45)}, 0 0 ${90 * strength}px ${alpha(color, 0.22)}`;
