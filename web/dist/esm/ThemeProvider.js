'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useSyncExternalStore } from 'react';
import { applyTheme } from './applyTheme.js';
import { createTheme } from './createTheme.js';
const ThemeContext = createContext(null);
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
const useBrowserLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;
/**
 * Chooses brand, theme and shape. The colors themselves come from the stylesheet;
 * the provider only sets data-brand, data-theme and data-shape and feeds useTheme().
 * It is optional: the same attributes can be written on <html> by hand.
 */
export function ThemeProvider({ brand, mode, shape, scoped = false, className, style, children }) {
    var _a, _b, _c;
    const parent = useContext(ThemeContext);
    const systemLight = useSyncExternalStore(subscribe, prefersLight, prefersLightOnServer);
    const activeBrand = (_a = brand !== null && brand !== void 0 ? brand : parent === null || parent === void 0 ? void 0 : parent.theme.brand) !== null && _a !== void 0 ? _a : 'cyan';
    const activeMode = (_b = mode !== null && mode !== void 0 ? mode : parent === null || parent === void 0 ? void 0 : parent.mode) !== null && _b !== void 0 ? _b : 'system';
    const activeShape = (_c = shape !== null && shape !== void 0 ? shape : parent === null || parent === void 0 ? void 0 : parent.theme.shape) !== null && _c !== void 0 ? _c : 'rounded';
    const resolved = activeMode === 'system' ? (systemLight ? 'light' : 'dark') : activeMode;
    const value = useMemo(() => ({ theme: createTheme({ brand: activeBrand, mode: resolved, shape: activeShape }), mode: activeMode }), [activeBrand, resolved, activeShape, activeMode]);
    useBrowserLayoutEffect(() => {
        if (scoped)
            return;
        return applyTheme({ brand: activeBrand, mode: activeMode, shape: activeShape });
    }, [scoped, activeBrand, activeMode, activeShape]);
    return (_jsx(ThemeContext.Provider, { value: value, children: scoped ? (_jsx("div", { "data-brand": activeBrand, "data-theme": activeMode, "data-shape": activeShape, className: className, style: style, children: children })) : (children) }));
}
/** The active theme as plain values. Needs a <ThemeProvider> above. */
export function useTheme() {
    const value = useContext(ThemeContext);
    if (!value)
        throw new Error('useTheme must be used inside <ThemeProvider>.');
    return value.theme;
}
/** Same as useTheme, but returns null outside a provider. */
export function useOptionalTheme() {
    var _a;
    var _b;
    return (_b = (_a = useContext(ThemeContext)) === null || _a === void 0 ? void 0 : _a.theme) !== null && _b !== void 0 ? _b : null;
}
