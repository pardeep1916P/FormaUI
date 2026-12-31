import { createHash } from 'node:crypto';
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const DEFAULT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

export function sha256Buffer(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

export function assertSafeRelativePath(relPath) {
  if (
    typeof relPath !== 'string' ||
    !relPath ||
    isAbsolute(relPath) ||
    /^[A-Za-z]:/.test(relPath) ||
    relPath.includes('\\') ||
    /(^|\/)\.\.(\/|$)/.test(relPath)
  ) {
    throw new Error(`Unsafe relative path rejected: ${String(relPath)}`);
  }
  return relPath;
}

export function resolveContained(baseDir, relPath) {
  assertSafeRelativePath(relPath);
  const absBase = realpathSync(baseDir);
  const candidate = resolve(absBase, relPath);
  const rel = relative(absBase, candidate);
  if (rel.startsWith('..') || isAbsolute(rel)) {
    throw new Error(`Path escapes project root: ${relPath}`);
  }
  // Reject symlink escapes on existing ancestors/target.
  let probe = candidate;
  while (probe !== absBase && probe !== dirname(probe)) {
    if (existsSync(probe) && lstatSync(probe).isSymbolicLink()) {
      throw new Error(`Symlink escape rejected: ${relPath}`);
    }
    probe = dirname(probe);
  }
  return candidate;
}

export function detectProject(cwd) {
  const pkgPath = join(cwd, 'package.json');
  const pkg = existsSync(pkgPath) ? JSON.parse(readFileSync(pkgPath, 'utf8')) : {};
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };

  let framework = 'unknown';
  let metaFramework = null;
  if (deps.next) {
    framework = 'react';
    metaFramework = 'nextjs';
  } else if (deps.nuxt) {
    framework = 'vue';
    metaFramework = 'nuxt';
  } else if (deps['@sveltejs/kit']) {
    framework = 'svelte';
    metaFramework = 'sveltekit';
  } else if (deps.react) {
    framework = 'react';
  } else if (deps.vue) {
    framework = 'vue';
  } else if (deps.svelte) {
    framework = 'svelte';
  } else if (deps['@angular/core']) {
    framework = 'angular';
  } else if (deps['solid-js']) {
    framework = 'solid';
  }

  let language = 'js';
  if (existsSync(join(cwd, 'tsconfig.json')) || deps.typescript) {
    language = 'ts';
  } else if (existsSync(join(cwd, 'jsconfig.json'))) {
    language = 'js';
  }

  let packageManager = 'npm';
  if (existsSync(join(cwd, 'pnpm-lock.yaml'))) packageManager = 'pnpm';
  else if (existsSync(join(cwd, 'yarn.lock'))) packageManager = 'yarn';
  else if (existsSync(join(cwd, 'bun.lockb')) || existsSync(join(cwd, 'bun.lock'))) {
    packageManager = 'bun';
  }

  const styling = deps.tailwindcss ? 'tailwind-optional' : 'css';
  const hasSrc = existsSync(join(cwd, 'src'));

  return {
    framework,
    metaFramework,
    language,
    packageManager,
    styling,
    componentsDir: hasSrc ? 'src/components/ui' : 'components/ui',
    stylesDir: hasSrc ? 'src/styles' : 'styles',
    utilsDir: hasSrc ? 'src/lib' : 'lib',
  };
}

export function loadRegistryIndex(repoRoot = DEFAULT_ROOT) {
  const indexPath = join(repoRoot, 'registry', 'generated', 'index.json');
  if (!existsSync(indexPath)) {
    throw new Error('Registry index missing. Run `node scripts/registry/build-index.mjs` first.');
  }
  return JSON.parse(readFileSync(indexPath, 'utf8'));
}

export function resolveComponentPlan(index, requestedNames) {
  const byName = new Map(index.components.map((c) => [c.name, c]));
  const targets =
    requestedNames.length === 1 && requestedNames[0] === 'all'
      ? index.components.map((c) => c.name)
      : requestedNames;

  const ordered = [];
  const visiting = new Set();
  const visited = new Set();

  function visit(name) {
    if (visited.has(name)) return;
    if (visiting.has(name)) {
      throw new Error(`Circular registryDependency detected at '${name}'`);
    }
    const comp = byName.get(name);
    if (!comp) {
      throw new Error(`Unknown component '${name}'. Run 'formaui list' to see available items.`);
    }
    visiting.add(name);
    for (const dep of comp.registryDependencies ?? []) {
      visit(dep);
    }
    visiting.delete(name);
    visited.add(name);
    ordered.push(comp);
  }

  for (const name of targets) visit(name);
  return ordered;
}

function readConfig(cwd) {
  const configPath = join(cwd, 'formaui.json');
  if (!existsSync(configPath)) return null;
  return JSON.parse(readFileSync(configPath, 'utf8'));
}

function writeConfig(cwd, config) {
  writeFileSync(join(cwd, 'formaui.json'), `${JSON.stringify(config, null, 2)}\n`, 'utf8');
}

