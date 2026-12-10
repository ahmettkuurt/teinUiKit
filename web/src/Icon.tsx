import React, { forwardRef } from 'react';
import { iconPaths, type IconName } from './shared/paths.js';
import { size as sizeTokens } from './tokens.js';

export type IconSize = keyof typeof sizeTokens.icon;

export interface IconProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'name' | 'children'> {
  /** Figma component "Icon/<name>". */
  name: IconName;
  /** A size token (xs 12, sm 16, md 20, lg 24, xl 32) or a number of px. Default: lg. */
  size?: IconSize | number;
  /** Any CSS color. Default: currentColor, the text color around the icon. */
  color?: string;
  /** Drawn on the 24 px grid. Default: 1.75, as in Figma. */
  strokeWidth?: number;
}

/**
 * An icon of the kit as an inline SVG. It has no state, so it also renders in server components.
 * With aria-label the icon is announced as an image; without one it is hidden from screen readers.
 */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = 'lg', color = 'currentColor', strokeWidth = 1.75, style, ...rest },
  ref,
) {
  const px = typeof size === 'number' ? size : sizeTokens.icon[size];
  const labelled = rest['aria-label'] != null || rest['aria-labelledby'] != null;
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
      style={{ flexShrink: 0, ...style }}
      {...rest}
    >
      <path d={iconPaths[name]} />
    </svg>
  );
});
