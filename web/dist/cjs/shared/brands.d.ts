import { type ColorScale, type NeutralScale } from './primitives.js';
export interface BrandPalette {
    brand: ColorScale;
    glow: string;
    neutral: NeutralScale;
    glassDark: string;
}
export type BrandName = 'cyan' | 'indigo' | 'emerald' | 'rose' | 'gold';
export declare const brands: Record<BrandName, BrandPalette>;
