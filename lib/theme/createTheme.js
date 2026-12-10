"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTheme = createTheme;
const brands_1 = require("../tokens/brands");
const colors_1 = require("../tokens/colors");
const effects_1 = require("../tokens/effects");
const scale_1 = require("../tokens/scale");
const typography_1 = require("../tokens/typography");
function createTheme(options = {}) {
    var _a, _b, _c;
    const brand = (_a = options.brand) !== null && _a !== void 0 ? _a : 'cyan';
    const mode = (_b = options.mode) !== null && _b !== void 0 ? _b : 'dark';
    const shape = (_c = options.shape) !== null && _c !== void 0 ? _c : 'rounded';
    const palette = brands_1.brands[brand];
    const colors = (0, colors_1.createColors)(palette, mode);
    return {
        brand,
        mode,
        shape,
        isDark: mode === 'dark',
        colors,
        palette,
        radius: scale_1.shapes[shape],
        space: scale_1.space,
        size: scale_1.size,
        motion: scale_1.motion,
        typography: (0, typography_1.createTypography)({ ...typography_1.defaultFonts, ...options.fonts }),
        shadows: (0, effects_1.createShadows)(colors, palette),
        gradients: (0, effects_1.createGradients)(colors, palette),
    };
}
