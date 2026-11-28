/**
 * Seeded RNG (mulberry32). Tas pats seed → ta pati užduotis.
 * Reikia: pakartotinai atkurti užduotį, testams, ir būsimam progreso saugojimui (seed vietoj viso task'o).
 */
export type Rng = {
  next(): number; // [0, 1)
  int(min: number, max: number): number; // imtinai
  pick<T>(arr: readonly T[]): T;
  shuffle<T>(arr: readonly T[]): T[];
  sample<T>(arr: readonly T[], n: number): T[];
  seed: number;
};

export function createRng(seed: number): Rng {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) => {
    if (max < min) {
      throw new Error(`rng.int: max (${max}) < min (${min})`);
    }
    return min + Math.floor(next() * (max - min + 1));
  };
  const pick = <T>(arr: readonly T[]): T => {
    if (arr.length === 0) {
      throw new Error('rng.pick: empty array');
    }
    return arr[int(0, arr.length - 1)] as T;
  };
  const shuffle = <T>(arr: readonly T[]): T[] => {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = int(0, i);
      [out[i], out[j]] = [out[j] as T, out[i] as T];
    }
    return out;
  };
  const sample = <T>(arr: readonly T[], n: number): T[] => shuffle(arr).slice(0, n);
  return { next, int, pick, shuffle, sample, seed };
}

export function randomSeed(): number {
  return Math.floor(Math.random() * 2 ** 31);
}
