import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import prettier from 'prettier';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const REGISTRY_DIR = join(ROOT, 'registry');

const entries = readdirSync(REGISTRY_DIR, { withFileTypes: true })
  .filter(
    (e) =>
      e.isDirectory() && e.name !== 'schemas' && e.name !== 'manifests' && e.name !== 'generated',
  )
  .sort((a, b) => a.name.localeCompare(b.name));

let generated = 0;

for (const entry of entries) {
  const tsDir = join(REGISTRY_DIR, entry.name, 'react', 'ts');
  if (!existsSync(tsDir)) continue;
  const jsDir = join(REGISTRY_DIR, entry.name, 'react', 'js');
  mkdirSync(jsDir, { recursive: true });

  for (const file of readdirSync(tsDir).filter((f) => f.endsWith('.tsx'))) {
    const source = readFileSync(join(tsDir, file), 'utf8');
    // Rewrite inter-component TS path references to JS path references for standalone JSX validity.
    const adaptedSource = source.replaceAll('/react/ts/', '/react/js/');
    const result = ts.transpileModule(adaptedSource, {
      fileName: file,
      compilerOptions: {
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.ESNext,
        jsx: ts.JsxEmit.Preserve,
        removeComments: false,
        newLine: ts.NewLineKind.LineFeed,
      },
    });
    const outName = file.replace(/\.tsx$/, '.jsx');
    const formatted = await prettier.format(result.outputText, {
      parser: 'babel',
      singleQuote: true,
      trailingComma: 'all',
      printWidth: 100,
    });
    writeFileSync(join(jsDir, outName), formatted, 'utf8');
    generated += 1;
    console.log(`Generated registry/${entry.name}/react/js/${outName}`);
  }
}

console.log(`Generated ${generated} valid JSX component file(s) from canonical TSX source.`);
