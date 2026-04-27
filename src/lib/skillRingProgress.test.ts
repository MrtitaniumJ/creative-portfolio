import { test, describe } from 'node:test';
import assert from 'node:assert';
import { skillRingProgress } from './skillRingProgress.ts';

describe('skillRingProgress', () => {
  test('returns a number between 0.5 and 0.92', () => {
    const inputs = ['', 'test', 'skill-1', 'react', 'typescript', 'a'.repeat(100)];
    inputs.forEach(input => {
      const result = skillRingProgress(input);
      assert.strictEqual(typeof result, 'number');
      assert.ok(result >= 0.5, `Result ${result} for input "${input}" is less than 0.5`);
      assert.ok(result <= 0.92, `Result ${result} for input "${input}" is greater than 0.92`);
    });
  });

  test('is deterministic (same input yields same output)', () => {
    const input = 'consistent-id';
    const firstCall = skillRingProgress(input);
    const secondCall = skillRingProgress(input);
    assert.strictEqual(firstCall, secondCall);
  });

  test('produces different outputs for different inputs', () => {
    // While collisions are theoretically possible, they should be rare for these small inputs
    const result1 = skillRingProgress('skill-a');
    const result2 = skillRingProgress('skill-b');
    assert.notStrictEqual(result1, result2);
  });

  test('handles empty string', () => {
    const result = skillRingProgress('');
    assert.strictEqual(typeof result, 'number');
    assert.ok(result >= 0.5 && result <= 0.92);
  });
});

export {}; // Ensure it is treated as a module
