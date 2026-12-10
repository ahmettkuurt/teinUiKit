/** True when the package can load its own fonts at runtime (Expo projects). */
export declare const canLoadFontsAtRuntime: boolean;
/** Loads the fonts shipped with the package once. Resolves immediately where that is not possible. */
export declare function loadKitFonts(): Promise<void>;
/**
 * Returns true once the kit fonts can be used. In Expo projects they are loaded here.
 * In projects without Expo this is true at once: the fonts are expected to be linked natively.
 * A failed load also ends in true, so the app is shown with the system font instead of staying blank.
 */
export declare function useKitFonts(enabled?: boolean): boolean;
