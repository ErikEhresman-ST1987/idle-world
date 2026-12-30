import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countUniqueCountyIds } from './count-county-ids.mjs';

test('normal county IDs', () => {
  assert.equal(countUniqueCountyIds(['briarford', 'westwood', 'highmere']), 3);
});
test('duplicates and blank entries', () => {
  assert.equal(countUniqueCountyIds(['briarford', 'briarford', '', ' ', null, 'westwood']), 2);
});
test('empty input', () => {
  assert.equal(countUniqueCountyIds([]), 0);
  assert.equal(countUniqueCountyIds(['', ' ', null]), 0);
});
