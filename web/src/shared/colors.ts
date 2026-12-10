// Copied from ../src/tokens/colors.ts by tools/sync.mjs. Do not edit here.
import type { BrandPalette } from './brands.js';
import { primitives, type ColorStep, type NeutralStep } from './primitives.js';

export type ColorMode = 'dark' | 'light';

// Figma: "color" collection (modes Dark, Light). Each token is [dark, light].
// n.* = neutral scale of the brand, b.* = accent scale of the brand,
// green/amber/red/blue.* = primitives, glass = dark glass of the brand, #... = fixed value.
// Figma name "bg/brand-soft" is colors.bg.brandSoft here.
export const SEMANTIC = {
  bg: {
    page: ['n.950', 'n.50'],
    surface: ['n.900', 'n.0'],
    elevated: ['n.850', 'n.0'],
    subtle: ['n.800', 'n.100'],
    muted: ['n.700', 'n.200'],
    inverse: ['n.50', 'n.900'],
    disabled: ['n.800', 'n.100'],
    glass: ['glass', '#ffffffb8'],
    overlay: ['#000000a6', '#09090b80'],
    brand: ['b.400', 'b.600'],
    brandHover: ['b.300', 'b.700'],
    brandPressed: ['b.200', 'b.800'],
    brandSoft: ['b.900', 'b.50'],
    brandSoftHover: ['b.800', 'b.100'],
    success: ['green.600', 'green.700'],
    successSoft: ['green.900', 'green.50'],
    warning: ['amber.400', 'amber.500'],
    warningSoft: ['amber.900', 'amber.50'],
    danger: ['red.600', 'red.600'],
    dangerHover: ['red.500', 'red.700'],
    dangerSoft: ['red.900', 'red.50'],
    info: ['blue.600', 'blue.600'],
    infoSoft: ['blue.900', 'blue.50'],
  },
  text: {
    primary: ['n.50', 'n.900'],
    secondary: ['n.300', 'n.600'],
    muted: ['n.400', 'n.500'],
    disabled: ['n.600', 'n.400'],
    onBrand: ['n.950', 'n.0'],
    onInverse: ['n.900', 'n.0'],
    onColor: ['n.0', 'n.0'],
    onWarning: ['n.950', 'n.950'],
    brand: ['b.300', 'b.700'],
    success: ['green.300', 'green.700'],
    warning: ['amber.300', 'amber.800'],
    danger: ['red.300', 'red.700'],
    info: ['blue.300', 'blue.700'],
  },
  border: {
    default: ['n.800', 'n.200'],
    strong: ['n.700', 'n.300'],
    inverse: ['n.50', 'n.900'],
    brand: ['b.400', 'b.600'],
    focus: ['b.400', 'b.500'],
    success: ['green.700', 'green.300'],
    warning: ['amber.700', 'amber.300'],
    danger: ['red.400', 'red.500'],
    info: ['blue.700', 'blue.300'],
  },
  effect: {
    shadowSoft: ['#00000066', '#09090b14'],
    shadowStrong: ['#00000099', '#09090b24'],
    ringGap: ['n.900', 'n.0'],
  },
} as const;

type Semantic = typeof SEMANTIC;
export type Colors = { [G in keyof Semantic]: { [K in keyof Semantic[G]]: string } };

function resolve(ref: string, palette: BrandPalette): string {
  if (ref.startsWith('#')) return ref;
  if (ref === 'glass') return palette.glassDark;
  const [scale, step] = ref.split('.');
  if (scale === 'n') return palette.neutral[Number(step) as NeutralStep];
  if (scale === 'b') return palette.brand[Number(step) as ColorStep];
  return primitives[scale as 'green' | 'amber' | 'red' | 'blue'][Number(step) as ColorStep];
}

export function createColors(palette: BrandPalette, mode: ColorMode): Colors {
  const index = mode === 'dark' ? 0 : 1;
  const out: Record<string, Record<string, string>> = {};
  for (const group of Object.keys(SEMANTIC) as (keyof Semantic)[]) {
    const tokens = SEMANTIC[group] as Record<string, readonly [string, string]>;
    const resolved: Record<string, string> = {};
    for (const name of Object.keys(tokens)) resolved[name] = resolve(tokens[name][index], palette);
    out[group] = resolved;
  }
  return out as Colors;
}
