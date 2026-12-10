// Converts the kit fonts (../assets/fonts/*.ttf, shared with the React Native package) to WOFF2 in fonts/.
// Only needed when a font file changes: npm run fonts
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import wawoff2 from 'wawoff2';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const from = join(root, '..', 'assets', 'fonts');
const to = join(root, 'fonts');

mkdirSync(to, { recursive: true });
for (const file of readdirSync(from).filter((name) => name.endsWith('.ttf')).sort()) {
  const ttf = readFileSync(join(from, file));
  const woff2 = Buffer.from(await wawoff2.compress(ttf));
  const round = Buffer.from(await wawoff2.decompress(woff2));
  if (round.length === 0) throw new Error(`${file}: the converted font cannot be read back`);
  writeFileSync(join(to, file.replace(/\.ttf$/, '.woff2')), woff2);
  console.log(`${file}: ${ttf.length} -> ${woff2.length} bytes`);
}
// The license texts travel with the font files.
const licenses = join(root, '..', 'assets', 'font-licenses');
for (const file of readdirSync(licenses).sort()) {
  copyFileSync(join(licenses, file), join(to, file));
  console.log(`${file}: copied`);
}
