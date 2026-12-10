"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradientView = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const vars_js_1 = require("./vars.js");
/**
 * A <div> painted with a kit gradient. Same as background-image: var(--gradient-brand) in CSS.
 * It has no state, so it also renders in server components.
 */
exports.GradientView = (0, react_1.forwardRef)(function GradientView({ name = 'brand', gradient, style, ...rest }, ref) {
    return (0, jsx_runtime_1.jsx)("div", { ref: ref, style: { backgroundImage: gradient !== null && gradient !== void 0 ? gradient : vars_js_1.vars.gradients[name], ...style }, ...rest });
});
