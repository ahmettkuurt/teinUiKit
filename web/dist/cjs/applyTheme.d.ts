import type { BrandName } from './shared/brands.js';
import type { ColorMode } from './shared/colors.js';
import type { ShapeName } from './shared/scale.js';
export interface ThemeAttributes {
    brand?: BrandName;
    /** 'system' follows the visitor's OS setting. */
    mode?: ColorMode | 'system';
    shape?: ShapeName;
}
/**
 * Sets data-brand, data-theme and data-shape on an element; the stylesheet does the rest.
 * Default element: <html>, so the whole page follows. Returns a function that puts the old values back.
 * Needs no React, so it also works in Vue, Svelte or plain JavaScript.
 */
export declare function applyTheme(theme: ThemeAttributes, element?: Element): () => void;
