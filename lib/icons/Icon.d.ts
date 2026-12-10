import React from 'react';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';
import { size as sizeTokens } from '../tokens/scale';
import { type IconName } from './paths';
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
export declare function Icon({ name, size, color, strokeWidth, style, accessibilityLabel, testID }: IconProps): React.JSX.Element;
