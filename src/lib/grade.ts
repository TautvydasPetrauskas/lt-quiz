import type { Grade } from '@/content/catalog';

/**
 * Kurios klasės temos rodomos (pradžios ekrane „Darželis“ / „1 klasė“, founderis 2026-12-25). Įrenginyje, be vaiko
 * duomenų. Visi „į temas“ mygtukai veda į `/temos` — ten rodomi pasirinktos klasės skirtukai.
 * `/temos?klase=1` arba `?klase=0` — nustato tiesiai (nuorodoms ir testams).
 */
const KEY = 'uzd.grade';

export function getGrade(): Grade {
  try {
    const q = new URLSearchParams(window.location.search).get('klase');
    if (q === '1' || q === '0') {
      const g: Grade = q === '1' ? 'klase1' : 'darzelis';
      window.localStorage.setItem(KEY, g);
      return g;
    }
    return window.localStorage.getItem(KEY) === 'klase1' ? 'klase1' : 'darzelis';
  } catch {
    return 'darzelis';
  }
}

export function setGrade(g: Grade) {
  try {
    window.localStorage.setItem(KEY, g);
  } catch {
    // privatus režimas — tiesiog nebus įsiminta
  }
}
