import { type BrandPalette } from './shared/brands.js';
import { type Colors } from './shared/colors.js';
import { type Radius } from './shared/scale.js';
import { type Gradients, type Shadows } from './effects.js';
/** brandSoftHover -> brand-soft-hover */
export declare const kebab: (name: string) => string;
/**
 * Every token as a CSS variable reference, in the same shape as the theme object:
 * vars.colors.bg.page is 'var(--color-bg-page)'. For style={...} and CSS-in-JS.
 * The values follow the active brand, theme and shape on their own, with no re-render.
 */
export declare const vars: {
    readonly colors: Colors;
    readonly palette: BrandPalette;
    readonly radius: { [K in keyof Radius]: string; };
    readonly space: {
        readonly 0: string;
        readonly 2: string;
        readonly 4: string;
        readonly 6: string;
        readonly 8: string;
        readonly 10: string;
        readonly 12: string;
        readonly 14: string;
        readonly 16: string;
        readonly 20: string;
        readonly 24: string;
        readonly 28: string;
        readonly 32: string;
        readonly 40: string;
        readonly 48: string;
        readonly 56: string;
        readonly 64: string;
        readonly 80: string;
        readonly 96: string;
        readonly 120: string;
    };
    readonly size: {
        readonly control: {
            readonly sm: string;
            readonly md: string;
            readonly lg: string;
        };
        readonly touchMin: 'var(--size-touch-min)';
        readonly icon: {
            readonly xs: string;
            readonly sm: string;
            readonly md: string;
            readonly lg: string;
            readonly xl: string;
        };
        readonly stroke: {
            readonly default: string;
            readonly strong: string;
            readonly focus: string;
        };
    };
    readonly layout: {
        readonly container: string;
        readonly gutter: string;
        readonly marginDesktop: string;
        readonly marginTablet: string;
        readonly marginMobile: string;
    };
    readonly motion: {
        readonly duration: {
            readonly instant: string;
            readonly fast: string;
            readonly base: string;
            readonly slow: string;
            readonly slower: string;
            readonly spring: string;
        };
        readonly easing: {
            readonly standard: string;
            readonly decelerate: string;
            readonly accelerate: string;
            readonly spring: string;
        };
    };
    readonly font: {
        readonly family: {
            readonly display: string;
            readonly body: string;
            readonly mono: string;
        };
        readonly weight: {
            readonly regular: string;
            readonly medium: string;
            readonly semibold: string;
            readonly bold: string;
        };
    };
    readonly shadows: Shadows;
    readonly focusRing: 'var(--focus-ring)';
    readonly gradients: Gradients;
    readonly blur: {
        readonly overlay: 'var(--blur-overlay)';
    };
};
/** What the stylesheet declares for the variables that are built from other variables. */
export declare const derived: {
    shadows: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        brand: string;
    };
    focusRing: string;
    gradients: {
        brand: string;
        brandSoft: string;
        skeleton: string;
        scrimBottom: string;
    };
};
