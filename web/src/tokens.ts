import { motion as sharedMotion, size as sharedSize, space } from './shared/scale.js';
import { springCurve } from './spring.js';

export { space };

/** Figma: "size" collection, size/* and stroke/*. Values in px. */
export const size = {
  control: sharedSize.control,
  touchMin: sharedSize.touchMin,
  icon: sharedSize.icon,
  stroke: sharedSize.stroke,
} as const;

/** Figma: "size" collection, layout/*. Values in px. */
export const layout = { container: 1280, gutter: 24, marginDesktop: 80, marginTablet: 32, marginMobile: 16 } as const;

/** Figma: "size" collection, breakpoint/*. Minimum widths in px. */
export const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 } as const;

const bezier = (points: readonly number[]) => `cubic-bezier(${points.join(', ')})`;
const spring = springCurve(sharedMotion.spring);

/**
 * Figma: "motion" collection. Durations in ms, easings as CSS timing functions.
 * easing.spring is the kit spring drawn as a CSS linear() curve; it is meant to run for duration.spring.
 */
export const motion = {
  duration: { ...sharedMotion.duration, spring: spring.duration },
  easing: {
    standard: bezier(sharedMotion.easing.standard),
    decelerate: bezier(sharedMotion.easing.decelerate),
    accelerate: bezier(sharedMotion.easing.accelerate),
    spring: spring.easing,
  },
  spring: sharedMotion.spring,
} as const;

const sans = '"Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

/** Figma: "typography" collection, font/family/*. The kit fonts first, system fonts as fallback. */
export const fontFamily = {
  display: sans,
  body: sans,
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
} as const;

/** Figma: "typography" collection, font/weight/*. */
export const fontWeight = { regular: 400, medium: 500, semibold: 600, bold: 700 } as const;
