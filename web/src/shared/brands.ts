// Copied from ../src/tokens/brands.ts by tools/sync.mjs. Do not edit here.
import { primitives, type ColorScale, type NeutralScale } from './primitives.js';

// Figma: "brand" collection. One mode per brand: accent scale plus the neutral scale that goes with it.
export interface BrandPalette {
  brand: ColorScale;
  glow: string;
  neutral: NeutralScale;
  glassDark: string;
}

export type BrandName = 'cyan' | 'indigo' | 'emerald' | 'rose' | 'gold';

export const brands: Record<BrandName, BrandPalette> = {
  cyan: {
    brand: {
      50: '#e9fbff', 100: '#c8f5ff', 200: '#96ebff', 300: '#57e0ff', 400: '#00d4ff',
      500: '#00a8e6', 600: '#0b74c4', 700: '#0d55a8', 800: '#0c3a8e', 900: '#0a2560',
    },
    glow: '#00d4ff59',
    neutral: primitives.navy,
    glassDark: '#0a1628a6',
  },
  indigo: {
    brand: {
      50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8',
      500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81',
    },
    glow: '#6366f159',
    neutral: primitives.neutral,
    glassDark: '#18181ba6',
  },
  emerald: {
    brand: {
      50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399',
      500: '#10b981', 600: '#05845f', 700: '#046c4e', 800: '#06573f', 900: '#05432f',
    },
    glow: '#10b98159',
    neutral: primitives.neutral,
    glassDark: '#18181ba6',
  },
  rose: {
    brand: {
      50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185',
      500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337',
    },
    glow: '#f43f5e59',
    neutral: primitives.neutral,
    glassDark: '#18181ba6',
  },
  gold: {
    brand: {
      50: '#fbf8ec', 100: '#f6edcb', 200: '#edda98', 300: '#e3c566', 400: '#d6ae40',
      500: '#c0962a', 600: '#946a12', 700: '#775412', 800: '#5f4414', 900: '#4d3813',
    },
    glow: '#c0962a59',
    neutral: primitives.neutral,
    glassDark: '#18181ba6',
  },
};
