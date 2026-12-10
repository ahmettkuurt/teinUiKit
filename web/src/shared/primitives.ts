// Copied from ../src/tokens/primitives.ts by tools/sync.mjs. Do not edit here.
// Figma: "primitive" collection. Raw color scales, never used directly in screens.
export const primitives = {
  neutral: {
    0: '#ffffff', 50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8', 400: '#a1a1aa', 500: '#71717a',
    600: '#52525b', 700: '#3f3f46', 800: '#27272a', 850: '#1f1f23', 900: '#18181b', 950: '#09090b',
  },
  navy: {
    0: '#ffffff', 50: '#f3f9fb', 100: '#e8f4f8', 200: '#d3e4ec', 300: '#b4ccd8', 400: '#8baab8', 500: '#557584',
    600: '#3c5566', 700: '#1d3654', 800: '#132a49', 850: '#0d1f3c', 900: '#0a1628', 950: '#040810',
  },
  green: {
    50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e',
    600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d',
  },
  amber: {
    50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b',
    600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f',
  },
  red: {
    50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444',
    600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d',
  },
  blue: {
    50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6',
    600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a',
  },
} as const;

export type NeutralStep = 0 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 850 | 900 | 950;
export type ColorStep = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
export type NeutralScale = Record<NeutralStep, string>;
export type ColorScale = Record<ColorStep, string>;
