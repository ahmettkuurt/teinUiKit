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

const def = (figma: string, family: Family, weight: Weight, size: number, lineHeight: number, tracking = 0, uppercase = false): TextStyleDef => ({
  figma,
  family,
  weight,
  size,
  lineHeight,
  tracking,
  uppercase,
});

/**
 * Figma: text styles "Web/*". The key in camelCase is also the class name:
 * displayL is .text-display-l, h2 is .text-h2, bodyMSemibold is .text-body-m-semibold.
 */
export const textStyles = {
  displayL: def('Web/Display/L', 'display', 'bold', 72, 80, -2.5),
  displayM: def('Web/Display/M', 'display', 'bold', 60, 68, -2.5),
  displayS: def('Web/Display/S', 'display', 'bold', 48, 56, -2),
  h1: def('Web/Heading/H1', 'display', 'bold', 40, 48, -2),
  h2: def('Web/Heading/H2', 'display', 'bold', 32, 40, -1.5),
  h3: def('Web/Heading/H3', 'display', 'semibold', 28, 36, -1.5),
  h4: def('Web/Heading/H4', 'display', 'semibold', 24, 32, -1),
  h5: def('Web/Heading/H5', 'display', 'semibold', 20, 28, -0.5),
  h6: def('Web/Heading/H6', 'display', 'semibold', 18, 26, -0.5),
  bodyL: def('Web/Body/L/Regular', 'body', 'regular', 18, 28),
  bodyLMedium: def('Web/Body/L/Medium', 'body', 'medium', 18, 28),
  bodyLSemibold: def('Web/Body/L/Semibold', 'body', 'semibold', 18, 28),
  bodyM: def('Web/Body/M/Regular', 'body', 'regular', 16, 24),
  bodyMMedium: def('Web/Body/M/Medium', 'body', 'medium', 16, 24),
  bodyMSemibold: def('Web/Body/M/Semibold', 'body', 'semibold', 16, 24),
  bodyS: def('Web/Body/S/Regular', 'body', 'regular', 14, 20),
  bodySMedium: def('Web/Body/S/Medium', 'body', 'medium', 14, 20),
  bodySSemibold: def('Web/Body/S/Semibold', 'body', 'semibold', 14, 20),
  bodyXs: def('Web/Body/XS/Regular', 'body', 'regular', 12, 16),
  bodyXsMedium: def('Web/Body/XS/Medium', 'body', 'medium', 12, 16),
  bodyXsSemibold: def('Web/Body/XS/Semibold', 'body', 'semibold', 12, 16),
  overline: def('Web/Overline', 'body', 'semibold', 12, 16, 8, true),
  codeM: def('Web/Code/M', 'mono', 'regular', 14, 20),
  codeS: def('Web/Code/S', 'mono', 'regular', 12, 16),
} as const;

export type TextStyleName = keyof typeof textStyles;
export type Typography = Record<TextStyleName, CSSProperties>;

/** The text styles as style objects, for style={...}. In CSS use the .text-* classes instead. */
export function createTypography(): Typography {
  const out = {} as Typography;
  for (const key of Object.keys(textStyles) as TextStyleName[]) {
    const s = textStyles[key];
    const style: CSSProperties = {
      fontFamily: fontFamily[s.family],
      fontWeight: fontWeight[s.weight],
      fontSize: `${s.size / 16}rem`,
      lineHeight: `${s.lineHeight / 16}rem`,
    };
    if (s.tracking !== 0) style.letterSpacing = `${s.tracking / 100}em`;
    if (s.uppercase) style.textTransform = 'uppercase';
    out[key] = style;
  }
  return out;
}
