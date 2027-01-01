import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { assertSafeRelativePath, runCli } from '../../packages/cli/src/index.mjs';
import { assertSelfContainedMotion } from '../helpers/motion.mjs';

function makeTempProject(pkgJson, extraFiles = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'formaui-cli-test-'));
  writeFileSync(join(dir, 'package.json'), JSON.stringify(pkgJson, null, 2));
  for (const [rel, body] of Object.entries(extraFiles)) {
    writeFileSync(join(dir, rel), body);
  }
  return dir;
}

function captureCli(args) {
  const out = [];
  const err = [];
  return runCli(args, {
    stdout: (l) => out.push(l),
    stderr: (l) => err.push(l),
  }).then((code) => ({ code, out: out.join('\n'), err: err.join('\n') }));
}

test('list outputs all 14 adapted components', async () => {
  const res = await captureCli(['list']);
  assert.equal(res.code, 0);
  for (const name of ['button', 'input', 'dialog', 'accordion', 'dropdown-menu', 'select']) {
    assert.match(res.out, new RegExp(`^${name}\\b`, 'm'));
  }
});

test('init + add dialog resolves button dependency in React TS project', async () => {
  const dir = makeTempProject(
    { dependencies: { react: '^19.0.0' }, devDependencies: { typescript: '^5.0.0' } },
    { 'tsconfig.json': '{}' },
  );
  try {
    const init = await captureCli(['init', '--cwd', dir]);
    assert.equal(init.code, 0, init.err);
    assert.ok(existsSync(join(dir, 'formaui.json')));
    assert.ok(existsSync(join(dir, 'lib/cn.ts')));
    assert.ok(existsSync(join(dir, 'styles/tokens.css')));

    const add = await captureCli(['add', 'dialog', '--cwd', dir]);
    assert.equal(add.code, 0, add.err);
    assert.ok(existsSync(join(dir, 'components/ui/button/button.tsx')));
    assert.ok(existsSync(join(dir, 'components/ui/dialog/dialog.tsx')));
    assert.ok(existsSync(join(dir, 'styles/button.css')));
    assert.ok(existsSync(join(dir, 'styles/dialog.css')));

    const dialogSrc = readFileSync(join(dir, 'components/ui/dialog/dialog.tsx'), 'utf8');
    assert.ok(!dialogSrc.includes("'@formaui/core'"), 'core import must be rewritten');
    assert.ok(dialogSrc.includes('../button/button'), 'button import must be rewritten');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('add supports Vue JS project without forcing TypeScript', async () => {
  const dir = makeTempProject({ dependencies: { vue: '^3.5.0' } }, { 'jsconfig.json': '{}' });
  try {
    const init = await captureCli(['init', '--cwd', dir]);
    assert.equal(init.code, 0, init.err);
    const add = await captureCli(['add', 'button', '--cwd', dir]);
    assert.equal(add.code, 0, add.err);

    const vueBtn = readFileSync(join(dir, 'components/ui/button/Button.vue'), 'utf8');
    assert.ok(!vueBtn.includes('lang="ts"'), 'JS Vue user must not receive TS SFC');
    assert.ok(!vueBtn.includes('withDefaults('), 'JS Vue SFC must not retain withDefaults');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('add protects user modifications unless --overwrite is passed, and diff detects edits', async () => {
  const dir = makeTempProject({ dependencies: { react: '^19.0.0' } }, { 'jsconfig.json': '{}' });
  try {
    await captureCli(['init', '--cwd', dir]);
    const dry = await captureCli(['add', 'badge', '--cwd', dir, '--dry-run']);
    assert.equal(dry.code, 0);
    assert.ok(!existsSync(join(dir, 'components/ui/badge/badge.jsx')));

    const first = await captureCli(['add', 'badge', '--cwd', dir]);
    assert.equal(first.code, 0, first.err);

    const badgePath = join(dir, 'components/ui/badge/badge.jsx');
    writeFileSync(badgePath, `${readFileSync(badgePath, 'utf8')}\n// user custom edit\n`);

    const diff = await captureCli(['diff', 'badge', '--cwd', dir]);
    assert.equal(diff.code, 0);
    assert.match(diff.out, /modified\s+components\/ui\/badge\/badge\.jsx/);

    const refused = await captureCli(['add', 'badge', '--cwd', dir]);
    assert.equal(refused.code, 1);
    assert.match(refused.err, /Refusing to overwrite/);

    const forced = await captureCli(['add', 'badge', '--cwd', dir, '--overwrite']);
    assert.equal(forced.code, 0, forced.err);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('installed component styles include their keyframes and reduced-motion rule', async () => {
  const dir = makeTempProject({ dependencies: { react: '^19.0.0' } });
  try {
    await captureCli(['init', '--cwd', dir]);
    const add = await captureCli(['add', 'all', '--cwd', dir]);
    assert.equal(add.code, 0, add.err);

    const files = readdirSync(join(dir, 'styles')).filter(
      (f) => f.endsWith('.css') && f !== 'tokens.css',
    );
    assert.equal(files.length, 14);
    const used = new Set();
    for (const file of files) {
      const css = readFileSync(join(dir, 'styles', file), 'utf8');
      for (const name of assertSelfContainedMotion(css, file)) used.add(name);
    }
    assert.ok(used.has('ui-dialog-in') && used.has('ui-accordion-down'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('path traversal and unsafe paths are rejected', () => {
  assert.throws(() => assertSafeRelativePath('../secret.txt'));
  assert.throws(() => assertSafeRelativePath('/etc/passwd'));
  assert.throws(() => assertSafeRelativePath('C:/windows/system32'));
  assert.throws(() => assertSafeRelativePath('src\\bad.ts'));
});
