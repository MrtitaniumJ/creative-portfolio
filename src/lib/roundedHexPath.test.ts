import { test, describe } from 'node:test';
import assert from 'node:assert';
import { roundedHexPath, skillRingProgress } from './roundedHexPath.ts';

describe('roundedHexPath', () => {
  test('returns a valid SVG path string', () => {
    const path = roundedHexPath(0, 0, 100, 10);
    assert.strictEqual(typeof path, 'string');
    assert.ok(path.startsWith('M'));
    assert.ok(path.endsWith('Z'));
  });

  test('contains quadratic curve (Q) and line (L) commands', () => {
    const path = roundedHexPath(0, 0, 100, 10);
    assert.ok(path.includes('Q'));
    assert.ok(path.includes('L'));
  });

  test('handles cornerR = 0', () => {
    const path = roundedHexPath(0, 0, 100, 0);
    assert.strictEqual(typeof path, 'string');
    assert.ok(path.startsWith('M'));
    assert.ok(path.endsWith('Z'));
  });

  test('path changes with different radii', () => {
    const path1 = roundedHexPath(0, 0, 100, 10);
    const path2 = roundedHexPath(0, 0, 50, 10);
    assert.notStrictEqual(path1, path2);
  });
});

describe('skillRingProgress', () => {
  test('returns a number between 0.5 and 0.92', () => {
    const ids = ['react', 'typescript', 'node', 'd3', 'threejs'];
    ids.forEach(id => {
      const progress = skillRingProgress(id);
      assert.ok(progress >= 0.5 && progress <= 0.92, `Progress ${progress} for ${id} is out of bounds`);
    });
  });

  test('is deterministic', () => {
    const id = 'test-id';
    assert.strictEqual(skillRingProgress(id), skillRingProgress(id));
  });

  test('different IDs likely produce different values', () => {
    const v1 = skillRingProgress('id-1');
    const v2 = skillRingProgress('id-2');
    assert.notStrictEqual(v1, v2);
  });
});
