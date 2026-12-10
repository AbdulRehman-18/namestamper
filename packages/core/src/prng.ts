/**
 * cyrb53 string hash — fast, deterministic 53-bit hash for seed strings.
 */
export function hashSeed(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

export type PRNG = () => number;

/**
 * mulberry32 deterministic PRNG returning floats in [0, 1).
 */
export function createPrng(seed: number): PRNG {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(rng: PRNG, items: readonly T[]): T {
  const index = Math.floor(rng() * items.length);
  return items[index] as T;
}

export function range(rng: PRNG, min: number, max: number): number {
  return min + rng() * (max - min);
}

export function intRange(rng: PRNG, min: number, max: number): number {
  return Math.floor(range(rng, min, max + 1));
}
