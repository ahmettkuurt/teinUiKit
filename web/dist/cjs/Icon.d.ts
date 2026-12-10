import React from 'react';
import { type IconName } from './shared/paths.js';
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
export declare const Icon: React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>>;
