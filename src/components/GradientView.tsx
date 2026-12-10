import React, { useId } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '../theme/ThemeProvider';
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

// "#rrggbbaa" is split into a colour and an opacity, which every SVG renderer understands.
function splitColor(value: string): { color: string; opacity: number } {
  if (/^#[0-9a-f]{8}$/i.test(value)) {
    return { color: value.slice(0, 7), opacity: parseInt(value.slice(7, 9), 16) / 255 };
  }
  return { color: value, opacity: 1 };
}

/** A box painted with a kit gradient. Drawn with react-native-svg, no extra library needed. */
export function GradientView({ name = 'brand', gradient, style, children, testID }: GradientViewProps) {
  const theme = useTheme();
  const id = `g${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const value = gradient ?? theme.gradients[name];
  return (
    <View style={[styles.box, style]} testID={testID}>
      <Svg style={styles.fill} width="100%" height="100%" preserveAspectRatio="none" pointerEvents="none">
        <Defs>
          <LinearGradient id={id} x1={value.start.x} y1={value.start.y} x2={value.end.x} y2={value.end.y}>
            {value.colors.map((c, i) => {
              const { color, opacity } = splitColor(c);
              return <Stop key={i} offset={value.locations[i] ?? i / (value.colors.length - 1)} stopColor={color} stopOpacity={opacity} />;
            })}
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { overflow: 'hidden' },
  // zIndex -1 keeps the gradient under every child. On the web an absolutely positioned layer
  // is otherwise painted above children that are not positioned, such as an <Icon>.
  fill: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: -1 },
});
