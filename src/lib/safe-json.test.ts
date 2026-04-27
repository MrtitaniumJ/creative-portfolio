import { test } from "node:test";
import assert from "node:assert";
import { safeJsonStringify } from "./safe-json.ts";

test("safeJsonStringify escapes dangerous characters", () => {
  const input = {
    xss: "</script><script>alert('xss')</script>",
    unicode: "\u2028 \u2029",
  };

  const output = safeJsonStringify(input);

  assert.ok(!output.includes("<"), "Should not contain '<'");
  assert.ok(!output.includes(">"), "Should not contain '>'");
  assert.ok(output.includes("\\u003c"), "Should contain escaped '<'");
  assert.ok(output.includes("\\u003e"), "Should contain escaped '>'");

  // JSON.stringify by default might already escape some things or not,
  // but our regex ensures these specific ones are handled.

  const parsed = JSON.parse(output);
  assert.deepStrictEqual(parsed, input, "Parsed JSON should match original input");
});

test("safeJsonStringify handles normal objects", () => {
  const input = { name: "Jatin", age: 25 };
  const output = safeJsonStringify(input);
  assert.strictEqual(output, JSON.stringify(input));
});
