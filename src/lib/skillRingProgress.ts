/**
 * Hashes a string to a deterministic value for skill progress display.
 * Pure function for internal use.
 */
export function skillRingProgress(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const t = (h >>> 0) / 0xffffffff;
  return 0.5 + t * 0.42;
}
