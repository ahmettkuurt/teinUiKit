// Writes the stylesheets in dist/ from the compiled token modules in dist/esm.
// Variable names are the "Web" code syntax of the variables in the UI Kit Figma library.
//
//   node tools/build-css.mjs                 write dist/*.css
//   node tools/build-css.mjs --figma-lines   print one line per Figma variable (collection|name|syntax|values),
//                                            for comparing the tokens with the Figma file
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (file) => import(pathToFileURL(join(root, 'dist', 'esm', file)).href);

const { primitives } = await load('shared/primitives.js');
const { brands } = await load('shared/brands.js');
const { SEMANTIC } = await load('shared/colors.js');
const { shapes } = await load('shared/scale.js');
const { space, size, layout, breakpoints, motion, fontFamily, fontWeight } = await load('tokens.js');
const { textStyles } = await load('typography.js');
const { blur } = await load('effects.js');
const { vars, derived, kebab } = await load('vars.js');

const px = (n) => `${n}px`;
const brandNames = Object.keys(brands);
const shapeNames = Object.keys(shapes);
const DARK = 0;
const LIGHT = 1;

// ---------------------------------------------------------------------------------------------
// 1. One entry per Figma variable.
//    figma: the value of each mode as Figma stores it (a color, a number, or @collection:name for an alias)
//    css:   the value of each mode as it is written to the stylesheet
// ---------------------------------------------------------------------------------------------
const tokens = [];
const add = (collection, name, prefix, figma, css) =>
  tokens.push({ collection, name, variable: `${prefix}${name.replace(/\//g, '-')}`, figma: figma.map(String), css: css.map(String) });

for (const [scale, steps] of Object.entries(primitives)) {
  for (const [step, color] of Object.entries(steps)) add('primitive', `${scale}/${step}`, '', [color], [color]);
}

for (const step of Object.keys(brands.cyan.brand)) {
  const values = brandNames.map((brand) => brands[brand].brand[step]);
  add('brand', `brand/${step}`, '', values, values);
}
add('brand', 'brand/glow', '', brandNames.map((b) => brands[b].glow), brandNames.map((b) => brands[b].glow));
const neutralScaleOf = (brand) => {
  const scale = Object.keys(primitives).find((name) => primitives[name] === brands[brand].neutral);
  if (!scale) throw new Error(`The neutral scale of brand "${brand}" is not a primitive scale.`);
  return scale;
};
for (const step of Object.keys(brands.cyan.neutral)) {
  const scales = brandNames.map(neutralScaleOf);
  add('brand', `neutral/${step}`, 'brand-', scales.map((s) => `@primitive:${s}/${step}`), scales.map((s) => `var(--${s}-${step})`));
}
add('brand', 'neutral/glass-dark', 'brand-', brandNames.map((b) => brands[b].glassDark), brandNames.map((b) => brands[b].glassDark));

// A reference in the semantic table: "#hex", "glass", "n.950" (neutral of the brand), "b.400" (accent of the brand), "green.600" (primitive).
const semanticRef = (ref) => {
  if (ref.startsWith('#')) return { figma: ref, css: ref };
  if (ref === 'glass') return { figma: '@brand:neutral/glass-dark', css: 'var(--brand-neutral-glass-dark)' };
  const [scale, step] = ref.split('.');
  if (scale === 'n') return { figma: `@brand:neutral/${step}`, css: `var(--brand-neutral-${step})` };
  if (scale === 'b') return { figma: `@brand:brand/${step}`, css: `var(--brand-${step})` };
  return { figma: `@primitive:${scale}/${step}`, css: `var(--${scale}-${step})` };
};
for (const [group, entries] of Object.entries(SEMANTIC)) {
  for (const [name, modes] of Object.entries(entries)) {
    const refs = modes.map(semanticRef);
    add('color', `${group}/${kebab(name)}`, 'color-', refs.map((r) => r.figma), refs.map((r) => r.css));
  }
}

for (const key of Object.keys(shapes.rounded)) {
  add('shape', `radius/${key}`, '', shapeNames.map((s) => shapes[s][key]), shapeNames.map((s) => px(shapes[s][key])));
}

for (const [key, value] of Object.entries(space)) add('size', `space/${key}`, '', [value], [px(value)]);
for (const [key, value] of Object.entries(size.control)) add('size', `size/control/${key}`, '', [value], [px(value)]);
add('size', 'size/touch/min', '', [size.touchMin], [px(size.touchMin)]);
for (const [key, value] of Object.entries(size.icon)) add('size', `size/icon/${key}`, '', [value], [px(value)]);
for (const [key, value] of Object.entries(layout)) add('size', `layout/${kebab(key)}`, '', [value], [px(value)]);
for (const [key, value] of Object.entries(breakpoints)) add('size', `breakpoint/${key}`, '', [value], [px(value)]);
for (const [key, value] of Object.entries(size.stroke)) add('size', `stroke/${key}`, '', [value], [px(value)]);

