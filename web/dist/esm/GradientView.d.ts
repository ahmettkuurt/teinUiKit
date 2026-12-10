import React from 'react';
import type { GradientName } from './effects.js';
export interface GradientViewProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Figma paint style "gradient/<name>". Default: brand. */
    name?: GradientName;
    /** Any CSS gradient instead of a named one. */
    gradient?: string;
}
/**
 * A <div> painted with a kit gradient. Same as background-image: var(--gradient-brand) in CSS.
 * It has no state, so it also renders in server components.
 */
export declare const GradientView: React.ForwardRefExoticComponent<GradientViewProps & React.RefAttributes<HTMLDivElement>>;
