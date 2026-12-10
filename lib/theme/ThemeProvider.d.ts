import React from 'react';
import type { BrandName } from '../tokens/brands';
import type { ColorMode } from '../tokens/colors';
import type { ShapeName } from '../tokens/scale';
import type { FontFamilies } from '../tokens/typography';
import { type Theme } from './createTheme';
export interface ThemeProviderProps {
    /** Default: cyan. */
    brand?: BrandName;
    /** 'system' follows the phone setting. Default: system. */
    mode?: ColorMode | 'system';
    /** Default: rounded. */
    shape?: ShapeName;
    /** Font family names as they are registered in the app. Only needed for fonts other than the kit's own. */
    fonts?: Partial<FontFamilies>;
    /**
     * Load the fonts shipped with the package. Default: true.
     * Works in Expo projects; elsewhere it does nothing and the fonts must be linked natively.
     */
    loadFonts?: boolean;
    /** Shown while the fonts are loading. Default: nothing. */
    fallback?: React.ReactNode;
    children: React.ReactNode;
}
export declare function ThemeProvider({ brand, mode, shape, fonts, loadFonts, fallback, children, }: ThemeProviderProps): React.JSX.Element;
export declare function useTheme(): Theme;
/** Same as useTheme, but returns null outside a provider. */
export declare function useOptionalTheme(): Theme | null;
