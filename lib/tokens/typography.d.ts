import type { TextStyle } from 'react-native';
export interface FontFamilies {
    regular: string;
    medium: string;
    semibold: string;
    bold: string;
    mono: string;
}
export declare const defaultFonts: FontFamilies;
export declare function createTypography(fonts?: FontFamilies): {
    largeTitle: TextStyle;
    title1: TextStyle;
    title2: TextStyle;
    title3: TextStyle;
    headline: TextStyle;
    body: TextStyle;
    bodyMedium: TextStyle;
    bodySemibold: TextStyle;
    callout: TextStyle;
    calloutSemibold: TextStyle;
    subhead: TextStyle;
    subheadSemibold: TextStyle;
    footnote: TextStyle;
    footnoteSemibold: TextStyle;
    caption: TextStyle;
    captionSemibold: TextStyle;
    tab: TextStyle;
    overline: TextStyle;
    code: TextStyle;
};
export type Typography = ReturnType<typeof createTypography>;
