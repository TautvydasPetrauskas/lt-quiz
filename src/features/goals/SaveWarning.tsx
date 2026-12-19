'use client';

import { useGoals } from './store';

/**
 * Įrašymas į įrenginį nepavyko (privatus režimas, nėra vietos) — lipdukai liks tik iki perkrovimo.
 * Tėvams (tekstu): vaikui lipdukas nedingsta iš ekrano, bet tėvai turi žinoti (auditas 2026-12-18, P0).
 */
export function SaveWarning() {
  const { saveFailed } = useGoals();
  if (!saveFailed) {
    return null;
  }
  return (
    <p
      role="alert"
      className="rounded-tile border-chunky border-line bg-hint px-3 py-2 text-center text-sm font-bold"
    >
      ⚠️ Tėvams: lipdukas neišsaugotas įrenginyje — perkrovus puslapį jis dings. Patikrinkite, ar
      naršyklė ne privačiame režime ir ar yra laisvos vietos.
    </p>
  );
}
