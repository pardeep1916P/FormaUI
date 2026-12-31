import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

function row(label, fullPath) {
  if (!existsSync(fullPath)) return;
  const buf = readFileSync(fullPath);
  const gz = gzipSync(buf).length;
  console.log(
    `${label.padEnd(38)} raw: ${String(buf.length).padStart(7)} B   gzip: ${String(gz).padStart(6)} B`,
  );
}

console.log('=== CSS Distribution Bundles ===');
row('packages/tokens/tokens.css', join(ROOT, 'packages/tokens/tokens.css'));
row('packages/styles/css/reset.css', join(ROOT, 'packages/styles/css/reset.css'));
row('packages/styles/css/components.css', join(ROOT, 'packages/styles/css/components.css'));
row('packages/styles/css/formaui.css', join(ROOT, 'packages/styles/css/formaui.css'));

console.log('\n=== @formaui/react Component Entries ===');
const reactDist = join(ROOT, 'packages/react/dist');
if (existsSync(reactDist)) {
  for (const name of readdirSync(reactDist).sort()) {
    const p = join(reactDist, name, 'index.js');
    if (existsSync(p)) row(`@formaui/react/${name}`, p);
  }
}

console.log('\n=== @formaui/vue Component Entries ===');
const vueDist = join(ROOT, 'packages/vue/dist');
if (existsSync(vueDist)) {
  for (const name of readdirSync(vueDist).sort()) {
    const dir = join(vueDist, name);
    if (!existsSync(join(dir, 'index.js'))) continue;
    const files = readdirSync(dir).filter((f) => f.endsWith('.vue'));
    const total = files.reduce((sum, f) => sum + readFileSync(join(dir, f)).length, 0);
    const gz = files.reduce((sum, f) => sum + gzipSync(readFileSync(join(dir, f))).length, 0);
    console.log(
      `@formaui/vue/${name}`.padEnd(38) +
        ` raw: ${String(total).padStart(7)} B   gzip: ${String(gz).padStart(6)} B`,
    );
  }
}
