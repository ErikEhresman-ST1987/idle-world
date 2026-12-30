import assert from "node:assert/strict";
import { test } from "node:test";
import { clamp } from "./clamp.mjs";
test("below minimum", () => assert.equal(clamp(-1, 0, 10), 0));
test("within bounds", () => assert.equal(clamp(5, 0, 10), 5));
test("above maximum", () => assert.equal(clamp(11, 0, 10), 10));
test("equal bounds", () => assert.equal(clamp(5, 2, 2), 2));
test("invalid bounds", () => assert.throws(() => clamp(5, 10, 0), RangeError));
