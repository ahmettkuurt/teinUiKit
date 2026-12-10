import { brands, type BrandName, type BrandPalette } from './shared/brands.js';
import { createColors, type ColorMode, type Colors } from './shared/colors.js';
import { shapes, type Radius, type ShapeName } from './shared/scale.js';
import { blur, createFocusRing, createGradients, createShadows, type Gradients, type Shadows } from './effects.js';
import { breakpoints, fontFamily, fontWeight, layout, motion, size, space } from './tokens.js';
import { createTypography, type Typography } from './typography.js';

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
  font: { family: typeof fontFamily; weight: typeof fontWeight };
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
export function createTheme(options: ThemeOptions = {}): Theme {
  const brand = options.brand ?? 'cyan';
  const mode = options.mode ?? 'dark';
  const shape = options.shape ?? 'rounded';
  const palette = brands[brand];
  const colors = createColors(palette, mode);
  return {
    brand,
    mode,
    shape,
    isDark: mode === 'dark',
    colors,
    palette,
    radius: shapes[shape],
    space,
    size,
    layout,
    breakpoints,
    motion,
    font: { family: fontFamily, weight: fontWeight },
    typography: createTypography(),
    shadows: createShadows(colors, palette),
    focusRing: createFocusRing(colors),
    gradients: createGradients(colors, palette),
    blur,
  };
}
