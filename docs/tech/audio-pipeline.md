# Audio pipeline

## Principas

Visos frazės baigtinės (generatorių `phrases()` + `UI_PHRASES`) → sugeneruojamos **vieną kartą** į MP3. Runtime TTS nėra: jokių raktų naršyklėje, jokio vėlavimo, veikia offline, balsas visada vienodas.

v1 apimtis: ~900 frazių, ~22 000 simbolių. Kaina — centai (Azure TTS turi nemokamą mėnesio limitą; tikrinti aktualias sąlygas).

## Eiga

```
generatoriai.phrases() + UI_PHRASES
        │  normalizuojama, deduplikuojama
        ▼
audioKeyFor(text)  →  lt-<hash>
        │  pnpm audio:gen  (tik trūkstami)
        ▼
public/audio/lt-<hash>.mp3  +  manifest.json { key: { text, provider, generatedAt } }
        │
        ▼
UI: AudioManager.play(task.prompt.audioKey)
```

## Tiekėjai

|           | Azure Neural TTS                                      | ElevenLabs                                     |
| --------- | ----------------------------------------------------- | ---------------------------------------------- |
| LT balsai | `lt-LT-OnaNeural` (mot.), `lt-LT-LeonasNeural` (vyr.) | Daugiakalbiai balsai, LT palaikoma             |
| Valdymas  | SSML: tempas, tonas, kirtis                           | stability/style parametrai                     |
| Kokybė    | stabili, aiški                                        | gyvesnė, emocingesnė                           |
| Default   | ✅ v1                                                 | alternatyva, jei Azure skamba per „robotiškai“ |

Vaikams: tempas −10 %, tonas +5 % (SSML `prosody`, `scripts/tts/providers.ts`).

## Kokybės kontrolė

1. Pirmas kartas: 10 frazių → perklausyti → tik tada visos.
2. Blogas kirtis / tarimas → perrašyti frazę (sinonimas) arba SSML `<phoneme>` / `<sub>`.
3. `--force "<tekstas>"` pergeneruoja vieną.
4. Keičiant balsą — ištrinti `public/audio/*` ir generuoti iš naujo (nemaišyti balsų).

## Vėliau

- Įrašytas žmogaus balsas — tas pats `audioKey` mechanizmas: failai tiesiog pakeičiami įrašais.
- Frazių sujungimas (skaičius + daiktavardis atskirais failais) — NE: LT linksniai ir intonacija nukenčia.
