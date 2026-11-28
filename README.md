# Užduotėlės

Lietuviškos matematikos užduotėlės 5–7 m. vaikams. Įgarsintos, generuojamos be galo, prisitaiko prie vaiko lygio. Web: telefonas, planšetė, kompiuteris.

**Statusas:** engine paruoštas ir ištestuotas, UI dar nesukurtas (`/bootstrap`).

## Kas jau yra

- `src/engine/` — 10 užduočių generatorių × 5 lygiai, atsakymų tikrinimas, adaptyvus sunkumas, sesijos sudarymas, progresas (localStorage), LT gramatika (giminė, linksniai, skaičiai žodžiais).
- `tests/` — 90 testų: kiekvienas generatorius tikrinamas 300 seed'ų visuose lygiuose.
- `scripts/` — TTS garsų generavimas (Azure / ElevenLabs), paveikslėlių prompt'ų sudarymas, užduočių peržiūra terminale.
- `docs/` — vizija, v1 reikalavimai, roadmap, konkurentai, UX vaikams, ekranai, animacijos, iliustracijų stilius, architektūra, ADR.
- `.claude/` — taisyklės ir slash komandos Claude Code.

## Pradžia

```bash
pnpm install
pnpm test                      # 90 testų
pnpm preview:tasks         # pažiūrėk, kokias užduotis generuoja
pnpm audio:list            # kiek frazių reikės įgarsinti
pnpm images:prompts        # paveikslėlių prompt'ai
```

Tada Claude Code: **`/bootstrap`** — sukurs Next.js UI aplink engine.

## Kitas žingsnis

1. `/bootstrap` → UI su placeholder'iais (emoji vietoj paveikslėlių).
2. `.env` su Azure TTS raktu → `/audio` → balsas.
3. Sugeneruoti 16 sprite'ų pagal `assets/prompts/sprites.json`.
4. iPad: `next dev -H 0.0.0.0` → dukra žaidžia → `/playtest`.
