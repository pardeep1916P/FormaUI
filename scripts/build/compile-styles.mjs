import { readdirSync, writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(join(ROOT, 'packages/styles/package.json'));
const sass = require('sass');

const TOKENS_CSS = join(ROOT, 'packages/tokens/tokens.css');
const STYLES_OUT = join(ROOT, 'packages/styles/css');
const REGISTRY_DIR = join(ROOT, 'registry');

mkdirSync(STYLES_OUT, { recursive: true });

function compileFile(inputPath) {
  return sass.compile(inputPath, {
    loadPaths: [join(ROOT, 'packages/styles/src/scss')],
    style: 'expanded',
    sourceMap: false,
  }).css;
}

const baseCss = compileFile(join(ROOT, 'packages/styles/src/scss/index.scss'));
const resetCss = compileFile(join(ROOT, 'packages/styles/src/scss/reset.scss'));

// Shared motion rules are authored once in index.scss and compiled with zero indentation, so each
// top-level block ends at the first "}" in column 0.
const keyframes = new Map(
  [...baseCss.matchAll(/^@keyframes ([\w-]+) \{\n[\s\S]*?^\}/gm)].map((m) => [m[1], m[0]]),
);
const reducedMotion = baseCss.match(
  /^@media \(prefers-reduced-motion: reduce\) \{\n[\s\S]*?^\}/m,
)?.[0];
if (keyframes.size === 0 || !reducedMotion) {
  throw new Error('index.scss must define the shared @keyframes and prefers-reduced-motion rule.');
}

/**
 * Component stylesheets are installed one by one (CLI, `./styles/<name>.css`), so each must carry
 * the keyframes it uses and the reduced-motion rule.
 */
function withMotion(name, css) {
  const used = new Set();
  for (const [, value] of css.matchAll(/^\s*animation(?:-name)?:([^;]+);/gm)) {
    for (const [ref] of value.replace(/var\([^)]*\)/g, '').matchAll(/\bui-[\w-]+/g)) used.add(ref);
  }
  const missing = [...used].filter((ref) => !keyframes.has(ref));
  if (missing.length > 0) {
    throw new Error(`${name}.scss uses undefined keyframes: ${missing.join(', ')}`);
  }
  const blocks = [...used].sort().map((ref) => keyframes.get(ref));
  if (used.size > 0 || /^\s*transition/m.test(css)) blocks.push(reducedMotion);
  return [css, ...blocks].join('\n\n');
}

const componentChunks = [];
if (existsSync(REGISTRY_DIR)) {
  const entries = readdirSync(REGISTRY_DIR, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        entry.name !== 'schemas' &&
        entry.name !== 'manifests' &&
        entry.name !== 'generated',
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const scssPath = join(REGISTRY_DIR, entry.name, 'styles', `${entry.name}.scss`);
    if (!existsSync(scssPath)) continue;
    const css = compileFile(scssPath);
    const outCssPath = join(REGISTRY_DIR, entry.name, 'styles', `${entry.name}.css`);
    writeFileSync(outCssPath, `${withMotion(entry.name, css)}\n`, 'utf8');
    componentChunks.push(`/* Component: ${entry.name} */\n${css}`);
    console.log(`Compiled ${entry.name}.scss -> ${entry.name}.css`);
  }
}

const tokensCss = readFileSync(TOKENS_CSS, 'utf8');
const componentsCss = [baseCss, ...componentChunks].join('\n\n');
const bundleCss = [tokensCss, componentsCss].filter(Boolean).join('\n\n');

writeFileSync(join(STYLES_OUT, 'reset.css'), `${resetCss}\n`, 'utf8');
writeFileSync(join(STYLES_OUT, 'components.css'), `${componentsCss}\n`, 'utf8');
writeFileSync(join(STYLES_OUT, 'formaui.css'), `${bundleCss}\n`, 'utf8');

console.log(
  `Wrote packages/styles/css/{formaui,components,reset}.css (${componentChunks.length} component stylesheet(s)).`,
);
