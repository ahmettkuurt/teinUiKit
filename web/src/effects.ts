import type { BrandPalette } from './shared/brands.js';
import type { Colors } from './shared/colors.js';

// The same builders make the CSS variables (called with var(--...) references)
// and the resolved values of createTheme (called with plain colors).

/** Figma: effect styles "shadow/*", as CSS box-shadow values. */
export function createShadows(colors: Colors, palette: Pick<BrandPalette, 'glow'>) {
  const soft = colors.effect.shadowSoft;
  const strong = colors.effect.shadowStrong;
  return {
    xs: `0 1px 2px 0 ${soft}`,
    sm: `0 1px 2px -1px ${soft}, 0 1px 3px 0 ${soft}`,
    md: `0 2px 4px -2px ${soft}, 0 4px 8px -2px ${soft}`,
    lg: `0 4px 8px -4px ${soft}, 0 12px 24px -4px ${strong}`,
    xl: `0 8px 16px -8px ${soft}, 0 24px 48px -12px ${strong}`,
    brand: `0 8px 24px -4px ${palette.glow}`,
  };
}

/** Figma: effect style "focus/ring", as a CSS box-shadow value: a 2 px gap, then a 2 px ring. */
export function createFocusRing(colors: Colors): string {
  return `0 0 0 2px ${colors.effect.ringGap}, 0 0 0 4px ${colors.border.focus}`;
}

/** Figma: paint styles "gradient/*", as CSS background-image values. */
export function createGradients(colors: Colors, palette: Pick<BrandPalette, 'brand'>) {
  return {
    brand: `linear-gradient(to bottom right, ${palette.brand[300]} 0%, ${palette.brand[500]} 50%, ${palette.brand[700]} 100%)`,
    brandSoft: `linear-gradient(to bottom right, ${colors.bg.brandSoft} 0%, ${colors.bg.brandSoftHover} 100%)`,
    skeleton: `linear-gradient(to right, ${colors.bg.subtle} 0%, ${colors.bg.muted} 50%, ${colors.bg.subtle} 100%)`,
    scrimBottom: 'linear-gradient(to bottom, #00000000 0%, #000000b8 100%)',
  };
}

export type Shadows = ReturnType<typeof createShadows>;
export type Gradients = ReturnType<typeof createGradients>;
export type GradientName = keyof Gradients;

/** Figma: effect style "blur/overlay". Background blur in px. */
export const blur = { overlay: 20 } as const;
