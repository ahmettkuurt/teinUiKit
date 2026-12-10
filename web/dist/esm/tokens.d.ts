import { space } from './shared/scale.js';
export { space };
/** Figma: "size" collection, size/* and stroke/*. Values in px. */
export declare const size: {
    readonly control: {
        readonly sm: 32;
        readonly md: 40;
        readonly lg: 48;
    };
    readonly touchMin: 44;
    readonly icon: {
        readonly xs: 12;
        readonly sm: 16;
        readonly md: 20;
        readonly lg: 24;
        readonly xl: 32;
    };
    readonly stroke: {
        readonly default: 1;
        readonly strong: 2;
        readonly focus: 2;
    };
};
/** Figma: "size" collection, layout/*. Values in px. */
export declare const layout: {
    readonly container: 1280;
    readonly gutter: 24;
    readonly marginDesktop: 80;
    readonly marginTablet: 32;
    readonly marginMobile: 16;
};
/** Figma: "size" collection, breakpoint/*. Minimum widths in px. */
export declare const breakpoints: {
    readonly sm: 640;
    readonly md: 768;
    readonly lg: 1024;
    readonly xl: 1280;
    readonly '2xl': 1536;
};
/**
 * Figma: "motion" collection. Durations in ms, easings as CSS timing functions.
 * easing.spring is the kit spring drawn as a CSS linear() curve; it is meant to run for duration.spring.
 */
export declare const motion: {
    readonly duration: {
        readonly instant: 80;
        readonly fast: 150;
        readonly base: 240;
        readonly slow: 400;
        readonly slower: 600;
        readonly spring: number;
    };
    readonly easing: {
        readonly standard: string;
        readonly decelerate: string;
        readonly accelerate: string;
        readonly spring: string;
    };
    readonly spring: {
        readonly mass: 1;
        readonly stiffness: 300;
        readonly damping: 22;
    };
};
/** Figma: "typography" collection, font/family/*. The kit fonts first, system fonts as fallback. */
export declare const fontFamily: {
    readonly display: "\"Plus Jakarta Sans\", ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif";
    readonly body: "\"Plus Jakarta Sans\", ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif";
    readonly mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';
};
/** Figma: "typography" collection, font/weight/*. */
export declare const fontWeight: {
    readonly regular: 400;
    readonly medium: 500;
    readonly semibold: 600;
    readonly bold: 700;
};
