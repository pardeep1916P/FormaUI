import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REGISTRY_DIR = join(ROOT, 'registry');
const OUT_DIR = join(REGISTRY_DIR, 'generated');

function sha256(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex');
}

function listFiles(relDir) {
  const full = join(ROOT, relDir);
  if (!existsSync(full)) return [];
  return readdirSync(full)
    .filter((f) => !f.startsWith('.'))
    .sort()
    .map((f) => {
      const rel = `${relDir}/${f}`;
      return { path: rel, sha256: sha256(join(ROOT, rel)) };
    });
}

mkdirSync(OUT_DIR, { recursive: true });

const entries = readdirSync(REGISTRY_DIR, { withFileTypes: true })
  .filter(
    (e) =>
      e.isDirectory() && e.name !== 'schemas' && e.name !== 'manifests' && e.name !== 'generated',
  )
  .sort((a, b) => a.name.localeCompare(b.name));

const components = [];

for (const entry of entries) {
  const metaPath = join(REGISTRY_DIR, entry.name, 'metadata.json');
  if (!existsSync(metaPath)) continue;
  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));

  const reactTs = listFiles(`registry/${entry.name}/react/ts`);
  const reactJs = listFiles(`registry/${entry.name}/react/js`);
  const vueTs = listFiles(`registry/${entry.name}/vue/ts`);
  const vueJs = listFiles(`registry/${entry.name}/vue/js`);
  const styles = listFiles(`registry/${entry.name}/styles`);

  components.push({
    name: meta.name,
    title: meta.title,
    version: meta.version,
    category: meta.category,
    description: meta.description,
    bemBlock: meta.bemBlock,
    license: meta.license,
    attribution: meta.attribution,
    dependencies: meta.dependencies,
    registryDependencies: meta.registryDependencies,
    styles,
    frameworks: {
      react: {
        status: meta.frameworks.react?.status ?? 'planned',
        ts: reactTs,
        js: reactJs,
      },
      vue: {
        status: vueTs.length > 0 ? 'adapted-live' : (meta.frameworks.vue?.status ?? 'planned'),
        ts: vueTs,
        js: vueJs,
      },
      nextjs: { status: 'reuses-react', adapter: 'react' },
      nuxt: { status: vueTs.length > 0 ? 'reuses-vue' : 'planned', adapter: 'vue' },
      svelte: { status: meta.frameworks.svelte?.status ?? 'planned' },
      sveltekit: { status: 'reuses-svelte', adapter: 'svelte' },
      angular: { status: meta.frameworks.angular?.status ?? 'planned' },
      solid: { status: meta.frameworks.solid?.status ?? 'planned' },
    },
  });
}

const index = {
  schemaVersion: '1.0.0',
  registryVersion: '0.1.0',
  tokens: {
    css: 'packages/tokens/tokens.css',
    sha256: sha256(join(ROOT, 'packages/tokens/tokens.css')),
  },
  core: {
    cn: 'packages/core/src/cn.ts',
    sha256: sha256(join(ROOT, 'packages/core/src/cn.ts')),
  },
  styles: {
    bundle: 'packages/styles/css/formaui.css',
    sha256: sha256(join(ROOT, 'packages/styles/css/formaui.css')),
  },
  components,
};

writeFileSync(join(OUT_DIR, 'index.json'), `${JSON.stringify(index, null, 2)}\n`, 'utf8');
console.log(`Wrote registry/generated/index.json (${components.length} component(s)).`);
