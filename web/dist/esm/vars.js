import { brands } from './shared/brands.js';
import { SEMANTIC } from './shared/colors.js';
import { shapes } from './shared/scale.js';
import { createFocusRing, createGradients, createShadows } from './effects.js';
import { fontFamily, fontWeight, layout, motion, size, space } from './tokens.js';
/** brandSoftHover -> brand-soft-hover */
export const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
function refs(source, prefix) {
    const out = {};
    for (const key of Object.keys(source))
        out[key] = `var(--${prefix}${kebab(key)})`;
    return out;
}
const colors = {
    bg: refs(SEMANTIC.bg, 'color-bg-'),
    text: refs(SEMANTIC.text, 'color-text-'),
    border: refs(SEMANTIC.border, 'color-border-'),
    effect: refs(SEMANTIC.effect, 'color-effect-'),
};
const palette = {
    brand: refs(brands.cyan.brand, 'brand-'),
    glow: 'var(--brand-glow)',
    neutral: refs(brands.cyan.neutral, 'brand-neutral-'),
    glassDark: 'var(--brand-neutral-glass-dark)',
};
const shadowValues = createShadows(colors, palette);
const gradientValues = createGradients(colors, palette);
/**
 * Every token as a CSS variable reference, in the same shape as the theme object:
 * vars.colors.bg.page is 'var(--color-bg-page)'. For style={...} and CSS-in-JS.
 * The values follow the active brand, theme and shape on their own, with no re-render.
 */
export const vars = {
    colors,
    palette,
    radius: refs(shapes.rounded, 'radius-'),
    space: refs(space, 'space-'),
    size: {
        control: refs(size.control, 'size-control-'),
        touchMin: 'var(--size-touch-min)',
        icon: refs(size.icon, 'size-icon-'),
        stroke: refs(size.stroke, 'stroke-'),
    },
    layout: refs(layout, 'layout-'),
    motion: {
        duration: refs(motion.duration, 'duration-'),
        easing: refs(motion.easing, 'easing-'),
    },
    font: {
        family: refs(fontFamily, 'font-family-'),
        weight: refs(fontWeight, 'font-weight-'),
    },
    shadows: refs(shadowValues, 'shadow-'),
    focusRing: 'var(--focus-ring)',
    gradients: refs(gradientValues, 'gradient-'),
    blur: { overlay: 'var(--blur-overlay)' },
};
/** What the stylesheet declares for the variables that are built from other variables. */
export const derived = {
    shadows: shadowValues,
    focusRing: createFocusRing(colors),
    gradients: gradientValues,
};
