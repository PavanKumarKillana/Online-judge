import test from "node:test";
import assert from "node:assert/strict";
import { OutputMatcher } from "../src/utils/compare";

test("matches output with Windows and Unix line endings", () => {
  assert.equal(OutputMatcher.match("first\r\nsecond\r\n", "first\nsecond"), true);
});

test("ignores trailing spaces at the end of output lines", () => {
  assert.equal(OutputMatcher.match("42   \nhello  ", "42\nhello"), true);
});

test("ignores leading and trailing blank output lines", () => {
  assert.equal(OutputMatcher.match("\n\naccepted\n", "accepted"), true);
});

test("does not ignore meaningful differences inside a line", () => {
  assert.equal(OutputMatcher.match("hello world", "helloworld"), false);
});

test("does not treat different values as equal", () => {
  assert.equal(OutputMatcher.match("10", "11"), false);
});


test("preserves meaningful leading spaces within a line", () => {
  assert.equal(OutputMatcher.match("  value", "value"), false);
});

test("treats two empty outputs as equal", () => {
  assert.equal(OutputMatcher.match("", ""), true);
});

test("preserves case-sensitive output comparison", () => {
  assert.equal(OutputMatcher.match("Accepted", "accepted"), false);
});
