# Iliustracijų stilius

**Šaltinis tiesai:** `assets/prompts/style.json` (stylePrompt, negativePrompt, taisyklės). Šis dokumentas — paaiškinimas žmogui.

## Kaip atrodo

Vaikiškos knygelės stilius: plokšti vektoriniai, apvalūs kontūrai, storas tamsus kontūras, ryškios linksmos spalvos, minimalus šešėliavimas. Vienas objektas, centre, permatomas fonas. Jokio teksto.

## Kaip užtikrinti vienodumą

1. **Tas pats stylePrompt** visiems — keičiamas tik objekto aprašymas (`imageSubject` `src/content/sprites.ts`).
2. **Tas pats modelis ir versija** — įrašoma `assets/prompts/sprites.json` → `generation.model`.
3. **Seed** įrašomas, jei įrankis jį rodo — kad galima būtų atkurti.
4. **Referenciniai paveikslėliai:** kai 3 pirmi (obuolys, katinas, kamuolys) patvirtinti — juos naudoti kaip style reference visiems kitiems (jei įrankis palaiko image reference).
5. **Priėmimo patikra:** naujas paveikslėlis dedamas greta 3 esamų mažu dydžiu (64 px) — ar atrodo iš vieno rinkinio, ar atpažįstamas.
6. **Stiliaus keitimas** = naujas `style.id` → pergeneruojami VISI sprite'ai. Niekada nemaišyti dviejų stilių.

## Eiga

```
src/content/sprites.ts (imageSubject)
        │  pnpm images:prompts
        ▼
assets/prompts/sprites.json (pilnas prompt, status: todo)
        │  generuoji (rankomis arba API)
        ▼
public/sprites/<id>.webp (512×512, webp, permatomas)
        │  įrašai generation{model, seed, date}, status: generated → approved
        ▼
UI: <Sprite id="apple" />  (be failo → emoji placeholder)
```

## Placeholder'iai

Kol paveikslėlių nėra — `Sprite` komponentas rodo emoji (🍎🍐🍌🍓🐱🐶🐤🐟🐞⚽🎈🚗⭐🌸🍄🍁). Taip UI darbas nelaukia paveikslėlių.
