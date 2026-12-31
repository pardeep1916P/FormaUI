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
    writeFileSync(outCssPath, `${css}\n`, 'utf8');
    componentChunks.push(`/* Component: ${entry.name} */\n${css}`);
    console.log(`Compiled ${entry.name}.scss -> ${entry.name}.css`);
  }
}

const tokensCss = readFileSync(TOKENS_CSS, 'utf8');
const componentsCss = componentChunks.join('\n\n');
const bundleCss = [tokensCss, baseCss, componentsCss].filter(Boolean).join('\n\n');

writeFileSync(join(STYLES_OUT, 'reset.css'), `${resetCss}\n`, 'utf8');
writeFileSync(join(STYLES_OUT, 'components.css'), `${componentsCss}\n`, 'utf8');
writeFileSync(join(STYLES_OUT, 'formaui.css'), `${bundleCss}\n`, 'utf8');

console.log(
  `Wrote packages/styles/css/{formaui,components,reset}.css (${componentChunks.length} component stylesheet(s)).`,
);
