import { test, describe } from 'node:test';
import assert from 'node:assert';
import { buildHeroParticles } from './heroParticles.ts';

describe('buildHeroParticles', () => {
  test('returns an array of the specified size', () => {
    const count = 10;
    const particles = buildHeroParticles(count);
    assert.strictEqual(particles.length, count);
  });

  test('returns an empty array when count is 0', () => {
    const particles = buildHeroParticles(0);
    assert.strictEqual(particles.length, 0);
  });

  test('each particle has the required properties', () => {
    const particles = buildHeroParticles(1);
    const p = particles[0];
    assert.ok(typeof p.t === 'number');
    assert.ok(typeof p.factor === 'number');
    assert.ok(typeof p.speed === 'number');
    assert.ok(typeof p.xFactor === 'number');
    assert.ok(typeof p.yFactor === 'number');
    assert.ok(typeof p.zFactor === 'number');
    assert.ok(typeof p.phase === 'number');
  });

  test('property values are within expected ranges', () => {
    const count = 50;
    const particles = buildHeroParticles(count);

    particles.forEach(p => {
      // t: Math.random() * 100
      assert.ok(p.t >= 0 && p.t <= 100);

      // factor: 10 + Math.random() * 80
      assert.ok(p.factor >= 10 && p.factor <= 90);

      // speed: 0.005 + Math.random() / 300
      assert.ok(p.speed >= 0.005 && p.speed <= 0.005 + 1/300);

      // xFactor, yFactor, zFactor: -50 + Math.random() * 100
      assert.ok(p.xFactor >= -50 && p.xFactor <= 50);
      assert.ok(p.yFactor >= -50 && p.yFactor <= 50);
      assert.ok(p.zFactor >= -50 && p.zFactor <= 50);

      // phase: Math.random() * Math.PI * 2
      assert.ok(p.phase >= 0 && p.phase <= Math.PI * 2);
    });
  });
});
