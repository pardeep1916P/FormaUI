import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REGISTRY_DIR = join(ROOT, 'registry');
const REACT_PKG = join(ROOT, 'packages/react');
const VUE_PKG = join(ROOT, 'packages/vue');

const components = readdirSync(REGISTRY_DIR, { withFileTypes: true })
  .filter(
    (e) =>
      e.isDirectory() && e.name !== 'schemas' && e.name !== 'manifests' && e.name !== 'generated',
  )
  .map((e) => e.name)
  .sort();

// ─── Build @formaui/react (thin build shell derived from registry/) ───
rmSync(join(REACT_PKG, 'dist'), { recursive: true, force: true });
mkdirSync(join(REACT_PKG, 'dist/styles'), { recursive: true });

// Compile zero-dependency cn helper
const cnTs = readFileSync(join(ROOT, 'packages/core/src/cn.ts'), 'utf8');
const cnJs = ts.transpileModule(cnTs, {
  fileName: 'cn.ts',
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
  },
}).outputText;
writeFileSync(join(REACT_PKG, 'dist/cn.js'), cnJs, 'utf8');
writeFileSync(
  join(REACT_PKG, 'dist/cn.d.ts'),
  'export type ClassValue = string | number | boolean | null | undefined | ClassValue[];\nexport declare function cn(...inputs: ClassValue[]): string;\n',
  'utf8',
);

const reactExports = {
  '.': {
    types: './dist/index.d.ts',
    import: './dist/index.js',
  },
  './styles/tokens.css': './dist/styles/tokens.css',
  './styles/formaui.css': './dist/styles/formaui.css',
  './package.json': './package.json',
};

const reactBarrel = [];
const reactBarrelDts = [];

for (const name of components) {
  const srcPath = join(REGISTRY_DIR, name, 'react/ts', `${name}.tsx`);
  if (!existsSync(srcPath)) continue;
  const raw = readFileSync(srcPath, 'utf8');
  const rewritten = raw
    .replaceAll("from '@formaui/core'", "from '../cn.js'")
    .replaceAll("from '../../../button/react/ts/button'", "from '../button/index.js'");

  const compiled = ts.transpileModule(rewritten, {
    fileName: `${name}.tsx`,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
      removeComments: false,
    },
  }).outputText;

  // Ensure 'use client' stays as the very first directive when present in source.
  const finalJs =
    raw.trimStart().startsWith("'use client'") && !compiled.trimStart().startsWith("'use client'")
      ? `'use client';\n${compiled}`
      : compiled;

  const outDir = join(REACT_PKG, 'dist', name);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.js'), finalJs, 'utf8');
  writeFileSync(join(outDir, 'index.d.ts'), `export * from './source.js';\n`, 'utf8');
  writeFileSync(
    join(outDir, 'source.d.ts'),
    `// Minimal declaration stub — run full tsc emit when publishing.\nexport {};\n`,
    'utf8',
  );
  // Emit real .d.ts declarations for every React component using the TypeScript program compiler.
  const dtsFiles = new Map();
  const host = ts.createCompilerHost({
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    declaration: true,
    emitDeclarationOnly: true,
    skipLibCheck: true,
    strict: false,
  });
  const origGetSource = host.getSourceFile.bind(host);
  host.getSourceFile = (f, l) =>
    f === srcPath ? ts.createSourceFile(f, rewritten, l) : origGetSource(f, l);
  host.writeFile = (f, data) => {
    dtsFiles.set(f, data);
  };
  const prog = ts.createProgram(
    [srcPath],
    host.compilerOptions ?? {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.ReactJSX,
      declaration: true,
      emitDeclarationOnly: true,
      skipLibCheck: true,
    },
    host,
  );
  prog.emit();
  const emitted = [...dtsFiles.values()][0];
  if (emitted) {
    writeFileSync(join(outDir, 'index.d.ts'), emitted, 'utf8');
    rmSync(join(outDir, 'source.d.ts'), { force: true });
  }

  reactExports[`./${name}`] = {
    types: `./dist/${name}/index.d.ts`,
    import: `./dist/${name}/index.js`,
  };
  reactExports[`./styles/${name}.css`] = `./dist/styles/${name}.css`;
  copyFileSync(
    join(REGISTRY_DIR, name, 'styles', `${name}.css`),
    join(REACT_PKG, 'dist/styles', `${name}.css`),
  );
  reactBarrel.push(`export * from './${name}/index.js';`);
  reactBarrelDts.push(`export * from './${name}/index.js';`);
}

