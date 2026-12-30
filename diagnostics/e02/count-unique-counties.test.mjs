import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countUniqueCountyIds } from './count-unique-counties.mjs';

test('normal input', () => assert.equal(countUniqueCountyIds(['a', 'b', 'c']), 3));
test('duplicates and empty IDs', () => assert.equal(countUniqueCountyIds(['a', 'a', '', 'b', ' ', null]), 2));
test('empty input', () => assert.equal(countUniqueCountyIds([]), 0));
