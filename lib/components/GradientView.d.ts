import React from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import type { Gradient as GradientValue } from '../tokens/effects';
export type GradientName = 'brand' | 'brandSoft' | 'skeleton' | 'scrimBottom';
export interface GradientViewProps {
    /** Figma paint style "gradient/<name>". Default: brand. */
    name?: GradientName;
    /** A custom gradient instead of a named one. */
    gradient?: GradientValue;
    /** Size, radius, padding and layout of the box. The gradient fills it. */
    style?: StyleProp<ViewStyle>;
    children?: React.ReactNode;
    testID?: string;
}
/** A box painted with a kit gradient. Drawn with react-native-svg, no extra library needed. */
export declare function GradientView({ name, gradient, style, children, testID }: GradientViewProps): React.JSX.Element;
