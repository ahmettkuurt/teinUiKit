import type { BrandPalette } from './shared/brands.js';
import type { Colors } from './shared/colors.js';
/** Figma: effect styles "shadow/*", as CSS box-shadow values. */
export declare function createShadows(colors: Colors, palette: Pick<BrandPalette, 'glow'>): {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    brand: string;
};
/** Figma: effect style "focus/ring", as a CSS box-shadow value: a 2 px gap, then a 2 px ring. */
export declare function createFocusRing(colors: Colors): string;
/** Figma: paint styles "gradient/*", as CSS background-image values. */
export declare function createGradients(colors: Colors, palette: Pick<BrandPalette, 'brand'>): {
    brand: string;
    brandSoft: string;
    skeleton: string;
    scrimBottom: string;
};
export type Shadows = ReturnType<typeof createShadows>;
export type Gradients = ReturnType<typeof createGradients>;
export type GradientName = keyof Gradients;
/** Figma: effect style "blur/overlay". Background blur in px. */
export declare const blur: {
    readonly overlay: 20;
};
