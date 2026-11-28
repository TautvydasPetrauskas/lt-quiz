# Ekranai

## 1. Pradžia

```
┌──────────────────────────────────────┐
│                                      │
│         [logotipas / iliustracija]   │
│                                      │
│           ┌──────────────┐           │
│           │   ▶ Žaisti    │  ← didelis, pulsuoja
│           └──────────────┘           │
│                                  🔒  │ ← tėvų vartai (laikyti 3 s)
└──────────────────────────────────────┘
```

„Žaisti“ paspaudimas atrakina garsą (iOS) ir preload'ina bendrus garsus.

## 2. Temos

```
┌──────────────────────────────────────┐
│  ⭐ 42                          🏠    │
│  ┌────────────┐   ┌────────────┐     │
│  │  🔢        │   │  ➕➖       │     │
│  │ Skaičiai   │   │ Sudėtis ir │     │
│  │            │   │  atimtis   │     │
│  └────────────┘   └────────────┘     │
│  ┌────────────┐   ┌────────────┐     │
│  │  🔺🟦      │   │  🎲        │     │
│  │ Formos ir  │   │ Visko po   │     │
│  │dėsningumai │   │  truputį   │     │
│  └────────────┘   └────────────┘     │
└──────────────────────────────────────┘
```

Kortelės paspaudimas: balsas pasako pavadinimą ir iškart startuoja sesija (be patvirtinimo).
Telefonas stačiai — kortelės 1 stulpelyje.

## 3. Užduotis (bendras rėmas)

```
┌──────────────────────────────────────┐
│ 🏠   ● ● ● ○ ○ ○ ○ ○              🔊 │ ← progresas (8), kartoti balsą
│                                      │
│          [ VISUAL zona ]             │  ← pagal Visual.kind
│                                      │
│                                      │
│      [ INTERACTION zona ]            │  ← pagal Interaction.kind
└──────────────────────────────────────┘
```

### Visual pavyzdžiai

**group** (`count-objects`)

```
   🍎 🍎 🍎        layout row / dice (kaip kauliuke) / scatter
   🍎 🍎
        [ 4 ]  [ 5 ]  [ 6 ]       ← choice
```

**equation** su objektais (`addition` L1–3)

```
   🍎🍎🍎   +   🍎🍎   =   □
                [ 4 ] [ 5 ] [ 6 ]  ← dragToSlot
```

Teisingai → abi grupės animuotai susijungia į vieną (Merge), □ užsipildo.

**equation** atimtis (`subtraction`, `animateRemoval`)

```
   🎈🎈🎈🎈🎈   −   2   =   □
```

Užduoties pradžioje 2 balionai nuskrenda (FlyAway), lieka permatomi kontūrai.

**compare**

```
   ┌───────────┐     ┌───────────┐
   │ 🐟🐟🐟🐟🐟 │     │ 🐟🐟       │   ← abi grupės yra mygtukai
   └───────────┘     └───────────┘
```

**numberLine**

```
   ──(3)──(4)──(□)──(6)──(7)──
           [5] [6] [4] [7]
```

**sequence** (`patterns`)

```
   🔴 🔵 🔴 🔵 🔴 □
          [🔵] [🔴] [🟢]
```

**scatter** + multiSelect (`find-shapes`) — figūros išbarstytos, pažymėtos lieka su varnele.
**scatter** + sortToBins (`sort-by-color`) — apačioje 2–4 krepšeliai su spalvos ženklu, objektai tempiami/paspaudžiami.

## 4. Sesijos pabaiga

```
┌──────────────────────────────────────┐
│            🎉 Valio! 🎉               │
│        ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐  → 🧺        │
│                                      │
│     ┌──────────┐    ┌──────┐         │
│     │  🔁 Dar!  │    │  🏠   │         │
│     └──────────┘    └──────┘         │
└──────────────────────────────────────┘
```

## 5. Tėvų zona (už vartų)

- Sesijos ilgis: 5 / 8 / 12
- Garsas: įjungtas / išjungtas; balsas: įjungtas / išjungtas
- Lygiai pagal įgūdį (lentelė: įgūdis, lygis 1–5, bandymų, % iš pirmo karto) + rankinis lygio keitimas
- „Išvalyti progresą“ (su patvirtinimu)