function rewriteCoreImport(content, destFilePath, utilsDir, cwd, language) {
  const relToUtils = relative(dirname(destFilePath), join(cwd, utilsDir, 'cn'))
    .split(sep)
    .join('/');
  const specifier = relToUtils.startsWith('.') ? relToUtils : `./${relToUtils}`;
  const ext = language === 'ts' ? '' : '.js';
  return content
    .replaceAll("from '@formaui/core'", `from '${specifier}${ext}'`)
    .replaceAll('../../../button/react/ts/button', '../button/button')
    .replaceAll('../../../button/react/js/button', '../button/button');
}

export async function runCli(argv, options = {}) {
  const repoRoot = options.repoRoot ?? DEFAULT_ROOT;
  const stdout = options.stdout ?? ((line) => process.stdout.write(`${line}\n`));
  const stderr = options.stderr ?? ((line) => process.stderr.write(`${line}\n`));

  const [command, ...rest] = argv;
  if (!command || command === '--help' || command === '-h') {
    stdout(
      [
        'FormaUI CLI (v0.1.0)',
        '',
        'Usage:',
        '  formaui list',
        '  formaui init [--cwd <dir>] [--framework react|vue] [--lang ts|js]',
        '  formaui add <component...|all> [--cwd <dir>] [--framework react|vue] [--lang ts|js] [--dry-run] [--overwrite]',
        '  formaui diff <component> [--cwd <dir>]',
      ].join('\n'),
    );
    return 0;
  }

  try {
    const { values, positionals } = parseArgs({
      args: rest,
      allowPositionals: true,
      options: {
        cwd: { type: 'string' },
        framework: { type: 'string' },
        lang: { type: 'string' },
        'dry-run': { type: 'boolean', default: false },
        overwrite: { type: 'boolean', default: false },
        yes: { type: 'boolean', default: false },
      },
    });

    const cwd = resolve(values.cwd ?? process.cwd());
    const index = loadRegistryIndex(repoRoot);

    if (command === 'list') {
      for (const comp of index.components) {
        const fws = Object.entries(comp.frameworks)
          .filter(
            ([, v]) =>
              v.status === 'adapted-live' ||
              v.status === 'reuses-react' ||
              v.status === 'reuses-vue',
          )
          .map(([k]) => k)
          .join(', ');
        stdout(
          `${comp.name.padEnd(15)} ${comp.category.padEnd(13)} .${comp.bemBlock.padEnd(18)} [${fws}]`,
        );
      }
      return 0;
    }

    if (command === 'init') {
      const detected = detectProject(cwd);
      const framework = values.framework ?? detected.framework;
      const language = values.lang ?? detected.language;
      if (!['react', 'vue'].includes(framework)) {
        throw new Error(
          `Detected/selected framework '${framework}' is not yet supported by CLI installation (available: react, vue).`,
        );
      }
      if (!['ts', 'js'].includes(language)) {
        throw new Error(`Invalid language '${language}'. Expected 'ts' or 'js'.`);
      }

      const config = {
        schemaVersion: '1.0.0',
        framework,
        metaFramework: detected.metaFramework,
        language,
        packageManager: detected.packageManager,
        styling: 'scss-bem-css-vars',
        detectedStyling: detected.styling,
        paths: {
          components: detected.componentsDir,
          styles: detected.stylesDir,
          utils: detected.utilsDir,
        },
        installed: {},
      };

      const cnOut = resolveContained(cwd, `${detected.utilsDir}/cn.${language}`);
      mkdirSync(dirname(cnOut), { recursive: true });
      const cnSource =
        language === 'ts'
          ? readFileSync(join(repoRoot, 'packages/core/src/cn.ts'), 'utf8')
          : "export function cn(...inputs) {\n  const out = [];\n  for (const input of inputs) {\n    if (!input) continue;\n    if (typeof input === 'string' || typeof input === 'number') out.push(String(input));\n    else if (Array.isArray(input)) {\n      const nested = cn(...input);\n      if (nested) out.push(nested);\n    }\n  }\n  return out.join(' ');\n}\n";
      writeFileSync(cnOut, cnSource, 'utf8');

      const tokensOut = resolveContained(cwd, `${detected.stylesDir}/tokens.css`);
      mkdirSync(dirname(tokensOut), { recursive: true });
      writeFileSync(tokensOut, readFileSync(join(repoRoot, index.tokens.css)), 'utf8');

      writeConfig(cwd, config);
      stdout(`Initialized FormaUI (${framework}/${language}) in ${cwd}`);
      stdout(`- Wrote formaui.json`);
      stdout(`- Wrote ${detected.utilsDir}/cn.${language}`);
      stdout(`- Wrote ${detected.stylesDir}/tokens.css`);
      return 0;
    }

    if (command === 'add') {
      if (positionals.length === 0) {
        throw new Error('Specify at least one component name or "all".');
      }
      const config = readConfig(cwd);
      const detected = detectProject(cwd);
      const framework = values.framework ?? config?.framework ?? detected.framework;
      const language = values.lang ?? config?.language ?? detected.language;
      const componentsDir = config?.paths?.components ?? detected.componentsDir;
      const stylesDir = config?.paths?.styles ?? detected.stylesDir;
      const utilsDir = config?.paths?.utils ?? detected.utilsDir;

      if (!['react', 'vue'].includes(framework)) {
        throw new Error(`Unsupported framework '${framework}' (available: react, vue).`);
      }
      if (!['ts', 'js'].includes(language)) {
        throw new Error(`Unsupported language '${language}' (expected: ts, js).`);
      }

      const plan = resolveComponentPlan(index, positionals);
      const operations = [];
      const missingDeps = new Set();

      for (const comp of plan) {
        const fwEntry = comp.frameworks[framework];
        const variantFiles = fwEntry?.[language] ?? [];
        if (variantFiles.length === 0) {
          throw new Error(`Component '${comp.name}' has no ${framework}/${language} files.`);
        }
        if (framework === 'react') {
          for (const dep of comp.dependencies ?? []) missingDeps.add(dep);
        }

        for (const file of variantFiles) {
          const srcAbs = join(repoRoot, file.path);
          const rawBuf = readFileSync(srcAbs);
          if (sha256Buffer(rawBuf) !== file.sha256) {
            throw new Error(`Integrity check failed for ${file.path}`);
          }
          const fileName = file.path.split('/').pop();
          const destRel = `${componentsDir}/${comp.name}/${fileName}`;
          const destAbs = resolveContained(cwd, destRel);
          const content = rewriteCoreImport(
            rawBuf.toString('utf8'),
            destAbs,
            utilsDir,
            cwd,
            language,
          );
          operations.push({
            component: comp.name,
            version: comp.version,
            destRel,
            destAbs,
            content,
          });
        }

        for (const style of comp.styles ?? []) {
          const srcAbs = join(repoRoot, style.path);
          const rawBuf = readFileSync(srcAbs);
          if (sha256Buffer(rawBuf) !== style.sha256) {
            throw new Error(`Integrity check failed for ${style.path}`);
          }
          const fileName = style.path.split('/').pop();
          const destRel = `${stylesDir}/${fileName}`;
          const destAbs = resolveContained(cwd, destRel);
          operations.push({
            component: comp.name,
            version: comp.version,
            destRel,
            destAbs,
            content: rawBuf.toString('utf8'),
          });
        }
      }

      // Check for user-modified conflicts before writing anything.
      const installed = config?.installed ?? {};
      const conflicts = [];
      for (const op of operations) {
        if (!existsSync(op.destAbs)) continue;
        const localHash = sha256Buffer(readFileSync(op.destAbs));
        const baselineHash = installed[op.component]?.files?.[op.destRel];
        const nextHash = sha256Buffer(Buffer.from(op.content, 'utf8'));
        if (localHash === nextHash) continue;
        if (baselineHash && localHash !== baselineHash && !values.overwrite) {
          conflicts.push(op.destRel);
        } else if (!baselineHash && !values.overwrite) {
          conflicts.push(op.destRel);
        }
      }

      if (conflicts.length > 0) {
        throw new Error(
          `Refusing to overwrite modified/existing file(s) without --overwrite:\n${conflicts.map((f) => `  - ${f}`).join('\n')}`,
        );
      }

      if (values['dry-run']) {
        stdout(`Dry run — planned ${operations.length} file(s):`);
        for (const op of operations) stdout(`  + ${op.destRel}`);
        if (missingDeps.size > 0) {
          stdout(`Peer dependencies: ${[...missingDeps].join(', ')}`);
        }
        return 0;
      }

      const nextInstalled = { ...installed };
      for (const op of operations) {
        mkdirSync(dirname(op.destAbs), { recursive: true });
        writeFileSync(op.destAbs, op.content, 'utf8');
        nextInstalled[op.component] ??= { version: op.version, files: {} };
        nextInstalled[op.component].version = op.version;
        nextInstalled[op.component].files[op.destRel] = sha256Buffer(
          Buffer.from(op.content, 'utf8'),
        );
      }

      if (config) {
        writeConfig(cwd, { ...config, installed: nextInstalled });
      }

      stdout(`Installed ${plan.map((c) => c.name).join(', ')} (${framework}/${language}).`);
      if (missingDeps.size > 0) {
        stdout(
          `Install required dependencies: ${detected.packageManager} add ${[...missingDeps].join(' ')}`,
        );
      }
      return 0;
    }

    if (command === 'diff') {
      const target = positionals[0];
      if (!target) throw new Error('Specify a component name to diff.');
      const config = readConfig(cwd);
      const record = config?.installed?.[target];
      if (!record) {
        throw new Error(`Component '${target}' is not recorded in formaui.json.`);
      }
      for (const [rel, baseline] of Object.entries(record.files)) {
        const abs = resolveContained(cwd, rel);
        if (!existsSync(abs)) {
          stdout(`missing   ${rel}`);
        } else {
          const current = sha256Buffer(readFileSync(abs));
          stdout(`${current === baseline ? 'unchanged' : 'modified '} ${rel}`);
        }
      }
      return 0;
    }

    throw new Error(`Unknown command '${command}'. Run 'formaui --help'.`);
  } catch (err) {
    stderr(`Error: ${err.message}`);
    return 1;
  }
}
