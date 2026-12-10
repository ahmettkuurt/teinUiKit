import React, { forwardRef } from 'react';
import type { GradientName } from './effects.js';
import { vars } from './vars.js';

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
export const GradientView = forwardRef<HTMLDivElement, GradientViewProps>(function GradientView(
  { name = 'brand', gradient, style, ...rest },
  ref,
) {
  return <div ref={ref} style={{ backgroundImage: gradient ?? vars.gradients[name], ...style }} {...rest} />;
});
