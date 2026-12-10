"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeProvider = ThemeProvider;
exports.useTheme = useTheme;
exports.useOptionalTheme = useOptionalTheme;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_native_1 = require("react-native");
const useKitFonts_1 = require("../fonts/useKitFonts");
const createTheme_1 = require("./createTheme");
const ThemeContext = (0, react_1.createContext)(null);
function ThemeProvider({ brand = 'cyan', mode = 'system', shape = 'rounded', fonts, loadFonts = true, fallback = null, children, }) {
    const scheme = (0, react_native_1.useColorScheme)();
    const fontsReady = (0, useKitFonts_1.useKitFonts)(loadFonts);
    const resolved = mode === 'system' ? (scheme === 'light' ? 'light' : 'dark') : mode;
    const theme = (0, react_1.useMemo)(() => (0, createTheme_1.createTheme)({ brand, mode: resolved, shape, fonts }), 
    // fonts is usually an inline object, so compare its content
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [brand, resolved, shape, JSON.stringify(fonts !== null && fonts !== void 0 ? fonts : null)]);
    return (0, jsx_runtime_1.jsx)(ThemeContext.Provider, { value: theme, children: fontsReady ? children : fallback });
}
function useTheme() {
    const theme = (0, react_1.useContext)(ThemeContext);
    if (!theme)
        throw new Error('useTheme must be used inside <ThemeProvider>.');
    return theme;
}
/** Same as useTheme, but returns null outside a provider. */
function useOptionalTheme() {
    return (0, react_1.useContext)(ThemeContext);
}
