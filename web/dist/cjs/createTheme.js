"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTheme = createTheme;
const brands_js_1 = require("./shared/brands.js");
const colors_js_1 = require("./shared/colors.js");
const scale_js_1 = require("./shared/scale.js");
const effects_js_1 = require("./effects.js");
const tokens_js_1 = require("./tokens.js");
const typography_js_1 = require("./typography.js");
/**
 * The tokens as plain values for one brand, mode and shape: hex colors, numbers, CSS strings.
 * For places where a CSS variable cannot be used, such as a canvas or a chart library.
 * In styles prefer the CSS variables (or `vars`), which switch theme without any JavaScript.
 */
function createTheme(options = {}) {
    var _a, _b, _c;
    const brand = (_a = options.brand) !== null && _a !== void 0 ? _a : 'cyan';
    const mode = (_b = options.mode) !== null && _b !== void 0 ? _b : 'dark';
    const shape = (_c = options.shape) !== null && _c !== void 0 ? _c : 'rounded';
    const palette = brands_js_1.brands[brand];
    const colors = (0, colors_js_1.createColors)(palette, mode);
    return {
        brand,
        mode,
        shape,
        isDark: mode === 'dark',
        colors,
        palette,
        radius: scale_js_1.shapes[shape],
        space: tokens_js_1.space,
        size: tokens_js_1.size,
        layout: tokens_js_1.layout,
        breakpoints: tokens_js_1.breakpoints,
        motion: tokens_js_1.motion,
        font: { family: tokens_js_1.fontFamily, weight: tokens_js_1.fontWeight },
        typography: (0, typography_js_1.createTypography)(),
        shadows: (0, effects_js_1.createShadows)(colors, palette),
        focusRing: (0, effects_js_1.createFocusRing)(colors),
        gradients: (0, effects_js_1.createGradients)(colors, palette),
        blur: effects_js_1.blur,
    };
}
