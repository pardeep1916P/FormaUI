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

let reactGenerated = 0;
let vueGenerated = 0;

function stripTs(source, fileName) {
  return ts.transpileModule(source, {
    fileName,
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.Preserve,
      removeComments: false,
      newLine: ts.NewLineKind.LineFeed,
    },
  }).outputText;
}

/**
 * Convert Vue 3 <script setup lang="ts"> compiler macros (`withDefaults`, `defineProps<T>`,
 * `defineEmits<T>`) into valid runtime JavaScript macro calls using the TypeScript AST.
 */
function convertVueMacrosToJs(scriptSource, fileName) {
  const sf = ts.createSourceFile(fileName, scriptSource, ts.ScriptTarget.ESNext, true);
  const replacements = [];

  function extractPropNames(typeNode) {
    if (!typeNode || !ts.isTypeLiteralNode(typeNode)) return [];
    const names = [];
    for (const member of typeNode.members) {
      if (ts.isPropertySignature(member) && member.name) {
        names.push(member.name.getText(sf).replace(/['"]/g, ''));
      }
    }
    return names;
  }

  function extractEmitNames(typeNode) {
    if (!typeNode || !ts.isTypeLiteralNode(typeNode)) return [];
    const names = [];
    for (const member of typeNode.members) {
      if (ts.isPropertySignature(member) && member.name) {
        names.push(member.name.getText(sf).replace(/['"]/g, ''));
      }
    }
    return names;
  }

  function visit(node) {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      const fn = node.expression.text;
      if (fn === 'withDefaults' && node.arguments.length === 2) {
        const inner = node.arguments[0];
        const defaultsArg = node.arguments[1];
        if (
          ts.isCallExpression(inner) &&
          ts.isIdentifier(inner.expression) &&
          inner.expression.text === 'defineProps' &&
          inner.typeArguments?.length === 1 &&
          ts.isObjectLiteralExpression(defaultsArg)
        ) {
          const propNames = extractPropNames(inner.typeArguments[0]);
          const defaultsMap = new Map();
          for (const prop of defaultsArg.properties) {
            if (ts.isPropertyAssignment(prop)) {
              const key = prop.name.getText(sf).replace(/['"]/g, '');
              defaultsMap.set(key, prop.initializer.getText(sf));
            }
          }
          const fields = propNames.map((name) => {
            const key = name.includes('-') ? `'${name}'` : name;
            if (defaultsMap.has(name)) {
              const defVal = defaultsMap.get(name);
              return `${key}: { default: ${defVal} }`;
            }
            return `${key}: {}`;
          });
          replacements.push({
            start: node.getStart(sf),
            end: node.getEnd(),
            text: `defineProps({\n${fields.join(',\n')}\n})`,
          });
          return;
        }
      } else if (fn === 'defineProps' && node.typeArguments?.length === 1) {
        const propNames = extractPropNames(node.typeArguments[0]);
        const list = propNames.map((n) => `'${n}'`).join(', ');
        replacements.push({
          start: node.getStart(sf),
          end: node.getEnd(),
          text: `defineProps([${list}])`,
        });
        return;
      } else if (fn === 'defineEmits' && node.typeArguments?.length === 1) {
        const emitNames = extractEmitNames(node.typeArguments[0]);
        const list = emitNames.map((n) => `'${n}'`).join(', ');
        replacements.push({
          start: node.getStart(sf),
          end: node.getEnd(),
          text: `defineEmits([${list}])`,
        });
        return;
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);

  // Apply replacements from end to start so character offsets stay valid.
  let out = scriptSource;
  for (const rep of replacements.sort((a, b) => b.start - a.start)) {
    out = out.slice(0, rep.start) + rep.text + out.slice(rep.end);
  }
  return out;
}

for (const entry of entries) {
  // React TSX -> JSX
  const tsDir = join(REGISTRY_DIR, entry.name, 'react', 'ts');
  if (existsSync(tsDir)) {
    const jsDir = join(REGISTRY_DIR, entry.name, 'react', 'js');
    mkdirSync(jsDir, { recursive: true });

    for (const file of readdirSync(tsDir).filter((f) => f.endsWith('.tsx'))) {
      const source = readFileSync(join(tsDir, file), 'utf8').replaceAll('/react/ts/', '/react/js/');
      const outName = file.replace(/\.tsx$/, '.jsx');
      const formatted = await prettier.format(stripTs(source, file), {
        parser: 'babel',
        singleQuote: true,
        trailingComma: 'all',
        printWidth: 100,
      });
      writeFileSync(join(jsDir, outName), formatted, 'utf8');
      reactGenerated += 1;
      console.log(`Generated registry/${entry.name}/react/js/${outName}`);
    }
  }

  // Vue SFC TS -> valid runtime JS SFC
  const vueTsDir = join(REGISTRY_DIR, entry.name, 'vue', 'ts');
  if (existsSync(vueTsDir)) {
    const vueJsDir = join(REGISTRY_DIR, entry.name, 'vue', 'js');
    mkdirSync(vueJsDir, { recursive: true });

    for (const file of readdirSync(vueTsDir).filter((f) => f.endsWith('.vue'))) {
      const sfc = readFileSync(join(vueTsDir, file), 'utf8');
      const match = sfc.match(/<script setup lang="ts">([\s\S]*?)<\/script>/);
      if (!match) continue;

      const macroConverted = convertVueMacrosToJs(match[1], `${file}.ts`);
      const jsScriptBody = await prettier.format(stripTs(macroConverted, `${file}.ts`), {
        parser: 'babel',
        singleQuote: true,
        trailingComma: 'all',
        printWidth: 100,
      });
      const outSfc = sfc.replace(
        /<script setup lang="ts">[\s\S]*?<\/script>/,
        `<script setup>\n${jsScriptBody.trimEnd()}\n</script>`,
      );
      writeFileSync(join(vueJsDir, file), outSfc, 'utf8');
      vueGenerated += 1;
      console.log(`Generated registry/${entry.name}/vue/js/${file}`);
    }
  }
}

console.log(
  `Generated ${reactGenerated} React JSX and ${vueGenerated} Vue JS SFC file(s) from canonical TS sources.`,
);
