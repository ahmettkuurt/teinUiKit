import type { ViewStyle } from 'react-native';
import type { BrandPalette } from './brands';
import type { Colors } from './colors';
export declare function createShadows(colors: Colors, palette: BrandPalette): {
    xs: ViewStyle;
    sm: ViewStyle;
    md: ViewStyle;
    lg: ViewStyle;
    xl: ViewStyle;
    brand: ViewStyle;
};
export interface Gradient {
    colors: [string, string, ...string[]];
    locations: [number, number, ...number[]];
    start: {
        x: number;
        y: number;
    };
    end: {
        x: number;
        y: number;
    };
}
export declare function createGradients(colors: Colors, palette: BrandPalette): Record<'brand' | 'brandSoft' | 'skeleton' | 'scrimBottom', Gradient>;
