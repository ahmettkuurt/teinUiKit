import React from 'react';
import type { BrandName } from './shared/brands.js';
import type { ColorMode } from './shared/colors.js';
import type { ShapeName } from './shared/scale.js';
import { type Theme } from './createTheme.js';
export interface ThemeProviderProps {
    /** Default: the brand of the provider above, or cyan. */
    brand?: BrandName;
    /** 'system' follows the visitor's OS setting. Default: the mode of the provider above, or system. */
    mode?: ColorMode | 'system';
    /** Default: the shape of the provider above, or rounded. */
    shape?: ShapeName;
    /**
     * false: the theme is set on <html>, so the whole page follows. This is the default.
     * true: the children are wrapped in a <div> that carries the theme, for one themed part of a page.
     */
    scoped?: boolean;
    /** For the wrapping <div> when scoped. */
    className?: string;
    /** For the wrapping <div> when scoped. */
    style?: React.CSSProperties;
    children?: React.ReactNode;
}
/**
 * Chooses brand, theme and shape. The colors themselves come from the stylesheet;
 * the provider only sets data-brand, data-theme and data-shape and feeds useTheme().
 * It is optional: the same attributes can be written on <html> by hand.
 */
export declare function ThemeProvider({ brand, mode, shape, scoped, className, style, children }: ThemeProviderProps): React.JSX.Element;
/** The active theme as plain values. Needs a <ThemeProvider> above. */
export declare function useTheme(): Theme;
/** Same as useTheme, but returns null outside a provider. */
export declare function useOptionalTheme(): Theme | null;
