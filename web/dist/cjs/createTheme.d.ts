import { type BrandName, type BrandPalette } from './shared/brands.js';
import { type ColorMode, type Colors } from './shared/colors.js';
import { type Radius, type ShapeName } from './shared/scale.js';
import { blur, type Gradients, type Shadows } from './effects.js';
import { breakpoints, fontFamily, fontWeight, layout, motion, size, space } from './tokens.js';
import { type Typography } from './typography.js';
export interface ThemeOptions {
    /** Figma "brand" mode. Default: cyan. */
    brand?: BrandName;
    /** Figma "color" mode. Default: dark. */
    mode?: ColorMode;
    /** Figma "shape" mode. Default: rounded. */
    shape?: ShapeName;
}
export interface Theme {
    brand: BrandName;
    mode: ColorMode;
    shape: ShapeName;
    isDark: boolean;
    /** Semantic colors. */
    colors: Colors;
    /** Raw scales of the active brand, for the rare case a semantic color does not fit. */
    palette: BrandPalette;
    /** px */
    radius: Radius;
    /** px */
    space: typeof space;
    /** px */
    size: typeof size;
    /** px */
    layout: typeof layout;
    /** px */
    breakpoints: typeof breakpoints;
    motion: typeof motion;
    font: {
        family: typeof fontFamily;
        weight: typeof fontWeight;
    };
    typography: Typography;
    /** CSS box-shadow values. */
    shadows: Shadows;
    /** CSS box-shadow value. */
    focusRing: string;
    /** CSS background-image values. */
    gradients: Gradients;
    /** px */
    blur: typeof blur;
}
/**
 * The tokens as plain values for one brand, mode and shape: hex colors, numbers, CSS strings.
 * For places where a CSS variable cannot be used, such as a canvas or a chart library.
 * In styles prefer the CSS variables (or `vars`), which switch theme without any JavaScript.
 */
export declare function createTheme(options?: ThemeOptions): Theme;
