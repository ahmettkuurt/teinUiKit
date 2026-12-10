import type { BrandName } from './shared/brands.js';
import type { ColorMode } from './shared/colors.js';
import type { ShapeName } from './shared/scale.js';

export interface ThemeAttributes {
  brand?: BrandName;
  /** 'system' follows the visitor's OS setting. */
  mode?: ColorMode | 'system';
  shape?: ShapeName;
}

const ATTRIBUTES = { brand: 'data-brand', mode: 'data-theme', shape: 'data-shape' } as const;

/**
 * Sets data-brand, data-theme and data-shape on an element; the stylesheet does the rest.
 * Default element: <html>, so the whole page follows. Returns a function that puts the old values back.
 * Needs no React, so it also works in Vue, Svelte or plain JavaScript.
 */
export function applyTheme(theme: ThemeAttributes, element?: Element): () => void {
  if (typeof document === 'undefined') return () => {};
  const target = element ?? document.documentElement;
  const previous: [string, string | null][] = [];
  for (const key of Object.keys(ATTRIBUTES) as (keyof typeof ATTRIBUTES)[]) {
    const value = theme[key];
    if (value == null) continue;
    const attribute = ATTRIBUTES[key];
    previous.push([attribute, target.getAttribute(attribute)]);
    target.setAttribute(attribute, value);
  }
  return () => {
    for (const [attribute, value] of previous) {
      if (value == null) target.removeAttribute(attribute);
      else target.setAttribute(attribute, value);
    }
  };
}
