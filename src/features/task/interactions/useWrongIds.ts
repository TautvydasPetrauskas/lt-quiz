import { useCallback, useState } from 'react';

/**
 * Kiek kartų kiekvienas variantas spaustas klaidingai: > 0 — rodomas pilkšvai (bet lieka
 * spaudžiamas), skaičius — `Shake` tick'as (sudreba kiekvieną kartą iš naujo).
 */
export function useWrongIds() {
  const [wrong, setWrong] = useState<ReadonlyMap<string, number>>(() => new Map());
  const add = useCallback(
    (id: string) => setWrong((m) => new Map(m).set(id, (m.get(id) ?? 0) + 1)),
    [],
  );

  return [wrong, add] as const;
}
