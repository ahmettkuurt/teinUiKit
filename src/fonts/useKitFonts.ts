import { useEffect, useState } from 'react';

// expo-font comes with every Expo project. Without Expo there is no way to register a font file
// from JavaScript: the files have to be linked into the native projects (see the README).
interface ExpoFont {
  loadAsync(map: Record<string, number>): Promise<void>;
  isLoaded(fontFamily: string): boolean;
}

let expoFont: ExpoFont | null = null;
let assets: Record<string, number> = {};
try {
  expoFont = require('expo-font');
  // Read the files only where they can be loaded. A test runner without Expo cannot read .ttf files.
  assets = require('./fontAssets').fontAssets;
} catch {
  expoFont = null;
  assets = {};
}

const globals = globalThis as { window?: unknown; process?: { env?: { NODE_ENV?: string } } };
// Tests render in one pass, so they must not wait for fonts.
const isTest = globals.process?.env?.NODE_ENV === 'test';
// Static rendering of a web page on the server. React Native itself always has `window`.
const isServer = typeof globals.window === 'undefined';

/** True when the package can load its own fonts at runtime (Expo projects). */
export const canLoadFontsAtRuntime = expoFont != null;

let pending: Promise<void> | null = null;

function missingFonts(): Record<string, number> {
  const map: Record<string, number> = {};
  if (!expoFont) return map;
  for (const name of Object.keys(assets)) {
    if (!expoFont.isLoaded(name)) map[name] = assets[name];
  }
  return map;
}

/** Loads the fonts shipped with the package once. Resolves immediately where that is not possible. */
export function loadKitFonts(): Promise<void> {
  if (!expoFont) return Promise.resolve();
  if (!pending) {
    const map = missingFonts();
    pending = Object.keys(map).length === 0 ? Promise.resolve() : expoFont.loadAsync(map);
    // a failed load may be retried on the next call
    pending.catch(() => {
      pending = null;
    });
  }
  return pending;
}

/**
 * Returns true once the kit fonts can be used. In Expo projects they are loaded here.
 * In projects without Expo this is true at once: the fonts are expected to be linked natively.
 * A failed load also ends in true, so the app is shown with the system font instead of staying blank.
 */
export function useKitFonts(enabled = true): boolean {
  const active = enabled && expoFont != null && !isTest;
  if (active && isServer) {
    // On the server expo-font only notes the fonts for the page being rendered, and does so at once.
    try {
      expoFont!.loadAsync(assets).catch(() => {});
    } catch {
      // the page is still rendered, with the system font
    }
  }
  const [ready, setReady] = useState(() => !active || isServer || Object.keys(missingFonts()).length === 0);
  useEffect(() => {
    if (ready) return;
    let mounted = true;
    const done = () => {
      if (mounted) setReady(true);
    };
    loadKitFonts().then(done, done);
    return () => {
      mounted = false;
    };
  }, [ready]);
  return ready;
}
