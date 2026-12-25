import assert from "node:assert/strict";
import test from "node:test";
import { TEXT } from "./main.ts";

test("entry has exactly two lines", () => {
  assert.equal(TEXT.split("\n").length, 2);
  assert.ok(TEXT.split("\n").every((line) => line.trim().length > 0));
});

test("entry total length is within 1-140 characters", () => {
  assert.ok(TEXT.length >= 1);
  assert.ok(TEXT.length <= 140, `length was ${TEXT.length}`);
});

test("entry avoids generic quality words", () => {
  const banned = ["stunning", "beautiful", "realistic", "8k"];
  const lower = TEXT.toLowerCase();
  for (const word of banned) {
    assert.ok(!lower.includes(word), `contains banned word: ${word}`);
  }
});