copyFileSync(join(ROOT, 'packages/tokens/tokens.css'), join(REACT_PKG, 'dist/styles/tokens.css'));
copyFileSync(
  join(ROOT, 'packages/styles/css/formaui.css'),
  join(REACT_PKG, 'dist/styles/formaui.css'),
);
copyFileSync(join(ROOT, 'LICENSE'), join(REACT_PKG, 'LICENSE'));
copyFileSync(join(ROOT, 'THIRD_PARTY_NOTICES.md'), join(REACT_PKG, 'THIRD_PARTY_NOTICES.md'));
writeFileSync(join(REACT_PKG, 'dist/index.js'), `${reactBarrel.join('\n')}\n`, 'utf8');
writeFileSync(join(REACT_PKG, 'dist/index.d.ts'), `${reactBarrelDts.join('\n')}\n`, 'utf8');

writeFileSync(
  join(REACT_PKG, 'package.json'),
  `${JSON.stringify(
    {
      name: '@formaui/react',
      version: '0.1.0',
      private: true,
      license: 'Apache-2.0',
      type: 'module',
      sideEffects: ['*.css'],
      files: ['dist', 'LICENSE', 'THIRD_PARTY_NOTICES.md'],
      exports: reactExports,
      peerDependencies: {
        react: '>=18.0.0',
        'react-dom': '>=18.0.0',
        'radix-ui': '>=1.0.0',
        'lucide-react': '>=0.400.0',
      },
    },
    null,
    2,
  )}\n`,
  'utf8',
);

// ─── Build @formaui/vue (thin SFC package derived from registry/) ───
rmSync(join(VUE_PKG, 'dist'), { recursive: true, force: true });
mkdirSync(join(VUE_PKG, 'dist/styles'), { recursive: true });
writeFileSync(join(VUE_PKG, 'dist/cn.js'), cnJs, 'utf8');

const vueExports = {
  '.': './dist/index.js',
  './styles/tokens.css': './dist/styles/tokens.css',
  './styles/formaui.css': './dist/styles/formaui.css',
  './package.json': './package.json',
};
const vueBarrel = [];

for (const name of components) {
  const vueTsDir = join(REGISTRY_DIR, name, 'vue/ts');
  if (!existsSync(vueTsDir)) continue;
  const outDir = join(VUE_PKG, 'dist', name);
  mkdirSync(outDir, { recursive: true });

  const sfcFiles = readdirSync(vueTsDir)
    .filter((f) => f.endsWith('.vue'))
    .sort();
  const entryExports = [];
  for (const f of sfcFiles) {
    const content = readFileSync(join(vueTsDir, f), 'utf8').replaceAll(
      "from '@formaui/core'",
      "from '../cn.js'",
    );
    writeFileSync(join(outDir, f), content, 'utf8');
    const sym = f.replace(/\.vue$/, '');
    entryExports.push(`export { default as ${sym} } from './${f}';`);
    vueBarrel.push(`export { default as ${sym} } from './${name}/${f}';`);
  }
  writeFileSync(join(outDir, 'index.js'), `${entryExports.join('\n')}\n`, 'utf8');
  vueExports[`./${name}`] = `./dist/${name}/index.js`;
  vueExports[`./styles/${name}.css`] = `./dist/styles/${name}.css`;
  copyFileSync(
    join(REGISTRY_DIR, name, 'styles', `${name}.css`),
    join(VUE_PKG, 'dist/styles', `${name}.css`),
  );
}

copyFileSync(join(ROOT, 'packages/tokens/tokens.css'), join(VUE_PKG, 'dist/styles/tokens.css'));
copyFileSync(
  join(ROOT, 'packages/styles/css/formaui.css'),
  join(VUE_PKG, 'dist/styles/formaui.css'),
);
copyFileSync(join(ROOT, 'LICENSE'), join(VUE_PKG, 'LICENSE'));
copyFileSync(join(ROOT, 'THIRD_PARTY_NOTICES.md'), join(VUE_PKG, 'THIRD_PARTY_NOTICES.md'));
writeFileSync(join(VUE_PKG, 'dist/index.js'), `${vueBarrel.join('\n')}\n`, 'utf8');

writeFileSync(
  join(VUE_PKG, 'package.json'),
  `${JSON.stringify(
    {
      name: '@formaui/vue',
      version: '0.1.0',
      private: true,
      license: 'Apache-2.0',
      type: 'module',
      sideEffects: ['*.css'],
      files: ['dist', 'LICENSE', 'THIRD_PARTY_NOTICES.md'],
      exports: vueExports,
      peerDependencies: {
        vue: '>=3.5.0',
      },
    },
    null,
    2,
  )}\n`,
  'utf8',
);

console.log(`Built @formaui/react and @formaui/vue (${components.length} components each).`);
