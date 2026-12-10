import type { BrandPalette } from './brands.js';
export type ColorMode = 'dark' | 'light';
export declare const SEMANTIC: {
    readonly bg: {
        readonly page: readonly ['n.950', 'n.50'];
        readonly surface: readonly ['n.900', 'n.0'];
        readonly elevated: readonly ['n.850', 'n.0'];
        readonly subtle: readonly ['n.800', 'n.100'];
        readonly muted: readonly ['n.700', 'n.200'];
        readonly inverse: readonly ['n.50', 'n.900'];
        readonly disabled: readonly ['n.800', 'n.100'];
        readonly glass: readonly ['glass', '#ffffffb8'];
        readonly overlay: readonly ['#000000a6', '#09090b80'];
        readonly brand: readonly ['b.400', 'b.600'];
        readonly brandHover: readonly ['b.300', 'b.700'];
        readonly brandPressed: readonly ['b.200', 'b.800'];
        readonly brandSoft: readonly ['b.900', 'b.50'];
        readonly brandSoftHover: readonly ['b.800', 'b.100'];
        readonly success: readonly ['green.600', 'green.700'];
        readonly successSoft: readonly ['green.900', 'green.50'];
        readonly warning: readonly ['amber.400', 'amber.500'];
        readonly warningSoft: readonly ['amber.900', 'amber.50'];
        readonly danger: readonly ['red.600', 'red.600'];
        readonly dangerHover: readonly ['red.500', 'red.700'];
        readonly dangerSoft: readonly ['red.900', 'red.50'];
        readonly info: readonly ['blue.600', 'blue.600'];
        readonly infoSoft: readonly ['blue.900', 'blue.50'];
    };
    readonly text: {
        readonly primary: readonly ['n.50', 'n.900'];
        readonly secondary: readonly ['n.300', 'n.600'];
        readonly muted: readonly ['n.400', 'n.500'];
        readonly disabled: readonly ['n.600', 'n.400'];
        readonly onBrand: readonly ['n.950', 'n.0'];
        readonly onInverse: readonly ['n.900', 'n.0'];
        readonly onColor: readonly ['n.0', 'n.0'];
        readonly onWarning: readonly ['n.950', 'n.950'];
        readonly brand: readonly ['b.300', 'b.700'];
        readonly success: readonly ['green.300', 'green.700'];
        readonly warning: readonly ['amber.300', 'amber.800'];
        readonly danger: readonly ['red.300', 'red.700'];
        readonly info: readonly ['blue.300', 'blue.700'];
    };
    readonly border: {
        readonly default: readonly ['n.800', 'n.200'];
        readonly strong: readonly ['n.700', 'n.300'];
        readonly inverse: readonly ['n.50', 'n.900'];
        readonly brand: readonly ['b.400', 'b.600'];
        readonly focus: readonly ['b.400', 'b.500'];
        readonly success: readonly ['green.700', 'green.300'];
        readonly warning: readonly ['amber.700', 'amber.300'];
        readonly danger: readonly ['red.400', 'red.500'];
        readonly info: readonly ['blue.700', 'blue.300'];
    };
    readonly effect: {
        readonly shadowSoft: readonly ['#00000066', '#09090b14'];
        readonly shadowStrong: readonly ['#00000099', '#09090b24'];
        readonly ringGap: readonly ['n.900', 'n.0'];
    };
};
type Semantic = typeof SEMANTIC;
export type Colors = {
    [G in keyof Semantic]: {
        [K in keyof Semantic[G]]: string;
    };
};
export declare function createColors(palette: BrandPalette, mode: ColorMode): Colors;
export {};
