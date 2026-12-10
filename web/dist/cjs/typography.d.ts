import type { CSSProperties } from 'react';
import { fontFamily, fontWeight } from './tokens.js';
type Family = keyof typeof fontFamily;
type Weight = keyof typeof fontWeight;
export interface TextStyleDef {
    /** Name of the text style in Figma. */
    figma: string;
    family: Family;
    weight: Weight;
    /** px */
    size: number;
    /** px */
    lineHeight: number;
    /** Letter spacing as a percentage of the font size, as in Figma. */
    tracking: number;
    uppercase: boolean;
}
/**
 * Figma: text styles "Web/*". The key in camelCase is also the class name:
 * displayL is .text-display-l, h2 is .text-h2, bodyMSemibold is .text-body-m-semibold.
 */
export declare const textStyles: {
    readonly displayL: TextStyleDef;
    readonly displayM: TextStyleDef;
    readonly displayS: TextStyleDef;
    readonly h1: TextStyleDef;
    readonly h2: TextStyleDef;
    readonly h3: TextStyleDef;
    readonly h4: TextStyleDef;
    readonly h5: TextStyleDef;
    readonly h6: TextStyleDef;
    readonly bodyL: TextStyleDef;
    readonly bodyLMedium: TextStyleDef;
    readonly bodyLSemibold: TextStyleDef;
    readonly bodyM: TextStyleDef;
    readonly bodyMMedium: TextStyleDef;
    readonly bodyMSemibold: TextStyleDef;
    readonly bodyS: TextStyleDef;
    readonly bodySMedium: TextStyleDef;
    readonly bodySSemibold: TextStyleDef;
    readonly bodyXs: TextStyleDef;
    readonly bodyXsMedium: TextStyleDef;
    readonly bodyXsSemibold: TextStyleDef;
    readonly overline: TextStyleDef;
    readonly codeM: TextStyleDef;
    readonly codeS: TextStyleDef;
};
export type TextStyleName = keyof typeof textStyles;
export type Typography = Record<TextStyleName, CSSProperties>;
/** The text styles as style objects, for style={...}. In CSS use the .text-* classes instead. */
export declare function createTypography(): Typography;
export {};
