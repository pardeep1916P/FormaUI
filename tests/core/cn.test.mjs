import assert from 'node:assert/strict';
import test from 'node:test';
import { cn } from '../../packages/core/src/cn.ts';

test('cn joins class names and skips falsy values', () => {
  assert.equal(
    cn('ui-button', false, null, undefined, '', 'ui-button--default'),
    'ui-button ui-button--default',
  );
});

test('cn flattens nested arrays cleanly', () => {
  assert.equal(
    cn('ui-card', ['ui-card--elevated', [null, 'custom']]),
    'ui-card ui-card--elevated custom',
  );
});
