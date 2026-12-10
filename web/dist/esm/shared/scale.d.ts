export type ShapeName = 'rounded' | 'soft' | 'pill' | 'sharp';
export interface Radius {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    '2xl': number;
    full: number;
    control: number;
    card: number;
    modal: number;
}
export declare const shapes: Record<ShapeName, Radius>;
export declare const space: {
    readonly 0: 0;
    readonly 2: 2;
    readonly 4: 4;
    readonly 6: 6;
    readonly 8: 8;
    readonly 10: 10;
    readonly 12: 12;
    readonly 14: 14;
    readonly 16: 16;
    readonly 20: 20;
    readonly 24: 24;
    readonly 28: 28;
    readonly 32: 32;
    readonly 40: 40;
    readonly 48: 48;
    readonly 56: 56;
    readonly 64: 64;
    readonly 80: 80;
    readonly 96: 96;
    readonly 120: 120;
};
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
    readonly screenMargin: 16;
    readonly gutter: 24;
};
export declare const motion: {
    readonly duration: {
        readonly instant: 80;
        readonly fast: 150;
        readonly base: 240;
        readonly slow: 400;
        readonly slower: 600;
    };
    readonly easing: {
        readonly standard: readonly [0.2, 0, 0, 1];
        readonly decelerate: readonly [0, 0, 0, 1];
        readonly accelerate: readonly [0.3, 0, 1, 1];
    };
    readonly spring: {
        readonly mass: 1;
        readonly stiffness: 300;
        readonly damping: 22;
    };
};
