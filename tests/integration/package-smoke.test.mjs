import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { assertSelfContainedMotion } from '../helpers/motion.mjs';

const ROOT = resolve(process.cwd());

function verifyPackage(pkgDir) {
  const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
  assert.equal(pkg.type, 'module');
  assert.deepEqual(pkg.sideEffects, ['*.css']);
  assert.ok(existsSync(join(pkgDir, 'LICENSE')));
  assert.ok(existsSync(join(pkgDir, 'THIRD_PARTY_NOTICES.md')));

  // Ensure zero workspace:* leaks in dependencies or peerDependencies.
  for (const map of [pkg.dependencies, pkg.peerDependencies]) {
    for (const [dep, range] of Object.entries(map ?? {})) {
      assert.ok(!String(range).startsWith('workspace:'), `workspace leak in ${pkg.name}: ${dep}`);
    }
  }

  for (const [subpath, target] of Object.entries(pkg.exports)) {
    if (typeof target === 'string') {
      assert.ok(
        existsSync(join(pkgDir, target)),
        `${pkg.name} export ${subpath} missing: ${target}`,
      );
    } else {
      for (const rel of Object.values(target)) {
        assert.ok(existsSync(join(pkgDir, rel)), `${pkg.name} export ${subpath} missing: ${rel}`);
      }
    }
  }
  return pkg;
}

test('@formaui/react exports, LICENSE, and use client directives are valid', () => {
  const pkgDir = join(ROOT, 'packages/react');
  const pkg = verifyPackage(pkgDir);
  assert.ok(pkg.exports['./button']);
  assert.ok(pkg.exports['./dialog']);
  assert.ok(pkg.exports['./styles/formaui.css']);

  const dialogJs = readFileSync(join(pkgDir, 'dist/dialog/index.js'), 'utf8');
  assert.ok(dialogJs.trimStart().startsWith("'use client'"), 'dialog must preserve use client');
  assert.ok(!dialogJs.includes('@formaui/core'), 'core import must be bundled/rewritten to cn.js');
});

test('@formaui/vue exports and LICENSE are valid', () => {
  const pkgDir = join(ROOT, 'packages/vue');
  const pkg = verifyPackage(pkgDir);
  assert.ok(pkg.exports['./button']);
  assert.ok(pkg.exports['./radio-group']);
  assert.ok(pkg.exports['./styles/formaui.css']);
});

test('every distributed stylesheet with animations is self-contained', () => {
  const sheets = [
    join(ROOT, 'packages/styles/css/formaui.css'),
    join(ROOT, 'packages/styles/css/components.css'),
  ];
  for (const pkg of ['react', 'vue']) {
    const manifest = JSON.parse(readFileSync(join(ROOT, 'packages', pkg, 'package.json'), 'utf8'));
    for (const target of Object.values(manifest.exports)) {
      if (typeof target === 'string' && target.endsWith('.css') && !target.endsWith('tokens.css')) {
        sheets.push(join(ROOT, 'packages', pkg, target));
      }
    }
  }
  assert.equal(sheets.length, 32);
  for (const sheet of sheets) assertSelfContainedMotion(readFileSync(sheet, 'utf8'), sheet);
});
