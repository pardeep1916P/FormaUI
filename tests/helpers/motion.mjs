import assert from 'node:assert/strict';

/** Assert that a stylesheet defines every keyframe it uses and honors reduced motion. */
export function assertSelfContainedMotion(css, label) {
  const defined = new Set([...css.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]));
  const used = new Set();
  for (const [, value] of css.matchAll(/^\s*animation(?:-name)?:([^;]+);/gm)) {
    for (const [name] of value.replace(/var\([^)]*\)/g, '').matchAll(/\bui-[\w-]+/g)) {
      used.add(name);
    }
  }
  for (const name of used) assert.ok(defined.has(name), `${label} is missing @keyframes ${name}`);
  if (used.size > 0 || /^\s*transition/m.test(css)) {
    assert.match(css, /prefers-reduced-motion: reduce/, `${label} ignores reduced motion`);
  }
  return used;
}
