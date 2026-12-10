"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createShadows = createShadows;
exports.createGradients = createGradients;
// Figma: effect styles "shadow/*". iOS uses the shadow* props, Android uses elevation.
// A Figma blur of N is an iOS shadowRadius of N / 2.
function shadow(color, y, blur, elevation) {
    return {
        shadowColor: color,
        shadowOffset: { width: 0, height: y },
        shadowOpacity: 1,
        shadowRadius: blur / 2,
        elevation,
    };
}
function createShadows(colors, palette) {
    const soft = colors.effect.shadowSoft;
    const strong = colors.effect.shadowStrong;
    return {
        xs: shadow(soft, 1, 2, 1),
        sm: shadow(soft, 1, 3, 2),
        md: shadow(soft, 4, 8, 4),
        lg: shadow(strong, 12, 24, 8),
        xl: shadow(strong, 24, 48, 16),
        brand: shadow(palette.glow, 8, 24, 8),
    };
}
// Figma: paint styles "gradient/*". The shape fits expo-linear-gradient and react-native-linear-gradient.
function createGradients(colors, palette) {
    const diagonal = { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } };
    return {
        brand: { colors: [palette.brand[300], palette.brand[500], palette.brand[700]], locations: [0, 0.5, 1], ...diagonal },
        brandSoft: { colors: [colors.bg.brandSoft, colors.bg.brandSoftHover], locations: [0, 1], ...diagonal },
        skeleton: {
            colors: [colors.bg.subtle, colors.bg.muted, colors.bg.subtle],
            locations: [0, 0.5, 1],
            start: { x: 0, y: 0.5 },
            end: { x: 1, y: 0.5 },
        },
        scrimBottom: { colors: ['#00000000', '#000000b8'], locations: [0, 1], start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } },
    };
}
