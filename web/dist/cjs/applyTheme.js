"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyTheme = applyTheme;
const ATTRIBUTES = { brand: 'data-brand', mode: 'data-theme', shape: 'data-shape' };
/**
 * Sets data-brand, data-theme and data-shape on an element; the stylesheet does the rest.
 * Default element: <html>, so the whole page follows. Returns a function that puts the old values back.
 * Needs no React, so it also works in Vue, Svelte or plain JavaScript.
 */
function applyTheme(theme, element) {
    if (typeof document === 'undefined')
        return () => { };
    const target = element !== null && element !== void 0 ? element : document.documentElement;
    const previous = [];
    for (const key of Object.keys(ATTRIBUTES)) {
        const value = theme[key];
        if (value == null)
            continue;
        const attribute = ATTRIBUTES[key];
        previous.push([attribute, target.getAttribute(attribute)]);
        target.setAttribute(attribute, value);
    }
    return () => {
        for (const [attribute, value] of previous) {
            if (value == null)
                target.removeAttribute(attribute);
            else
                target.setAttribute(attribute, value);
        }
    };
}
