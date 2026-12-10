// Builds the package: shared sources, ES module and CommonJS output with type declarations, stylesheets.
import { execFileSync } from 'node:child_process';
import { rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const node = (script) => execFileSync(process.execPath, [join(root, script)], { cwd: root, stdio: 'inherit' });
const tsc = (project) =>
  execFileSync(process.execPath, [join(root, 'node_modules', 'typescript', 'bin', 'tsc'), '-p', project], { cwd: root, stdio: 'inherit' });

node('tools/sync.mjs');
rmSync(join(root, 'dist'), { recursive: true, force: true });
tsc('tsconfig.esm.json');
tsc('tsconfig.cjs.json');
// Tells Node which module system each folder uses.
writeFileSync(join(root, 'dist', 'esm', 'package.json'), '{ "type": "module" }\n');
writeFileSync(join(root, 'dist', 'cjs', 'package.json'), '{ "type": "commonjs" }\n');
node('tools/build-css.mjs');
