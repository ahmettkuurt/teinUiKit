# @ahmettkuurt/ui-kit-web

The web side of the UI Kit Figma library (v1.3). Colors, themes, radius, spacing, type styles, shadows, gradients, 152 icons and the kit fonts come from this package, so pages never contain a hard-coded color, an icon file or a font setup.

Everything visual is plain CSS: one stylesheet with CSS variables. The React parts (`ThemeProvider`, `Icon`, `GradientView`) are small helpers on top of it. Vue, Svelte or plain HTML projects can use the stylesheet alone.

The package holds design values, `Icon` and `GradientView`. It does not contain code versions of the kit components such as `Web/Button` or `Web/Card`.

For React Native and Expo use [`@ahmettkuurt/ui-kit`](https://www.npmjs.com/package/@ahmettkuurt/ui-kit). Both packages are built from the same tokens and use the same names.

## 1. Install

```sh
npm install @ahmettkuurt/ui-kit-web
```

There is nothing else to install and nothing to configure. The package ships compiled JavaScript (ES modules and CommonJS) with type declarations, the stylesheet and the font files.

## 2. Add the stylesheet

Import it once, at the entry of the app:

```ts
// Vite: src/main.tsx    Next.js: app/layout.tsx
import '@ahmettkuurt/ui-kit-web/styles.css';
```

That one line gives you:

- every token as a CSS variable,
- the kit fonts, Plus Jakarta Sans and JetBrains Mono (the bundler copies the font files; a file is only downloaded when it is used),
- page defaults on `<body>`: background, text color and font,
- the `.text-*` classes for the type styles.

The page now follows the visitor's light or dark setting with the `cyan` brand.

Prefer to pick the parts yourself? `styles.css` is these three files plus the `<body>` defaults:

```ts
import '@ahmettkuurt/ui-kit-web/tokens.css'; // variables only
import '@ahmettkuurt/ui-kit-web/fonts.css'; // @font-face rules
import '@ahmettkuurt/ui-kit-web/typography.css'; // .text-* classes
```

## 3. Brand, theme and shape

Three attributes choose what the variables resolve to. Put them on `<html>` for the whole page, or on any element for one part of it:

```html
<html data-brand="rose" data-theme="dark" data-shape="pill">
```

| Attribute | Values | Default | In Figma |
| --- | --- | --- | --- |
| `data-brand` | `cyan`, `indigo`, `emerald`, `rose`, `gold` | `cyan` | mode of the `brand` collection |
| `data-theme` | `dark`, `light`, `system` | `system` | mode of the `color` collection |
| `data-shape` | `rounded`, `soft`, `pill`, `sharp` | `rounded` | mode of the `shape` collection |

`system` follows the light or dark setting of the visitor's device. A brand changes the accent color and the neutral tones together: `cyan` uses navy neutrals, the other brands use gray neutrals.

Scopes can be nested in any order, and each element follows the nearest attribute above it:

```html
<body>
  <section data-theme="light">always light</section>
  <aside data-brand="emerald">emerald accent, theme of the page</aside>
</body>
```

## 4. Variables

The names are the "Web" code syntax of the variables in Figma, so what Dev Mode shows is what you type.

```css
.card {
  background: var(--color-bg-surface);
  color: var(--color-text-primary);
  border: var(--stroke-default) solid var(--color-border-default);
  border-radius: var(--radius-card);
  padding: var(--space-20);
  box-shadow: var(--shadow-md);
  transition: box-shadow var(--duration-base) var(--easing-standard);
}
```

| Figma | CSS | Examples |
| --- | --- | --- |
| `color` collection: `bg/brand-soft` | `--color-bg-brand-soft` | `--color-bg-page`, `--color-text-secondary`, `--color-border-focus` |
| `brand` collection: `brand/400`, `neutral/900` | `--brand-400`, `--brand-neutral-900` | the raw scales of the active brand, `--brand-glow` |
| `primitive` collection: `green/600` | `--green-600` | `--neutral-*`, `--navy-*`, `--green-*`, `--amber-*`, `--red-*`, `--blue-*` |
| `shape` collection: `radius/control` | `--radius-control` | `--radius-xs` to `--radius-2xl`, `--radius-full`, `--radius-card`, `--radius-modal` |
| `size` collection: `space/16` | `--space-16` | `--size-control-md`, `--size-icon-lg`, `--stroke-default`, `--layout-container`, `--breakpoint-md` |
| `motion` collection: `duration/base` | `--duration-base` | `--easing-standard`, `--easing-decelerate`, `--easing-accelerate`, `--easing-spring` |
| `typography` collection: `font/family/body` | `--font-family-body` | `--font-family-display`, `--font-family-mono`, `--font-weight-semibold` |
| effect styles `shadow/md`, `focus/ring`, `blur/overlay` | `--shadow-md`, `--focus-ring`, `--blur-overlay` | `--shadow-xs` to `--shadow-xl`, `--shadow-brand` |
| paint styles `gradient/brand` | `--gradient-brand` | `--gradient-brand-soft`, `--gradient-skeleton`, `--gradient-scrim-bottom` |

Use the semantic `--color-*` variables in pages. They are the ones that change with the theme. Sizes are in px, durations in ms.

A few notes:

- `--focus-ring` is a `box-shadow` value: `:focus-visible { outline: none; box-shadow: var(--focus-ring); }`.
- `--easing-spring` is the kit spring drawn as a CSS `linear()` curve. It is meant to run for `--duration-spring`.
- CSS does not allow variables inside `@media` conditions. Write the `--breakpoint-*` numbers there by hand (640, 768, 1024, 1280, 1536), or read `breakpoints` in JavaScript.

## 5. Text styles

Figma `Web/Heading/H2` is `.text-h2`, `Web/Body/M/Semibold` is `.text-body-m-semibold`:

```html
<h1 class="text-display-s">Dashboard</h1>
<p class="text-body-m">Regular body text.</p>
<span class="text-overline">Label</span>
<code class="text-code-m">npm run build</code>
```

| Classes | Figma |
| --- | --- |
| `text-display-l`, `text-display-m`, `text-display-s` | `Web/Display/*` |
| `text-h1` to `text-h6` | `Web/Heading/*` |
| `text-body-l`, `text-body-m`, `text-body-s`, `text-body-xs`, each also with `-medium` and `-semibold` | `Web/Body/*` |
| `text-overline` | `Web/Overline` |
| `text-code-m`, `text-code-s` | `Web/Code/*` |

A class sets font family, weight, size, line height and letter spacing. It does not set a color or a margin.

## 6. React: ThemeProvider

Optional. Use it when brand, theme or shape should come from React state, or when you need the values in JavaScript:

```tsx
import { ThemeProvider } from '@ahmettkuurt/ui-kit-web';

export function App() {
  const [mode, setMode] = useState<'system' | 'dark' | 'light'>('system');
  return (
    <ThemeProvider brand="cyan" mode={mode} shape="rounded">
      <Routes />
    </ThemeProvider>
  );
}
```

| Prop | Values | Default |
| --- | --- | --- |
| `brand` | `cyan`, `indigo`, `emerald`, `rose`, `gold` | `cyan` |
| `mode` | `dark`, `light`, `system` | `system` |
| `shape` | `rounded`, `soft`, `pill`, `sharp` | `rounded` |
| `scoped` | `true`, `false` | `false` |

By default the provider writes the three attributes on `<html>`, so the whole page follows. With `scoped` it wraps its children in a `<div>` that carries them instead, for one themed part of a page (`className` and `style` go to that `<div>`). A provider inside another one keeps the values it is not given:

```tsx
<ThemeProvider scoped brand="rose" mode="light" className="promo">
  <Promo />
</ThemeProvider>
```

With server rendering (Next.js and others) the provider can only set the attributes once the page runs in the browser. If you force a theme, brand or shape, also write it on `<html>` in your layout so the first paint is already right: `<html lang="en" data-theme="dark">`. The default, `system`, needs nothing.

## 7. Icons

```tsx
import { Icon } from '@ahmettkuurt/ui-kit-web';

<Icon name="search" />
<Icon name="check" size="sm" color="var(--color-text-success)" />
<Icon name="trash" size={18} strokeWidth={2} aria-label="Delete" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `name` | Figma `Icon/<name>`, 152 icons, checked by TypeScript | |
| `size` | `xs` 12, `sm` 16, `md` 20, `lg` 24, `xl` 32, or a number of px | `lg` |
| `color` | any CSS color | `currentColor`, the text color around the icon |
| `strokeWidth` | number | `1.75` |

`Icon` renders an inline `<svg>` and passes every other prop to it (`className`, `style`, `onClick`, ...). With `aria-label` it is announced as an image; without one it is hidden from screen readers. `iconNames` is the list of all names.

## 8. Gradients

In CSS:

```css
.hero {
  background-image: var(--gradient-brand);
}
```

In React, `GradientView` is a `<div>` with that background:

```tsx
import { GradientView } from '@ahmettkuurt/ui-kit-web';

<GradientView name="brand" className="hero">...</GradientView>
```

`name` is `brand` (default), `brandSoft`, `skeleton` or `scrimBottom`. `gradient` takes any CSS gradient instead.

`Icon` and `GradientView` keep no state, so they also work in React Server Components.

## 9. Values in JavaScript

`vars` has every token as a CSS variable reference, in the shape of the theme object. It needs no provider and follows the active theme without a re-render:

```tsx
import { vars } from '@ahmettkuurt/ui-kit-web';

<div style={{ background: vars.colors.bg.surface, padding: vars.space[16], borderRadius: vars.radius.card }} />;
// vars.colors.bg.surface === 'var(--color-bg-surface)'
```

`useTheme()` returns plain values (hex colors, numbers) for the places where a CSS variable cannot be used, such as a canvas or a chart library. It needs a `ThemeProvider` above:

```tsx
import { useTheme } from '@ahmettkuurt/ui-kit-web';

const theme = useTheme();
chart.setColor(theme.colors.bg.brand); // '#00d4ff'
theme.mode; // 'dark' or 'light', also when the provider says 'system'
```

`createTheme({ brand, mode, shape })` builds the same object without React. On the server `useTheme()` cannot know the visitor's setting, so with `system` it starts as dark and corrects itself in the browser; the CSS variables are right from the first paint.

Also exported: `primitives`, `brands`, `shapes`, `space`, `size`, `layout`, `breakpoints`, `motion`, `fontFamily`, `fontWeight`, `textStyles`, `createTypography`, `createColors`, `createShadows`, `createGradients`.

## 10. Without React

The stylesheet and the attributes are all that is needed. To change the attributes from JavaScript there is a small helper that does not use React:

```ts
import { applyTheme } from '@ahmettkuurt/ui-kit-web';

applyTheme({ mode: 'dark' }); // on <html>
applyTheme({ brand: 'gold', shape: 'soft' }, document.querySelector('#promo'));
```

Importing from the package entry needs `react` to be installed. A project without React can set the attributes itself: `document.documentElement.setAttribute('data-theme', 'dark')`.

## 11. TypeScript and browsers

- TypeScript needs to know what a `.css` import is. Vite and Next.js projects already do. With the bare compiler, add `declare module '*.css';` to a `.d.ts` file.
- Light and dark values use the CSS `light-dark()` function (Chrome and Edge 123, Firefox 120, Safari 17.5 and later). For older browsers the stylesheet contains the same colors in a form they understand.

## 12. Updating the kit

The package lives in the `web` folder of the UI Kit repository, next to the React Native package.

- Colors, brands, radius, spacing and icons are shared with the React Native package: change them in `../src/tokens` and `../src/icons`. The web-only values are in `src/tokens.ts`, `src/typography.ts` and `src/effects.ts`.
- `npm run build` copies the shared sources into `src/shared`, compiles to `dist` and writes the stylesheets. It stops if a variable is used that the stylesheet does not declare.
- `node tools/build-css.mjs --figma-lines` prints one line per Figma variable (collection, name, code syntax, value of each mode) to compare with the Figma file.
- `npm run fonts` converts the fonts in `../assets/fonts` to WOFF2. Only needed when a font file changes.

## License

MIT, see [LICENSE](LICENSE). Many icons come from the Lucide and Feather projects, and the fonts are under the SIL Open Font License; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
