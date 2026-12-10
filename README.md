# @ahmettkuurt/ui-kit

The React Native side of the UI Kit Figma library (v1.3). Colors, themes, radius, spacing, type styles, shadows, gradients, 152 icons and the kit fonts come from this package, so screens never contain a hard-coded color, an icon file or a font setup.

The package holds design values, `Icon` and `GradientView`. It does not contain code versions of the kit components such as `Mobile/Button` or `Mobile/ListItem`.

For web projects (React, Next.js, or plain CSS) use [`@ahmettkuurt/ui-kit-web`](https://www.npmjs.com/package/@ahmettkuurt/ui-kit-web), which lives in the [`web`](web) folder of this repository. Both packages are built from the same tokens and use the same names.

## 1. Install

```sh
npm install @ahmettkuurt/ui-kit
```

npm also installs `react-native-svg`, which draws the icons and gradients.

- Expo: run `npx expo install react-native-svg` if you want the version that matches your Expo SDK.
- Without Expo: run `cd ios && pod install` once.
- Yarn 1 does not install peer dependencies on its own. Add `react-native-svg` yourself.

The package ships compiled JavaScript with type declarations. No Babel, TypeScript or Jest setting is needed.

## 2. Wrap the app

```tsx
import { ThemeProvider } from '@ahmettkuurt/ui-kit';

export default function App() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}
```

| Prop | Values | Default | In Figma |
| --- | --- | --- | --- |
| `brand` | `cyan`, `indigo`, `emerald`, `rose`, `gold` | `cyan` | mode of the `brand` collection |
| `mode` | `dark`, `light`, `system` | `system` | mode of the `color` collection |
| `shape` | `rounded`, `soft`, `pill`, `sharp` | `rounded` | mode of the `shape` collection |
| `loadFonts` | `true`, `false` | `true` | |
| `fallback` | any element | nothing | |
| `fonts` | font family names | the kit fonts | `typography` |

`system` follows the light or dark setting of the phone. A brand changes the accent color and the neutral tones together: `cyan` uses navy neutrals, the other brands use gray neutrals.

## 3. Fonts

The kit uses Plus Jakarta Sans (400, 500, 600, 700) and JetBrains Mono for code. The font files are inside the package.

**Expo:** there is nothing to do. `ThemeProvider` loads the fonts and shows `fallback` (nothing by default) for the short moment before they are ready. If loading fails, the app is shown with the system font.

**Without Expo:** a font file cannot be registered from JavaScript, so link the files once:

```js
// react-native.config.js
module.exports = {
  assets: ['./node_modules/@ahmettkuurt/ui-kit/assets/fonts'],
};
```

```sh
npx react-native-asset
```

Then rebuild the app. Nothing else is needed, the type styles already use these font names.

To use your own fonts, pass their names and turn the kit fonts off:

```tsx
<ThemeProvider
  loadFonts={false}
  fonts={{ regular: 'Inter-Regular', medium: 'Inter-Medium', semibold: 'Inter-SemiBold', bold: 'Inter-Bold', mono: 'Menlo' }}
>
```

## 4. Colors

Always read colors from `useTheme()`. The screen updates by itself when the theme or the brand changes.

```tsx
import { Text, View } from 'react-native';
import { Icon, useTheme } from '@ahmettkuurt/ui-kit';

export function MeetingCard() {
  const { colors, radius, space, typography } = useTheme();
  return (
    <View
      style={{
        backgroundColor: colors.bg.surface,
        borderColor: colors.border.default,
        borderWidth: 1,
        borderRadius: radius.card,
        padding: space[16],
        gap: space[8],
      }}
    >
      <Icon name="calendar" color={colors.text.brand} />
      <Text style={[typography.headline, { color: colors.text.primary }]}>Planning meeting</Text>
      <Text style={[typography.footnote, { color: colors.text.secondary }]}>9 Dec 2026, 10:30</Text>
    </View>
  );
}
```

A Figma name maps to code like this: `bg/brand-soft` in Figma is `colors.bg.brandSoft` in code. The group stays the same and the dashed name becomes camelCase.

| Group | Names |
| --- | --- |
| `colors.bg` | `page`, `surface`, `elevated`, `subtle`, `muted`, `inverse`, `disabled`, `glass`, `overlay`, `brand`, `brandHover`, `brandPressed`, `brandSoft`, `brandSoftHover`, `success`, `successSoft`, `warning`, `warningSoft`, `danger`, `dangerHover`, `dangerSoft`, `info`, `infoSoft` |
| `colors.text` | `primary`, `secondary`, `muted`, `disabled`, `onBrand`, `onInverse`, `onColor`, `onWarning`, `brand`, `success`, `warning`, `danger`, `info` |
| `colors.border` | `default`, `strong`, `inverse`, `brand`, `focus`, `success`, `warning`, `danger`, `info` |
| `colors.effect` | `shadowSoft`, `shadowStrong`, `ringGap` |

Which text color goes on which background: `text.onBrand` on `bg.brand`, `text.onInverse` on `bg.inverse`, `text.onWarning` on `bg.warning`, and `text.onColor` on `bg.success`, `bg.danger` and `bg.info`.

For the rare case where a semantic color does not fit, the raw scales of the active brand are in `useTheme().palette` (`palette.brand[500]`, `palette.neutral[800]`). The raw `primitives` scales are exported too, but should not be used directly in screens.

## 5. Icons

The Figma component `Icon/<name>` is `<Icon name="<name>" />` in code.

```tsx
import { Icon } from '@ahmettkuurt/ui-kit';

<Icon name="home" />
<Icon name="arrow-left" size="md" />
<Icon name="check-circle" size={28} color={colors.text.success} />
<Icon name="trash" color={colors.text.danger} accessibilityLabel="Delete" />
```

| Prop | Description |
| --- | --- |
| `name` | One of 152 names. The editor completes them and a wrong name is a type error. |
| `size` | `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32, or a number. Default `lg`. |
| `color` | Default: `colors.text.primary` of the active theme. |
| `strokeWidth` | Default 1.75, as in Figma. |
| `accessibilityLabel` | With a label the screen reader reads the icon, without one it skips it. Give one to icons that are buttons on their own. |

All names are in the `iconNames` array, and `example/App.tsx` shows every icon on one screen. The SVG files are in `assets/icons`.

## 6. Gradients

`GradientView` is a `View` painted with a kit gradient. It is drawn with `react-native-svg`, so no gradient library is needed.

```tsx
import { GradientView } from '@ahmettkuurt/ui-kit';

<GradientView name="brand" style={{ borderRadius: radius.card, padding: space[20] }}>
  <Text style={[typography.title1, { color: '#ffffff' }]}>Welcome</Text>
</GradientView>
```

| Prop | Description |
| --- | --- |
| `name` | `brand`, `brandSoft`, `skeleton`, `scrimBottom`. Default `brand`. The Figma paint style `gradient/<name>`. |
| `gradient` | A custom gradient instead of a named one: `{ colors, locations, start, end }`. |
| `style` | Size, radius, padding and layout of the box. The gradient fills it and follows the radius. |

The same values are in `useTheme().gradients`. They have the shape `expo-linear-gradient` and `react-native-linear-gradient` expect, in case the project already uses one of them: `<LinearGradient {...gradients.brand} />`.

## 7. Type, spacing, radius, shadows, motion

```tsx
const { typography, space, radius, size, shadows, motion } = useTheme();
```

- `typography`: `largeTitle`, `title1`, `title2`, `title3`, `headline`, `body`, `bodyMedium`, `bodySemibold`, `callout`, `calloutSemibold`, `subhead`, `subheadSemibold`, `footnote`, `footnoteSemibold`, `caption`, `captionSemibold`, `tab`, `overline`, `code`. These are the `Mobile/*` text styles in Figma. They carry no color, set it with `colors.text.*`.
- `space`: `space[4]`, `space[8]`, `space[12]`, `space[16]`, `space[24]` and so on. The values are 0, 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 120.
- `radius`: `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `full` and the role names `control` (buttons, fields), `card`, `modal`. With the role names the screen changes when `shape` changes.
- `size`: `size.control.sm/md/lg` (32, 40, 48), `size.touchMin` (44), `size.icon.*`, `size.stroke.*`, `size.screenMargin` (16).
- `shadows`: `xs`, `sm`, `md`, `lg`, `xl`, `brand`. They go straight into `style`: `style={[styles.card, shadows.md]}`. Android only uses the `elevation` value, so a shadow has less detail there than on iOS.
- `motion`: `motion.duration.fast` (150 ms), `base` (240), `slow` (400); `Easing.bezier(...motion.easing.standard)`; `motion.spring`.

## 8. Outside a component

When a theme is needed outside a component, for example in navigation options:

```ts
import { createTheme } from '@ahmettkuurt/ui-kit';

const theme = createTheme({ brand: 'cyan', mode: 'dark' });
theme.colors.bg.page; // '#040810'
```

## 9. Tests

The package works with the Jest presets of React Native and Expo without extra settings. In tests `ThemeProvider` does not wait for fonts, so a screen renders in one pass.

## 10. Updating the kit

The values were copied from Figma by hand. A value that changes in Figma does not reach this package by itself.

- When a color or a measure changes, update the matching file under `src/tokens`.
- When an icon is added or changed, export it from Figma as `assets/icons/<name>.svg` and run `npm run icons`. This rebuilds `src/icons/paths.ts`. Icons must be 24 x 24, stroke only and single color.
- Run `npm install` and `npm run build`. This rebuilds the `lib` folder, which is what projects load.
- Raise the version in `package.json` and run `npm publish`. Projects get the new version with `npm install @ahmettkuurt/ui-kit@latest`.

## 11. License

MIT, see `LICENSE`.

Many icons are taken from, or derived from, the Lucide and Feather icon sets. Plus Jakarta Sans and JetBrains Mono are licensed under the SIL Open Font License 1.1. The license texts are in `THIRD-PARTY-NOTICES.md` and `assets/font-licenses`.
