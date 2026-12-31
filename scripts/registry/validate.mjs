import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REGISTRY_DIR = join(ROOT, 'registry');
const SAFE_PATH = /^(?!\/)(?![A-Za-z]:)(?!.*\\)(?!.*(?:^|\/)\.\.(?:\/|$))[A-Za-z0-9._@/-]+$/;
const ALLOWED_CATEGORIES = new Set(['foundational', 'interactive', 'advanced']);
const ALLOWED_BEM = /^ui-[a-z0-9-]+(?:__[a-z0-9-]+)?(?:--[a-z0-9-]+)?$/;

const errors = [];
const entries = readdirSync(REGISTRY_DIR, { withFileTypes: true })
  .filter(
    (e) =>
      e.isDirectory() && e.name !== 'schemas' && e.name !== 'manifests' && e.name !== 'generated',
  )
  .sort((a, b) => a.name.localeCompare(b.name));

if (entries.length === 0) {
  errors.push('no component entries found in registry/');
}

for (const entry of entries) {
  const dir = join(REGISTRY_DIR, entry.name);
  const metaPath = join(dir, 'metadata.json');
  if (!existsSync(metaPath)) {
    errors.push(`registry/${entry.name}: missing metadata.json`);
    continue;
  }

  let meta;
  try {
    meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  } catch (err) {
    errors.push(`registry/${entry.name}/metadata.json: invalid JSON (${err.message})`);
    continue;
  }

  if (meta.name !== entry.name) {
    errors.push(`registry/${entry.name}: metadata.name '${meta.name}' does not match directory`);
  }
  if (!ALLOWED_CATEGORIES.has(meta.category)) {
    errors.push(`registry/${entry.name}: invalid category '${meta.category}'`);
  }
  if (meta.license !== 'Apache-2.0') {
    errors.push(`registry/${entry.name}: expected Apache-2.0 license`);
  }
  if (!meta.attribution?.source || !meta.attribution?.license) {
    errors.push(`registry/${entry.name}: missing attribution.source or attribution.license`);
  }
  if (!meta.bemBlock || !ALLOWED_BEM.test(meta.bemBlock)) {
    errors.push(`registry/${entry.name}: bemBlock must follow .ui-* BEM convention`);
  }

  for (const rel of [meta.styles?.scss, meta.styles?.css]) {
    if (!rel || !SAFE_PATH.test(rel) || !existsSync(join(ROOT, rel))) {
      errors.push(`registry/${entry.name}: missing or unsafe style path '${rel}'`);
    }
  }

  const scssText = readFileSync(join(ROOT, meta.styles.scss), 'utf8');
  if (scssText.includes('@apply ')) {
    errors.push(`registry/${entry.name}: SCSS must not depend on Tailwind @apply`);
  }

  const reactTs = meta.frameworks?.react?.ts;
  const reactJs = meta.frameworks?.react?.js;
  if (!reactTs || !existsSync(join(ROOT, reactTs))) {
    errors.push(`registry/${entry.name}: missing React TS source '${reactTs}'`);
  }
  if (!reactJs || !existsSync(join(ROOT, reactJs))) {
    errors.push(`registry/${entry.name}: missing React JS source '${reactJs}'`);
  } else {
    // Parse generated JSX as plain JS to guarantee no TypeScript annotations leaked through.
    const jsText = readFileSync(join(ROOT, reactJs), 'utf8');
    const parsed = ts.transpileModule(jsText, {
      fileName: reactJs,
      reportDiagnostics: true,
      compilerOptions: {
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.Preserve,
      },
    });
    if (parsed.diagnostics && parsed.diagnostics.length > 0) {
      errors.push(`registry/${entry.name}: generated JSX has syntax diagnostics`);
    }
    if (/\binterface\s+\w+|\bexport\s+type\s+|:\s*React\./.test(jsText)) {
      errors.push(`registry/${entry.name}: generated JSX appears to retain TypeScript syntax`);
    }
  }
}

if (errors.length > 0) {
  console.error('Registry validation failed:');
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}

console.log(`Registry validation passed (${entries.length} component(s), SCSS/BEM & JSX clean).`);
