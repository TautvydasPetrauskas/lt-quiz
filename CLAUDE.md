# Užduotėlės — Claude Code instrukcijos

Lietuviškos matematikos užduotėlės **5–7 m. vaikams** (darželis, priešmokyklinė). Web: telefonas, planšetė, kompiuteris.
Pirmoji vartotoja — founderio dukra (4–5 m.). Dabartinis tikslas: **v1 veikia localhost, vaikas žaidžia.**

## Prieš bet ką

Pirmiausia perskaityk [bendrą darbo tvarką](AGENTS.md) ir [aktyvius sprendimus bei darbų eilę](docs/product/07-kas-toliau.md) iki darbų istorijos. Čia „Codex“ ir „Claude“ perduoda vienas kitam darbus. Atnaujink tą pačią eilę, kai gauni naują produkto sprendimą ar užbaigi darbą.

1. Perskaityk `docs/product/01-requirements-v1.md` — kas įeina į v1 ir kas NE.
   **Kas padaryta / kas toliau / ko laukiam iš founderio:** `docs/product/07-kas-toliau.md` (atnaujinti po kiekvieno darbo).
2. Taisyklės: `.claude/rules/*.md` — laikytis visada.
3. Neaišku → klausk. Nesugalvok reikalavimų. Nekurk failų/archyvų, kurių neprašė.

## Struktūra (trumpai)

- `src/engine/` — grynas TS, be React: generatoriai, tikrinimas, adaptyvus lygis, sesija, progresas. **Padengta testais.**
- `src/content/` — sprite'ų katalogas (su LT daiktavardžių formomis), temos ir įgūdžiai.
- `src/app/`, `src/features/`, `src/components/` — Next.js UI (kuriama per `/bootstrap`).
- `scripts/` — audio (TTS) ir paveikslėlių prompt'ų generavimas, užduočių peržiūra terminale.
- `assets/prompts/` — paveikslėlių stilius ir prompt'ai (commitinami — kad būtų vienodai).
- `public/audio/`, `public/sprites/` — sugeneruoti asset'ai (commitinami).
- `docs/` — produktas, dizainas, technika, ADR.

## Komandos

|                                 |                                                               |
| ------------------------------- | ------------------------------------------------------------- |
| `pnpm dev`                      | dev serveris (pasiekiamas ir iPad tame pačiame Wi-Fi)         |
| `pnpm check`                    | typecheck + lint + format + testai — prieš „padaryta“         |
| `pnpm test`                     | engine testai (privalo praeiti prieš kiekvieną commit)        |
| `pnpm preview:tasks [id]`       | užduotys terminale — greita patikra be UI                     |
| `pnpm audio:list` / `audio:gen` | trūkstami garsai / sugeneruoti (reikia `.env`)                |
| `pnpm images:prompts`           | atnaujina `assets/prompts/sprites.json`, parodo, ką generuoti |

## Slash komandos

`/bootstrap` · `/new-generator` · `/new-sprite` · `/audio` · `/playtest` · `/review`

## Taisyklių failai

- `scope.md` — v1 ribos, kas LATER
- `kids-ux.md` — 5-mečio UX (be skaitymo, dideli taikiniai, be „fail“)
- `motion.md` — animacijos: trumpos, feedback, ne intarpai
- `generators.md` — kaip rašyti generatorius
- `assets.md` — balsas ir paveikslėliai, vienodas stilius
- `lt-language.md` — LT gramatika užduotyse (giminė, linksniai)
- `privacy.md` — vaikų duomenys
- `stack.md` — technologijos
- `testing.md` — ką ir kaip testuoti
