// Rebuilds src/icons/paths.ts from the SVG files in assets/icons.
// Each file is one icon exported from the UI Kit Figma file ("Icon/<name>", 24 x 24, stroke only).
// Usage: npm run icons
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'assets', 'icons');
const names = readdirSync(dir).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort();
const problems = [];
const lines = [];

for (const name of names) {
  const file = `${name}.svg`;
  const svg = readFileSync(join(dir, file), 'utf8');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) problems.push(`${file}: name must be kebab-case`);
  if (!/viewBox="0 0 24 24"/.test(svg)) problems.push(`${file}: viewBox must be 0 0 24 24`);
  if (/<(circle|rect|line|polyline|polygon|ellipse|g |use|mask|clipPath)/.test(svg)) problems.push(`${file}: only <path> elements are supported (outline shapes in Figma first)`);
  if (/<path[^>]*\sfill="(?!none)/.test(svg)) problems.push(`${file}: filled paths are not supported, icons are stroke only`);
  const paths = [...svg.matchAll(/<path[^>]*?\sd="([^"]+)"/g)].map((m) => m[1].trim());
  if (paths.length === 0) problems.push(`${file}: no <path> found`);
  lines.push(`  '${name}': '${paths.join(' ')}',`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const out = [
  '// Generated from the UI Kit Figma file (Icons page). Do not edit by hand.',
  '// 24 x 24 grid, stroke only, stroke width 1.75, round caps and joins.',
  'export const iconPaths = {',
  ...lines,
  '} as const;',
  '',
  'export type IconName = keyof typeof iconPaths;',
  '',
  'export const iconNames = Object.keys(iconPaths) as IconName[];',
  '',
].join('\n');

writeFileSync(join(root, 'src', 'icons', 'paths.ts'), out);
console.log(`${names.length} icons written to src/icons/paths.ts`);
