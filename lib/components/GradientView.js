"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradientView = GradientView;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_native_1 = require("react-native");
const react_native_svg_1 = __importStar(require("react-native-svg"));
const ThemeProvider_1 = require("../theme/ThemeProvider");
// "#rrggbbaa" is split into a colour and an opacity, which every SVG renderer understands.
function splitColor(value) {
    if (/^#[0-9a-f]{8}$/i.test(value)) {
        return { color: value.slice(0, 7), opacity: parseInt(value.slice(7, 9), 16) / 255 };
    }
    return { color: value, opacity: 1 };
}
/** A box painted with a kit gradient. Drawn with react-native-svg, no extra library needed. */
function GradientView({ name = 'brand', gradient, style, children, testID }) {
    const theme = (0, ThemeProvider_1.useTheme)();
    const id = `g${(0, react_1.useId)().replace(/[^a-zA-Z0-9]/g, '')}`;
    const value = gradient !== null && gradient !== void 0 ? gradient : theme.gradients[name];
    return ((0, jsx_runtime_1.jsxs)(react_native_1.View, { style: [styles.box, style], testID: testID, children: [(0, jsx_runtime_1.jsxs)(react_native_svg_1.default, { style: styles.fill, width: "100%", height: "100%", preserveAspectRatio: "none", pointerEvents: "none", children: [(0, jsx_runtime_1.jsx)(react_native_svg_1.Defs, { children: (0, jsx_runtime_1.jsx)(react_native_svg_1.LinearGradient, { id: id, x1: value.start.x, y1: value.start.y, x2: value.end.x, y2: value.end.y, children: value.colors.map((c, i) => {
                                var _a;
                                const { color, opacity } = splitColor(c);
                                return (0, jsx_runtime_1.jsx)(react_native_svg_1.Stop, { offset: (_a = value.locations[i]) !== null && _a !== void 0 ? _a : i / (value.colors.length - 1), stopColor: color, stopOpacity: opacity }, i);
                            }) }) }), (0, jsx_runtime_1.jsx)(react_native_svg_1.Rect, { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${id})` })] }), children] }));
}
const styles = react_native_1.StyleSheet.create({
    box: { overflow: 'hidden' },
    // zIndex -1 keeps the gradient under every child. On the web an absolutely positioned layer
    // is otherwise painted above children that are not positioned, such as an <Icon>.
    fill: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: -1 },
});
