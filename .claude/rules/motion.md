# Animacijos

Founderio pamoka iš AdaptedMind: **per daug laiko animacijoms = blogai.** Animacija tarnauja užduočiai.

- Stack: **Motion** (`motion/react`) — viskas; **dnd-kit** — tempimas; **canvas-confetti** — sesijos pabaiga. Kitų bibliotekų nepridėti be klausimo.
- Trukmės (tokens `src/components/motion/tokens.ts`):
  - reakcija į paspaudimą ≤ 100 ms
  - teisingas atsakymas: „pop“ + balsas, ≤ 700 ms, tada auto-pereinama
  - klaida: „shake“ 300 ms
  - perėjimas tarp užduočių ≤ 400 ms
  - sesijos pabaigos šventimas ≤ 2,5 s, praleidžiamas paspaudus
- **Niekada neblokuoti** vaiko veiksmų ilgiau nei 1 s. Jokių neperšokamų intarpų.
- Prasmingos animacijos (rodo matematiką): atimtyje objektai perbraukiami ✕ ir lieka vietoje (founderis 2026-11-28: „nuskrendantys“ — vaikas nesupranta 3 − 2), sudėtyje dvi grupės „susijungia“, skaičiuojant teisingai — objektai trumpai sužimba po vieną su skaičiumi.
- Tik `transform` / `opacity`. 60 fps ant seno iPad.
- `prefers-reduced-motion` — paliekamos tik spalvų būsenos.
- Feature komponentai naudoja primityvus iš `src/components/motion/` (`Pop`, `Shake`, `FlyAway`, `Merge`, `StaggerIn`), ne žalią `motion.div` su savomis trukmėmis.
