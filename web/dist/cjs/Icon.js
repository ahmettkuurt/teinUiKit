"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Icon = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const paths_js_1 = require("./shared/paths.js");
const tokens_js_1 = require("./tokens.js");
/**
 * An icon of the kit as an inline SVG. It has no state, so it also renders in server components.
 * With aria-label the icon is announced as an image; without one it is hidden from screen readers.
 */
exports.Icon = (0, react_1.forwardRef)(function Icon({ name, size = 'lg', color = 'currentColor', strokeWidth = 1.75, style, ...rest }, ref) {
    const px = typeof size === 'number' ? size : tokens_js_1.size.icon[size];
    const labelled = rest['aria-label'] != null || rest['aria-labelledby'] != null;
    return ((0, jsx_runtime_1.jsx)("svg", { ref: ref, xmlns: "http://www.w3.org/2000/svg", width: px, height: px, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", role: labelled ? 'img' : undefined, "aria-hidden": labelled ? undefined : true, focusable: "false", style: { flexShrink: 0, ...style }, ...rest, children: (0, jsx_runtime_1.jsx)("path", { d: paths_js_1.iconPaths[name] }) }));
});
