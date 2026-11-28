# Animacijų specifikacija

Biblioteka: Motion (`motion/react`). Primityvai: `src/components/motion/`. Tokenai: `src/components/motion/tokens.ts`.

## Tokenai (pradiniai, derinti playtest'e)

```ts
export const duration = {
  tap: 0.1,
  enter: 0.25,
  pop: 0.35,
  shake: 0.3,
  exit: 0.2,
  flyAway: 0.6,
  merge: 0.5,
};
export const spring = {
  bouncy: { type: 'spring', stiffness: 500, damping: 18 },
  soft: { type: 'spring', stiffness: 260, damping: 24 },
};
export const stagger = 0.05; // objektų įšokimas po vieną; max bendra trukmė 0.6 s (20 objektų → mažinti stagger)
```

## Primityvai

| Komponentas | Kur                     | Elgsena                                                          |
| ----------- | ----------------------- | ---------------------------------------------------------------- |
| `StaggerIn` | objektai atsiranda      | scale 0.6→1, opacity 0→1, po vieną                               |
| `Pressable` | visi mygtukai           | whileTap scale 0.95, garsas „tik“                                |
| `Pop`       | teisingas atsakymas     | scale 1→1.2→1 (bouncy) + švytėjimas                              |
| `Shake`     | klaida                  | x: 0 → -10 → 10 → -6 → 6 → 0                                     |
| `Pulse`     | pagalba po 2 klaidų     | scale 1↔1.08, kartojasi kol paspaus                              |
| `FlyAway`   | atimtis                 | objektas kyla aukštyn ir išblunka; lieka 20 % kontūras           |
| `Merge`     | sudėtis, teisingai      | dvi grupės juda į centrą ir susilieja                            |
| `CountUp`   | skaičiavimas, teisingai | objektai sužimba po vieną su skaičiumi virš (1, 2, 3…) — ≤ 1,2 s |
| `StarFly`   | po teisingo             | žvaigždutė skrenda į progreso juostą                             |
| `Confetti`  | sesijos pabaiga         | canvas-confetti, lazy                                            |

## Taisyklės

- Animacija niekada neblokuoja įvesties > 1 s; pereinant į kitą užduotį galima paspausti „toliau“ anksčiau.
- Vienu metu — viena „didelė“ animacija.
- `useReducedMotion()` → be shake/pop/confetti, tik spalvų ir opacity pokyčiai.
- Tempimas (dnd-kit): elementas kyla (scale 1.1, šešėlis), tikslas paryškėja, kai virš jo; paleidus ne ten — grįžta (soft spring).
