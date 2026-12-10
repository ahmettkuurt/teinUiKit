"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.derived = exports.vars = exports.kebab = void 0;
const brands_js_1 = require("./shared/brands.js");
const colors_js_1 = require("./shared/colors.js");
const scale_js_1 = require("./shared/scale.js");
const effects_js_1 = require("./effects.js");
const tokens_js_1 = require("./tokens.js");
/** brandSoftHover -> brand-soft-hover */
const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
exports.kebab = kebab;
function refs(source, prefix) {
    const out = {};
    for (const key of Object.keys(source))
        out[key] = `var(--${prefix}${(0, exports.kebab)(key)})`;
    return out;
}
const colors = {
    bg: refs(colors_js_1.SEMANTIC.bg, 'color-bg-'),
    text: refs(colors_js_1.SEMANTIC.text, 'color-text-'),
    border: refs(colors_js_1.SEMANTIC.border, 'color-border-'),
    effect: refs(colors_js_1.SEMANTIC.effect, 'color-effect-'),
};
const palette = {
    brand: refs(brands_js_1.brands.cyan.brand, 'brand-'),
    glow: 'var(--brand-glow)',
    neutral: refs(brands_js_1.brands.cyan.neutral, 'brand-neutral-'),
    glassDark: 'var(--brand-neutral-glass-dark)',
};
const shadowValues = (0, effects_js_1.createShadows)(colors, palette);
const gradientValues = (0, effects_js_1.createGradients)(colors, palette);
/**
 * Every token as a CSS variable reference, in the same shape as the theme object:
 * vars.colors.bg.page is 'var(--color-bg-page)'. For style={...} and CSS-in-JS.
 * The values follow the active brand, theme and shape on their own, with no re-render.
 */
exports.vars = {
    colors,
    palette,
    radius: refs(scale_js_1.shapes.rounded, 'radius-'),
    space: refs(tokens_js_1.space, 'space-'),
    size: {
        control: refs(tokens_js_1.size.control, 'size-control-'),
        touchMin: 'var(--size-touch-min)',
        icon: refs(tokens_js_1.size.icon, 'size-icon-'),
        stroke: refs(tokens_js_1.size.stroke, 'stroke-'),
    },
    layout: refs(tokens_js_1.layout, 'layout-'),
    motion: {
        duration: refs(tokens_js_1.motion.duration, 'duration-'),
        easing: refs(tokens_js_1.motion.easing, 'easing-'),
    },
    font: {
        family: refs(tokens_js_1.fontFamily, 'font-family-'),
        weight: refs(tokens_js_1.fontWeight, 'font-weight-'),
    },
    shadows: refs(shadowValues, 'shadow-'),
    focusRing: 'var(--focus-ring)',
    gradients: refs(gradientValues, 'gradient-'),
    blur: { overlay: 'var(--blur-overlay)' },
};
/** What the stylesheet declares for the variables that are built from other variables. */
exports.derived = {
    shadows: shadowValues,
    focusRing: (0, effects_js_1.createFocusRing)(colors),
    gradients: gradientValues,
};
