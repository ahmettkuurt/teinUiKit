"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fontAssets = void 0;
// Font files shipped with the package (assets/fonts). The key is the family name used in text styles.
// File name = PostScript name, so the same name works when the files are linked natively
// (iOS reads the PostScript name, Android the file name) and when they are loaded at runtime.
exports.fontAssets = {
    'PlusJakartaSans-Regular': require('../../assets/fonts/PlusJakartaSans-Regular.ttf'),
    'PlusJakartaSans-Medium': require('../../assets/fonts/PlusJakartaSans-Medium.ttf'),
    'PlusJakartaSans-SemiBold': require('../../assets/fonts/PlusJakartaSans-SemiBold.ttf'),
    'PlusJakartaSans-Bold': require('../../assets/fonts/PlusJakartaSans-Bold.ttf'),
    'JetBrainsMono-Regular': require('../../assets/fonts/JetBrainsMono-Regular.ttf'),
};
