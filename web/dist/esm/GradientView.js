import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { vars } from './vars.js';
/**
 * A <div> painted with a kit gradient. Same as background-image: var(--gradient-brand) in CSS.
 * It has no state, so it also renders in server components.
 */
export const GradientView = forwardRef(function GradientView({ name = 'brand', gradient, style, ...rest }, ref) {
    return _jsx("div", { ref: ref, style: { backgroundImage: gradient !== null && gradient !== void 0 ? gradient : vars.gradients[name], ...style }, ...rest });
});
