// Copied from ../src/tokens/scale.ts by tools/sync.mjs. Do not edit here.
// Figma: "shape" collection. One mode per corner style.
export type ShapeName = 'rounded' | 'soft' | 'pill' | 'sharp';

export interface Radius {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl': number;
  full: number;
  control: number;
  card: number;
  modal: number;
}

export const shapes: Record<ShapeName, Radius> = {
  rounded: { xs: 4, sm: 6, md: 8, lg: 12, xl: 16, '2xl': 24, full: 999, control: 10, card: 16, modal: 20 },
  soft: { xs: 6, sm: 10, md: 14, lg: 20, xl: 28, '2xl': 36, full: 999, control: 14, card: 24, modal: 28 },
  pill: { xs: 6, sm: 10, md: 14, lg: 20, xl: 28, '2xl': 36, full: 999, control: 999, card: 24, modal: 28 },
  sharp: { xs: 0, sm: 0, md: 2, lg: 2, xl: 4, '2xl': 4, full: 999, control: 2, card: 4, modal: 4 },
};

// Figma: "size" collection.
export const space = {
  0: 0, 2: 2, 4: 4, 6: 6, 8: 8, 10: 10, 12: 12, 14: 14, 16: 16, 20: 20, 24: 24, 28: 28,
  32: 32, 40: 40, 48: 48, 56: 56, 64: 64, 80: 80, 96: 96, 120: 120,
} as const;

export const size = {
  control: { sm: 32, md: 40, lg: 48 },
  touchMin: 44,
  icon: { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 },
  stroke: { default: 1, strong: 2, focus: 2 },
  screenMargin: 16,
  gutter: 24,
} as const;

// Figma: "motion" collection. Durations in ms; easings as cubic bezier points for Easing.bezier(...).
export const motion = {
  duration: { instant: 80, fast: 150, base: 240, slow: 400, slower: 600 },
  easing: {
    standard: [0.2, 0, 0, 1],
    decelerate: [0, 0, 0, 1],
    accelerate: [0.3, 0, 1, 1],
  },
  spring: { mass: 1, stiffness: 300, damping: 22 },
} as const;
