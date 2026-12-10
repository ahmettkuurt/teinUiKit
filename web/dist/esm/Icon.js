import { jsx as _jsx } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { iconPaths } from './shared/paths.js';
import { size as sizeTokens } from './tokens.js';
/**
 * An icon of the kit as an inline SVG. It has no state, so it also renders in server components.
 * With aria-label the icon is announced as an image; without one it is hidden from screen readers.
 */
export const Icon = forwardRef(function Icon({ name, size = 'lg', color = 'currentColor', strokeWidth = 1.75, style, ...rest }, ref) {
    const px = typeof size === 'number' ? size : sizeTokens.icon[size];
    const labelled = rest['aria-label'] != null || rest['aria-labelledby'] != null;
    return (_jsx("svg", { ref: ref, xmlns: "http://www.w3.org/2000/svg", width: px, height: px, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", role: labelled ? 'img' : undefined, "aria-hidden": labelled ? undefined : true, focusable: "false", style: { flexShrink: 0, ...style }, ...rest, children: _jsx("path", { d: iconPaths[name] }) }));
});
