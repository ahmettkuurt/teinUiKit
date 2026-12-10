import React from 'react';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useOptionalTheme } from '../theme/ThemeProvider';
import { size as sizeTokens } from '../tokens/scale';
import { iconPaths, type IconName } from './paths';

export type IconSize = keyof typeof sizeTokens.icon;

export interface IconProps {
  /** Figma component "Icon/<name>". */
  name: IconName;
  /** A size token (xs 12, sm 16, md 20, lg 24, xl 32) or a number. Default: lg. */
  size?: IconSize | number;
  /** Default: colors.text.primary of the active theme. */
  color?: ColorValue;
  /** Drawn on the 24 px grid. Default: 1.75, as in Figma. */
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
  /** With a label the icon is announced by screen readers; without one it is skipped. */
  accessibilityLabel?: string;
  testID?: string;
}

export function Icon({ name, size = 'lg', color, strokeWidth = 1.75, style, accessibilityLabel, testID }: IconProps) {
  const theme = useOptionalTheme();
  const px = typeof size === 'number' ? size : sizeTokens.icon[size];
  const stroke = color ?? theme?.colors.text.primary ?? '#f3f9fb';
  return (
    <Svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      style={style}
      testID={testID}
      accessible={!!accessibilityLabel}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
    >
      <Path d={iconPaths[name]} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
