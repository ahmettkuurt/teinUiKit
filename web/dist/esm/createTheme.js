import { brands } from './shared/brands.js';
import { createColors } from './shared/colors.js';
import { shapes } from './shared/scale.js';
import { blur, createFocusRing, createGradients, createShadows } from './effects.js';
import { breakpoints, fontFamily, fontWeight, layout, motion, size, space } from './tokens.js';
import { createTypography } from './typography.js';
/**
 * The tokens as plain values for one brand, mode and shape: hex colors, numbers, CSS strings.
 * For places where a CSS variable cannot be used, such as a canvas or a chart library.
 * In styles prefer the CSS variables (or `vars`), which switch theme without any JavaScript.
 */
export function createTheme(options = {}) {
    var _a, _b, _c;
    const brand = (_a = options.brand) !== null && _a !== void 0 ? _a : 'cyan';
    const mode = (_b = options.mode) !== null && _b !== void 0 ? _b : 'dark';
    const shape = (_c = options.shape) !== null && _c !== void 0 ? _c : 'rounded';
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