const FIGMA_DURATIONS = ['instant', 'fast', 'base', 'slow', 'slower'];
for (const key of FIGMA_DURATIONS) add('motion', `duration/${key}`, '', [motion.duration[key]], [`${motion.duration[key]}ms`]);
for (const key of ['standard', 'decelerate', 'accelerate']) add('motion', `easing/${key}`, '', [motion.easing[key]], [motion.easing[key]]);
const { mass, stiffness, damping } = motion.spring;
add('motion', 'easing/spring', '', [`spring(${mass}, ${stiffness}, ${damping}, 0)`], [motion.easing.spring]);

const firstFamily = (stack) => stack.split(',')[0].replace(/"/g, '').trim();
for (const [key, stack] of Object.entries(fontFamily)) add('typography', `font/family/${key}`, '', [firstFamily(stack)], [stack]);
for (const [key, weight] of Object.entries(fontWeight)) add('typography', `font/weight/${key}`, '', [weight], [weight]);

const figmaLine = (t) => `${t.collection}|${t.name}|var(--${t.variable})|${t.figma.join(',')}`;

if (process.argv.includes('--figma-lines')) {
  console.log(tokens.map(figmaLine).join('\n'));
  process.exit(0);
}

// ---------------------------------------------------------------------------------------------
// 2. Stylesheets
// ---------------------------------------------------------------------------------------------
const decl = (name, value) => `  --${name}: ${value};`;
const rule = (selector, lines, indent = '') => `${indent}${selector} {\n${lines.map((l) => indent + l).join('\n')}\n${indent}}`;
const of = (collection) => tokens.filter((t) => t.collection === collection);

const semantic = of('color');
// Variables built from other variables: shadows, focus ring, gradients.
const derivedLines = [
  ...Object.entries(derived.shadows).map(([key, value]) => decl(`shadow-${kebab(key)}`, value)),
  decl('focus-ring', derived.focusRing),
  ...Object.entries(derived.gradients).map(([key, value]) => decl(`gradient-${kebab(key)}`, value)),
];

const rootLines = [
  '  color-scheme: light dark;',
  '',
  '  /* primitive */',
  ...of('primitive').map((t) => decl(t.variable, t.css[0])),
  '',
  '  /* size */',
  ...of('size').map((t) => decl(t.variable, t.css[0])),
  '',
  '  /* motion */',
  ...of('motion').map((t) => decl(t.variable, t.css[0])),
  decl('duration-spring', `${motion.duration.spring}ms`),
  '',
  '  /* typography */',
  ...of('typography').map((t) => decl(t.variable, t.css[0])),
  '',
  '  /* effects */',
  decl('blur-overlay', px(blur.overlay)),
];

const brandRules = brandNames.map((brand, index) =>
  rule(index === 0 ? `:root,\n[data-brand="${brand}"]` : `[data-brand="${brand}"]`, of('brand').map((t) => decl(t.variable, t.css[index]))),
);

const shapeRules = shapeNames.map((shape, index) =>
  rule(index === 0 ? `:root,\n[data-shape="${shape}"]` : `[data-shape="${shape}"]`, of('shape').map((t) => decl(t.variable, t.css[index]))),
);

const themed = (t) => (t.css[DARK] === t.css[LIGHT] ? t.css[DARK] : `light-dark(${t.css[LIGHT]}, ${t.css[DARK]})`);
// Declared again on every element that carries a brand or a theme, so the values are worked out there
// from that element's own brand. (A build tool may also rewrite light-dark() into a form that needs this.)
const SCOPES = ':root,\n[data-brand],\n[data-theme]';
const semanticRule = rule(SCOPES, [...semantic.map((t) => decl(t.variable, themed(t))), '', ...derivedLines]);

// Browsers without light-dark() (before 2024). Each theme scope sets two switches: the active one is
// "initial", so var(--kit-light, value) falls back to its value, and the other one is empty, so it adds nothing.
// The switches are inherited, which makes every element follow the nearest data-theme above it.
const on = (active) => ['  --kit-light: ' + (active === LIGHT ? 'initial' : '') + ';', '  --kit-dark: ' + (active === DARK ? 'initial' : '') + ';'];
const switched = (t) => (t.css[DARK] === t.css[LIGHT] ? t.css[DARK] : `var(--kit-light, ${t.css[LIGHT]}) var(--kit-dark, ${t.css[DARK]})`);
const fallback = [
  rule(':root,\n  [data-theme="system"]', on(DARK), '  '),
  `  @media (prefers-color-scheme: light) {\n${rule(':root,\n    [data-theme="system"]', on(LIGHT), '    ')}\n  }`,
  rule('[data-theme="dark"]', on(DARK), '  '),
  rule('[data-theme="light"]', on(LIGHT), '  '),
  rule(SCOPES.replace(/\n/g, '\n  '), semantic.map((t) => decl(t.variable, switched(t))), '  '),
];

const tokensCss = [
  '/* Tokens: every variable of the kit. No fonts, no element styles. */',
  rule(':root', rootLines),
  '/* Brand: data-brand on <html> or on any element. */',
  ...brandRules,
  '/* Shape: data-shape on <html> or on any element. */',
  ...shapeRules,
  '/* Theme: data-theme on <html> or on any element. Without it the visitor\'s OS setting decides. */',
  '[data-theme="system"] {\n  color-scheme: light dark;\n}',
  '[data-theme="dark"] {\n  color-scheme: dark;\n}',
  '[data-theme="light"] {\n  color-scheme: light;\n}',
  '/* Semantic colors, shadows and gradients. light-dark(light, dark) follows the theme of the place where the variable is used. */',
  semanticRule,
  `@supports not (color: light-dark(#000, #fff)) {\n${fallback.join('\n')}\n}`,
].join('\n\n');

const FONT_FILES = [
  ['Plus Jakarta Sans', 400, 'PlusJakartaSans-Regular'],
  ['Plus Jakarta Sans', 500, 'PlusJakartaSans-Medium'],
  ['Plus Jakarta Sans', 600, 'PlusJakartaSans-SemiBold'],
  ['Plus Jakarta Sans', 700, 'PlusJakartaSans-Bold'],
  ['JetBrains Mono', 400, 'JetBrainsMono-Regular'],
];
const fontsCss = [
  '/* Fonts: Plus Jakarta Sans and JetBrains Mono, shipped with the package. A file is only downloaded when it is used. */',
  ...FONT_FILES.map(
    ([family, weight, file]) =>
      `@font-face {\n  font-family: "${family}";\n  font-style: normal;\n  font-weight: ${weight};\n  font-display: swap;\n  src: url("../fonts/${file}.woff2") format("woff2");\n}`,
  ),
].join('\n\n');

const baseCss = [
  '/* Page defaults. :where() keeps the specificity at zero, so any rule of the app wins over them. */',
  ':where(body) {\n  background-color: var(--color-bg-page);\n  color: var(--color-text-primary);\n  font-family: var(--font-family-body);\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}',
  ':where([data-theme], [data-brand]) {\n  color: var(--color-text-primary);\n}',
].join('\n\n');

const typographyCss = [
  '/* Text styles: Figma "Web/Heading/H2" is .text-h2, "Web/Body/M/Semibold" is .text-body-m-semibold. */',
  ...Object.entries(textStyles).map(([key, s]) => {
    const name = `.text-${kebab(key)}`;
    const selector = s.figma.endsWith('/Regular') && /^body/.test(key) ? `${name},\n${name}-regular` : name;
    const lines = [
      `  font-family: var(--font-family-${s.family});`,
      `  font-weight: var(--font-weight-${s.weight});`,
      `  font-size: ${s.size / 16}rem;`,
      `  line-height: ${s.lineHeight / 16}rem;`,
    ];
    if (s.tracking !== 0) lines.push(`  letter-spacing: ${s.tracking / 100}em;`);
    if (s.uppercase) lines.push('  text-transform: uppercase;');
    return rule(selector, lines);
  }),
].join('\n\n');

// ---------------------------------------------------------------------------------------------
// 3. Checks, then write
// ---------------------------------------------------------------------------------------------
const all = [fontsCss, tokensCss, baseCss, typographyCss].join('\n\n');
const declared = new Set([...all.matchAll(/^\s*--([a-z0-9-]+):/gm)].map((m) => m[1]));
const collect = (value, out) => {
  if (typeof value === 'string') for (const m of value.matchAll(/var\(--([a-z0-9-]+)\)/g)) out.add(m[1]);
  else if (value && typeof value === 'object') for (const v of Object.values(value)) collect(v, out);
  return out;
};
const used = collect(vars, new Set([...all.matchAll(/var\(--([a-z0-9-]+)\)/g)].map((m) => m[1])));
const missing = [...used].filter((name) => !declared.has(name));
if (missing.length) throw new Error(`Variables used but never declared: ${missing.join(', ')}`);
const names = tokens.map((t) => t.variable);
const duplicate = names.find((name, index) => names.indexOf(name) !== index);
if (duplicate) throw new Error(`Variable declared twice: --${duplicate}`);

const banner = '/* @ahmettkuurt/ui-kit-web. Generated by tools/build-css.mjs, do not edit by hand. */';
const out = join(root, 'dist');
mkdirSync(out, { recursive: true });
const write = (file, parts) => writeFileSync(join(out, file), `${[banner, ...parts].join('\n\n')}\n`);
write('tokens.css', [tokensCss]);
write('fonts.css', [fontsCss]);
write('typography.css', [typographyCss]);
write('styles.css', [fontsCss, tokensCss, baseCss, typographyCss]);
console.log(`css: ${tokens.length} Figma variables, ${declared.size} CSS variables, ${Object.keys(textStyles).length} text styles`);
