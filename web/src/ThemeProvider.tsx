'use client';

import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useSyncExternalStore } from 'react';
import type { BrandName } from './shared/brands.js';
import type { ColorMode } from './shared/colors.js';
import type { ShapeName } from './shared/scale.js';
import { applyTheme } from './applyTheme.js';
import { createTheme, type Theme } from './createTheme.js';

export interface ThemeProviderProps {
  /** Default: the brand of the provider above, or cyan. */
  brand?: BrandName;
  /** 'system' follows the visitor's OS setting. Default: the mode of the provider above, or system. */
  mode?: ColorMode | 'system';
  /** Default: the shape of the provider above, or rounded. */
  shape?: ShapeName;
  /**
   * false: the theme is set on <html>, so the whole page follows. This is the default.
   * true: the children are wrapped in a <div> that carries the theme, for one themed part of a page.
   */
  scoped?: boolean;
  /** For the wrapping <div> when scoped. */
  className?: string;
  /** For the wrapping <div> when scoped. */
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

interface ContextValue {
  theme: Theme;
  mode: ColorMode | 'system';
}

const ThemeContext = createContext<ContextValue | null>(null);

const QUERY = '(prefers-color-scheme: light)';
const subscribe = (onChange: () => void) => {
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
export function ThemeProvider({ brand, mode, shape, scoped = false, className, style, children }: ThemeProviderProps) {
  const parent = useContext(ThemeContext);
  const systemLight = useSyncExternalStore(subscribe, prefersLight, prefersLightOnServer);
  const activeBrand = brand ?? parent?.theme.brand ?? 'cyan';
  const activeMode = mode ?? parent?.mode ?? 'system';
  const activeShape = shape ?? parent?.theme.shape ?? 'rounded';
  const resolved: ColorMode = activeMode === 'system' ? (systemLight ? 'light' : 'dark') : activeMode;

  const value = useMemo<ContextValue>(
    () => ({ theme: createTheme({ brand: activeBrand, mode: resolved, shape: activeShape }), mode: activeMode }),
    [activeBrand, resolved, activeShape, activeMode],
  );

  useBrowserLayoutEffect(() => {
    if (scoped) return;
    return applyTheme({ brand: activeBrand, mode: activeMode, shape: activeShape });
  }, [scoped, activeBrand, activeMode, activeShape]);

  return (
    <ThemeContext.Provider value={value}>
      {scoped ? (
        <div data-brand={activeBrand} data-theme={activeMode} data-shape={activeShape} className={className} style={style}>
          {children}
        </div>
      ) : (
        children
      )}
    </ThemeContext.Provider>
  );
}

/** The active theme as plain values. Needs a <ThemeProvider> above. */
export function useTheme(): Theme {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside <ThemeProvider>.');
  return value.theme;
}

/** Same as useTheme, but returns null outside a provider. */
export function useOptionalTheme(): Theme | null {
  return useContext(ThemeContext)?.theme ?? null;
}
