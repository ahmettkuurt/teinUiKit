import { type BrandName, type BrandPalette } from '../tokens/brands';
import { type ColorMode, type Colors } from '../tokens/colors';
import { createGradients, createShadows } from '../tokens/effects';
import { motion, size, space, type Radius, type ShapeName } from '../tokens/scale';
import { type FontFamilies, type Typography } from '../tokens/typography';
export interface ThemeOptions {
    /** Figma "brand" mode. Default: cyan. */
    brand?: BrandName;
    /** Figma "color" mode. Default: dark. */
    mode?: ColorMode;
    /** Figma "shape" mode. Default: rounded. */
    shape?: ShapeName;
    /** Font family names as they are registered in the app. */
    fonts?: Partial<FontFamilies>;
}
export interface Theme {
    brand: BrandName;
    mode: ColorMode;
    shape: ShapeName;
    isDark: boolean;
    /** Semantic colors. Use these in screens. */
    colors: Colors;
    /** Raw scales of the active brand, for the rare case a semantic color does not fit. */
    palette: BrandPalette;
    radius: Radius;
    space: typeof space;
    size: typeof size;
    motion: typeof motion;
    typography: Typography;
    shadows: ReturnType<typeof createShadows>;
    gradients: ReturnType<typeof createGradients>;
}
export declare function createTheme(options?: ThemeOptions): Theme;
