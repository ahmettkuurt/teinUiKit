"use strict";
'use client';
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeProvider = ThemeProvider;
exports.useTheme = useTheme;
exports.useOptionalTheme = useOptionalTheme;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const applyTheme_js_1 = require("./applyTheme.js");
const createTheme_js_1 = require("./createTheme.js");
const ThemeContext = (0, react_1.createContext)(null);
const QUERY = '(prefers-color-scheme: light)';
const subscribe = (onChange) => {
    const media = window.matchMedia(QUERY);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
};
const prefersLight = () => window.matchMedia(QUERY).matches;
// The server cannot know the visitor's setting. The stylesheet picks the right colors anyway;
// only the plain values of useTheme() start as dark and correct themselves in the browser.
const prefersLightOnServer = () => false;
const useBrowserLayoutEffect = typeof document === 'undefined' ? react_1.useEffect : react_1.useLayoutEffect;
/**
 * Chooses brand, theme and shape. The colors themselves come from the stylesheet;
 * the provider only sets data-brand, data-theme and data-shape and feeds useTheme().
 * It is optional: the same attributes can be written on <html> by hand.
 */
function ThemeProvider({ brand, mode, shape, scoped = false, className, style, children }) {
    var _a, _b, _c;
    const parent = (0, react_1.useContext)(ThemeContext);
    const systemLight = (0, react_1.useSyncExternalStore)(subscribe, prefersLight, prefersLightOnServer);
    const activeBrand = (_a = brand !== null && brand !== void 0 ? brand : parent === null || parent === void 0 ? void 0 : parent.theme.brand) !== null && _a !== void 0 ? _a : 'cyan';
    const activeMode = (_b = mode !== null && mode !== void 0 ? mode : parent === null || parent === void 0 ? void 0 : parent.mode) !== null && _b !== void 0 ? _b : 'system';
    const activeShape = (_c = shape !== null && shape !== void 0 ? shape : parent === null || parent === void 0 ? void 0 : parent.theme.shape) !== null && _c !== void 0 ? _c : 'rounded';
    const resolved = activeMode === 'system' ? (systemLight ? 'light' : 'dark') : activeMode;
    const value = (0, react_1.useMemo)(() => ({ theme: (0, createTheme_js_1.createTheme)({ brand: activeBrand, mode: resolved, shape: activeShape }), mode: activeMode }), [activeBrand, resolved, activeShape, activeMode]);
    useBrowserLayoutEffect(() => {
        if (scoped)
            return;
        return (0, applyTheme_js_1.applyTheme)({ brand: activeBrand, mode: activeMode, shape: activeShape });
    }, [scoped, activeBrand, activeMode, activeShape]);
    return ((0, jsx_runtime_1.jsx)(ThemeContext.Provider, { value: value, children: scoped ? ((0, jsx_runtime_1.jsx)("div", { "data-brand": activeBrand, "data-theme": activeMode, "data-shape": activeShape, className: className, style: style, children: children })) : (children) }));
}
/** The active theme as plain values. Needs a <ThemeProvider> above. */
function useTheme() {
    const value = (0, react_1.useContext)(ThemeContext);
    if (!value)
        throw new Error('useTheme must be used inside <ThemeProvider>.');
    return value.theme;
}
/** Same as useTheme, but returns null outside a provider. */
function useOptionalTheme() {
    var _a;
    var _b;
    return (_b = (_a = (0, react_1.useContext)(ThemeContext)) === null || _a === void 0 ? void 0 : _a.theme) !== null && _b !== void 0 ? _b : null;
}
