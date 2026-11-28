# Architektūra

## Sprendimai trumpai

- **Vienas Next.js app, be atskiro backend'o.** v1 neturi serverio logikos. MVP (login, progresas) — Route Handlers + Postgres/Drizzle tame pačiame app. ([ADR 0001](adr/0001-single-nextjs-app.md))
- **Užduotys generuojamos kodu**, ne saugomos DB. ([ADR 0002](adr/0002-parametric-generators.md))
- **Balsas sugeneruojamas iš anksto** į MP3, runtime TTS nėra. ([ADR 0003](adr/0003-pregenerated-audio.md))
- **Engine — grynas TS** be React: testuojamas, perkeliamas į native app. ([ADR 0004](adr/0004-pure-engine.md))

## Sluoksniai

```
┌───────────────────────────────────────────────────────────┐
│ app/          routing, puslapiai (Pradžia, Temos, Sesija,  │
│               Pabaiga, Tėvų zona)                          │
├───────────────────────────────────────────────────────────┤
│ features/     session/ (būsena, eiga)                      │
│               task/visuals/*  task/interactions/*          │
│               parent/ (vartai, nustatymai)                 │
├───────────────────────────────────────────────────────────┤
│ components/   motion/ (primityvai, tokenai) Sprite, Shape, │
│               NumberTile, Pressable, AudioButton           │
│ lib/          audio/ (AudioManager), storage, preload      │
├───────────────────────────────────────────────────────────┤
│ engine/  ← grynas TS, be React/Next                        │
│   generators/  check  difficulty  session  progress  lt    │
│ content/ sprites (LT formos)  catalog (temos, įgūdžiai)    │
└───────────────────────────────────────────────────────────┘
Priklausomybės tik žemyn. engine/content niekada neimportuoja aukštesnių sluoksnių.
```

## Katalogai

```
uzduoteles/
├─ CLAUDE.md  .claude/{rules,commands}/
├─ docs/{product,design,tech}/
├─ assets/prompts/            style.json, sprites.json
├─ public/
│  ├─ audio/                  <audioKey>.mp3, manifest.json
│  ├─ sprites/                <id>.webp
│  ├─ sfx/                    tap, correct, wrong, fanfare (.mp3)
│  └─ fonts/                  self-hosted
├─ scripts/                   gen-audio, gen-image-prompts, preview-tasks, tts/
├─ src/
│  ├─ engine/                 ✅ yra
│  ├─ content/                ✅ yra
│  ├─ app/                    (bootstrap) layout, page (Pradžia), temos/, sesija/[topicId]/, tevams/
│  ├─ features/
│  │  ├─ session/             useSession (eiga, progresas, lygis), SessionScreen, SessionDone
│  │  ├─ task/
│  │  │  ├─ TaskView.tsx      parenka Visual + Interaction renderius
│  │  │  ├─ visuals/          Group, Equation, Compare, Sequence, NumberLine, Scatter
│  │  │  └─ interactions/     Choice, DragToSlot, MultiSelect, SortToBins
│  │  └─ parent/              ParentGate, ParentSettings
│  ├─ components/
│  │  ├─ motion/              tokens, StaggerIn, Pop, Shake, Pulse, FlyAway, Merge, CountUp, StarFly
│  │  ├─ Sprite.tsx  Shape.tsx  NumberTile.tsx  Pressable.tsx  AudioButton.tsx
│  └─ lib/
│     ├─ audio/               AudioManager (Web Audio, preload, unlock, queue)
│     ├─ preload.ts           sesijos asset'ų preload
│     └─ storage.ts           browserStore wrapper
└─ tests/                     ✅ engine testai
```

## Sesijos eiga (klientas)

```
Temos paspaudimas
  → plan = { topicId, length, seed: randomSeed() }
  → task0 = nextTask(plan, 0, progress.skills, [])
  → preload(task0 asset'ai) → rodyti → AudioManager.play(task.prompt.audioKey)
  → atsakymas → checkAnswer(task, answer)
      teisingai: feedback → progress = recordAttempt(skill, firstTry) → save → nextTask(plan, i+1, …)
      klaida: feedback → (2 klaidos → pagalba)
  → po length užduočių: recordSessionDone → Pabaiga
```

Kita užduotis generuojama **tik po atsakymo** — kad lygis reaguotų iškart.
Preload: kol vaikas sprendžia N-tąją, galima iš anksto paruošti N+1 asset'us spėjant lygį (optimizacija, ne būtina v1).

## AudioManager

- Web Audio API: `AudioContext` sukuriamas/atrakinamas „Žaisti“ paspaudimu (iOS reikalavimas).
- `preload(keys[])` — fetch + decode į buferius; `play(key)` — sustabdo ankstesnį balsą (nėra persidengimo); SFX groja atskiru kanalu.
- Trūksta failo → tyliai praleidžia (dev režime — console.warn su tekstu), UI neužstringa.
- Garsumas: balsas 1.0, SFX 0.5. Tėvų zonoje — išjungti.

## Ateities plėtra be perrašymo

| Poreikis                    | Kur keičiasi                                                        |
| --------------------------- | ------------------------------------------------------------------- |
| Naujas užduočių tipas       | naujas generatorius; jei naujas Visual/Interaction — +1 renderis    |
| Nauja tema / dalykas        | `content/catalog.ts` + generatoriai                                 |
| Mokyklos programa (6 kl.)   | `track: "grade6"`, `curriculumRef`; naujas temų ekranas pagal klasę |
| Login + progresas serveryje | `KeyValueStore` → API implementacija; `ProgressV1` migracija į DB   |
| Native app                  | `src/engine` + `src/content` naudojami tiesiogiai                   |
