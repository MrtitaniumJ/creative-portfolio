import { test, describe } from 'node:test';
import assert from 'node:assert';
import { safeJsonStringify } from './safe-json.ts';

describe('safeJsonStringify', () => {
  test('should stringify objects normally when no special characters are present', () => {
    const data = { name: "Jatin", age: 25 };
    const result = safeJsonStringify(data);
    assert.strictEqual(result, JSON.stringify(data));
  });

  test('should escape < and > characters', () => {
    const data = { html: "<script>alert('xss')</script>" };
    const result = safeJsonStringify(data);
    assert.ok(!result.includes('<'));
    assert.ok(!result.includes('>'));
    assert.ok(result.includes('\\u003c'));
    assert.ok(result.includes('\\u003e'));
  });

  test('should escape line separators', () => {
    const data = { text: "\u2028 and \u2029" };
    const result = safeJsonStringify(data);
    assert.ok(!result.includes('\u2028'));
    assert.ok(!result.includes('\u2029'));
    assert.ok(result.includes('\\u2028'));
    assert.ok(result.includes('\\u2029'));
  });
});
