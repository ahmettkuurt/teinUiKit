import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import type { BrandName } from '../tokens/brands';
import type { ColorMode } from '../tokens/colors';
import type { ShapeName } from '../tokens/scale';
import type { FontFamilies } from '../tokens/typography';
import { useKitFonts } from '../fonts/useKitFonts';
import { createTheme, type Theme } from './createTheme';

export interface ThemeProviderProps {
  /** Default: cyan. */
  brand?: BrandName;
  /** 'system' follows the phone setting. Default: system. */
  mode?: ColorMode | 'system';
  /** Default: rounded. */
  shape?: ShapeName;
  /** Font family names as they are registered in the app. Only needed for fonts other than the kit's own. */
  fonts?: Partial<FontFamilies>;
  /**
   * Load the fonts shipped with the package. Default: true.
   * Works in Expo projects; elsewhere it does nothing and the fonts must be linked natively.
   */
  loadFonts?: boolean;
  /** Shown while the fonts are loading. Default: nothing. */
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({
  brand = 'cyan',
  mode = 'system',
  shape = 'rounded',
  fonts,
  loadFonts = true,
  fallback = null,
  children,
}: ThemeProviderProps) {
  const scheme = useColorScheme();
  const fontsReady = useKitFonts(loadFonts);
  const resolved: ColorMode = mode === 'system' ? (scheme === 'light' ? 'light' : 'dark') : mode;
  const theme = useMemo(
    () => createTheme({ brand, mode: resolved, shape, fonts }),
    // fonts is usually an inline object, so compare its content
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [brand, resolved, shape, JSON.stringify(fonts ?? null)],
  );
  return <ThemeContext.Provider value={theme}>{fontsReady ? children : fallback}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme must be used inside <ThemeProvider>.');
  return theme;
}

/** Same as useTheme, but returns null outside a provider. */
export function useOptionalTheme(): Theme | null {
  return useContext(ThemeContext);
}
