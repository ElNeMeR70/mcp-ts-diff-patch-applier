import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-diff-patch-applier', async () => {
  assert.equal(mod.applySurgicalEdit('let a = 1;', '1', '2'), 'let a = 2;');
});
