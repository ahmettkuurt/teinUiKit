// Copies the token and icon sources shared with the React Native package (../src) into src/shared,
// so both packages are built from the same values. Runs as the first step of "npm run build".
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = join(root, '..', 'src');
const to = join(root, 'src', 'shared');

const files = {
  'tokens/primitives.ts': 'primitives.ts',
  'tokens/brands.ts': 'brands.ts',
  'tokens/colors.ts': 'colors.ts',
  'tokens/scale.ts': 'scale.ts',
  'icons/paths.ts': 'paths.ts',
};

if (!existsSync(from)) {
  console.log('sync: ../src not found, keeping src/shared as it is');
  process.exit(0);
}

mkdirSync(to, { recursive: true });
for (const [source, target] of Object.entries(files)) {
  let text = readFileSync(join(from, source), 'utf8');
  // Relative imports need a file extension in an ES module build.
  text = text.replace(/from '(\.\/[^']+)'/g, "from '$1.js'");
  if (target === 'colors.ts') {
    if (!text.includes('\nconst SEMANTIC = {')) throw new Error('sync: SEMANTIC not found in colors.ts');
    // The stylesheet generator needs the token table itself, not only the resolved values.
    text = text.replace('\nconst SEMANTIC = {', '\nexport const SEMANTIC = {');
  }
  writeFileSync(join(to, target), `// Copied from ../src/${source} by tools/sync.mjs. Do not edit here.\n${text}`);
}
console.log(`sync: ${Object.keys(files).length} files copied to src/shared`);
