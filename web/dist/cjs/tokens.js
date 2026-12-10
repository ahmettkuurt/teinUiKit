"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fontWeight = exports.fontFamily = exports.motion = exports.breakpoints = exports.layout = exports.size = exports.space = void 0;
const scale_js_1 = require("./shared/scale.js");
Object.defineProperty(exports, "space", { enumerable: true, get: function () { return scale_js_1.space; } });
const spring_js_1 = require("./spring.js");
/** Figma: "size" collection, size/* and stroke/*. Values in px. */
exports.size = {
    control: scale_js_1.size.control,
    touchMin: scale_js_1.size.touchMin,
    icon: scale_js_1.size.icon,
    stroke: scale_js_1.size.stroke,
};
/** Figma: "size" collection, layout/*. Values in px. */
exports.layout = { container: 1280, gutter: 24, marginDesktop: 80, marginTablet: 32, marginMobile: 16 };
/** Figma: "size" collection, breakpoint/*. Minimum widths in px. */
exports.breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 };
const bezier = (points) => `cubic-bezier(${points.join(', ')})`;
const spring = (0, spring_js_1.springCurve)(scale_js_1.motion.spring);
/**
 * Figma: "motion" collection. Durations in ms, easings as CSS timing functions.
 * easing.spring is the kit spring drawn as a CSS linear() curve; it is meant to run for duration.spring.
 */
exports.motion = {
    duration: { ...scale_js_1.motion.duration, spring: spring.duration },
    easing: {
        standard: bezier(scale_js_1.motion.easing.standard),
        decelerate: bezier(scale_js_1.motion.easing.decelerate),
        accelerate: bezier(scale_js_1.motion.easing.accelerate),
        spring: spring.easing,
    },
    spring: scale_js_1.motion.spring,
};
const sans = '"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
/** Figma: "typography" collection, font/family/*. The kit fonts first, system fonts as fallback. */
exports.fontFamily = {
    display: sans,
    body: sans,
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
};
/** Figma: "typography" collection, font/weight/*. */
exports.fontWeight = { regular: 400, medium: 500, semibold: 600, bold: 700 };
