import test from "node:test";
import assert from "node:assert/strict";
import { isAllowedOrigin } from "../src/config/cors";

test("allows requests without an Origin header", () => {
  assert.equal(isAllowedOrigin(undefined), true);
});

test("allows the local development origins", () => {
  assert.equal(isAllowedOrigin("http://localhost:3000", undefined, true), true);
  assert.equal(isAllowedOrigin("http://127.0.0.1:3000", undefined, true), true);
});

test("allows only the configured frontend origin", () => {
  assert.equal(isAllowedOrigin("https://app.example.com", "https://app.example.com"), true);
  assert.equal(isAllowedOrigin("https://other.example.com", "https://app.example.com"), false);
});

test("rejects origins that merely share a configured URL prefix", () => {
  assert.equal(isAllowedOrigin("https://app.example.com.attacker.test", "https://app.example.com"), false);
});

test("ignores an invalid configured frontend URL", () => {
  assert.equal(isAllowedOrigin("https://attacker.test", "not-a-url"), false);
});


test("rejects localhost origins outside development mode", () => {
  assert.equal(isAllowedOrigin("http://localhost:3000", "https://app.example.com", false), false);
});
