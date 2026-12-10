import type { TextStyle } from 'react-native';

// React Native picks a font file by its family name, so each weight is its own entry.
// The defaults are the PostScript names of the Plus Jakarta Sans and JetBrains Mono files.
export interface FontFamilies {
  regular: string;
  medium: string;
  semibold: string;
  bold: string;
  mono: string;
}

export const defaultFonts: FontFamilies = {
  regular: 'PlusJakartaSans-Regular',
  medium: 'PlusJakartaSans-Medium',
  semibold: 'PlusJakartaSans-SemiBold',
  bold: 'PlusJakartaSans-Bold',
  mono: 'JetBrainsMono-Regular',
};

type Weight = Exclude<keyof FontFamilies, 'mono'>;

// Figma: text styles "Mobile/*". Letter spacing is a percentage of the font size in Figma.
export function createTypography(fonts: FontFamilies = defaultFonts) {
  const style = (weight: Weight, fontSize: number, lineHeight: number, spacingPercent = 0): TextStyle => ({
    fontFamily: fonts[weight],
    fontSize,
    lineHeight,
    letterSpacing: Math.round(fontSize * spacingPercent * 10) / 1000,
  });
  return {
    largeTitle: style('bold', 34, 41, -1.5),
    title1: style('bold', 28, 34, -1.5),
    title2: style('bold', 22, 28, -1),
    title3: style('semibold', 20, 25, -0.5),
    headline: style('semibold', 17, 22, -0.5),
    body: style('regular', 17, 22, -0.5),
    bodyMedium: style('medium', 17, 22, -0.5),
    bodySemibold: style('semibold', 17, 22, -0.5),
    callout: style('regular', 16, 21),
    calloutSemibold: style('semibold', 16, 21),
    subhead: style('regular', 15, 20),
    subheadSemibold: style('semibold', 15, 20),
    footnote: style('regular', 13, 18),
    footnoteSemibold: style('semibold', 13, 18),
    caption: style('regular', 12, 16),
    captionSemibold: style('semibold', 12, 16),
    tab: style('medium', 10, 12),
    overline: { ...style('semibold', 11, 13, 6), textTransform: 'uppercase' } as TextStyle,
    code: { fontFamily: fonts.mono, fontSize: 14, lineHeight: 20 } as TextStyle,
  };
}

export type Typography = ReturnType<typeof createTypography>;
