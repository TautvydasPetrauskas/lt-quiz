# Playtest žurnalas

Kiekvienas žaidimas — įrašas. Stebėti **ką daro**, ne ką sako. Nepadėti, kol neprašo.

## Šablonas

### YYYY-MM-DD — [vaikas, amžius] — [įrenginys]

- **Trukmė:** … min (pati baigė / nutraukėm)
- **Temos / lygiai:** …
- **Pati paprašė žaisti?** taip / ne
- **Kas patiko** (juokėsi, kartojo, rodė kitiems): …
- **Kur strigo** (nesuprato užduoties, nepataikė, nuobodžiavo, laukė animacijos): …
- **Citatos:** „…“
- **Problemos → prioritetas:** P0 trukdo žaisti / P1 erzina / P2 gražinimas

---

<!-- įrašai žemiau -->

### 2026-12-25 — dukra (5 m.) ir founderis — localhost

- **Kas patiko:** 🤖 **Nuvesk robotuką** — „labai patiko 5 metų mergaitei“; founderiui patinka tokios **loginės** užduotys.
- **Išvada:** loginės, kelių žingsnių užduotys (sudėlioti komandas → paleisti → pataisyti) veikia — plėsti šia kryptimi.

### 2026-12-18 — dukra ir founderis — localhost (naujos kortelės)

- **Kas patiko:** 🙈 Kas dingo?, 🦋 Simetrija, 🧩 Dėlionė.
- **Dėlionė — „atrodo lengvoka, bet ok“** → P2: nekeičiam; stebėti, ar lygis kyla (★★★★ 🔄, ★★★★★ be kontūrų). Jei ir aukštesni lygiai lengvi — daugiau dalių / panašių figūrų.
- **Ištrinta tą pačią dieną:** „Surišk dešimtį“, „Dešimtys ir vienetai“ („nesąmonė“); lieka varlytė „Kur skaičius tiesėje?“.
- Dar neišbandyta: Savaitės dienos, varlytė, tikslų lenta su dukra, raidžių garsai („mmm“).

### 2026-11-28 — dukra, 4–5 m. — localhost (founderio pastebėjimai)

- **Temos / lygiai:** visos temos, beveik vien L1 (lygis kildavo per lėtai)
- **Kur strigo:** užduotys per lengvos ir per mažai įvairios; „Rask skaičių…“ be garso — nesuprantama
- **Problemos → prioritetas:**
  - P0 per lengva → ✅ greitesnis lygių kilimas + „visiems įgūdžiams“ tėvų zonoje (`05-task-expansion.md` A)
  - P1 nauji tipai ir esamų įvairinimas → `05-task-expansion.md` B–C
  - P1 „Kiek trūksta iki du?“ → ✅ kilmininkas („iki dviejų“)
  - P1 užduotys be garso → ✅ 901 frazė sugeneruota (Azure `lt-LT-LeonasNeural`, −15 %)

**Išgryninti vėliau (founderis: „per daug dabar nedarom“):**

- P2 balsas: užduotys gerai, bet **„Valio!“ ir pagyrimai per lėti** — galimas sprendimas: pagyrimams normalus tempas (0 %), užduotims −15 %; arba palyginti ElevenLabs.
- P2 garso efektai (sintetiniai) — **patinka, palikti**. Kenney CC0 kandidatai buvo atrinkti, bet nereikalingi.
- P2 kampo 🔊 ikona neaiški. Founderio idėja: atskirai „garsas įjungti/išjungti“ ir „kartoti užduotį“. Rizika: vaikas išjungia garsą ir nebesupranta užduočių (`kids-ux.md` 1, 5). Variantai: (1) tik aiškesnė „kartoti“ ikona; (2) jungiklis tik efektams; (3) jungiklis viskam su ryškia „išjungta“ būsena — nuspręsti vėliau.

### 2026-11-29 — dukra, 4–5 m. ir founderis — localhost (naujos užduotys)

- **Kas neįdomu:** **„Surikiuok pagal dydį“** — dukra pasakė „neįdomus“. Sprendimas — laukia founderio (žr. 07, 5 skyrius).
- **Founderio pastabos → kas padaryta:**
  - P0 naujos užduotys maišėsi su kitomis → ✅ kiekviena atskira kortelė temų ekrane
  - P0 atimtis „🍓 ✕🍓 = □“ be minuso → ✅ „🍓🍓 − 🍓 = □“
  - P1 sujungtas paveikslėlis dingsta per greitai → ✅ tėvų zonoje „po 1/2/3 s“ arba „mygtukas ▶“
  - P1 pagalba po 2 klaidų „viską parodo“ → ✅ po 3 klaidų, po teisingo žingsnio dingsta
  - P1 🚩 „Kelintas eilėje“ neaiški → ✅ traukinukas, garvežys kartais iš kitos pusės
  - P1 tas pats klausimas 3 kartus iš eilės → ✅ sesijoje klausimai nesikartoja
  - P0 visi labirintai vienodi → ✅ ~470 skirtingų kelių, 🐜/🧺 bet kur kraštuose
  - P1 „Paspausk N“ = „Įdėk į namelį“ (dublikatas) → ✅ sujungta: L1–3 namelis, L4–5 „paspausk N“ tarp kitų
- **Bendrai:** užduotys per lengvos 5-mečiui → planas `09-uzduociu-planas.md`
- P1 parduotuvė L1: „1 ct ir viena moneta — neaišku“ → ✅ L1 2–5 ct, monetos 1 ir 2 ct
- P0 lygis šoko per greitai (kortelėje per 4 užduotis iki L5) → ✅ lygis keičiasi tik sesijos pabaigoje (≥ 75 % → +1 „⬆️ Kitas lygis!“, ≤ 40 % → −1)
- P1 parduotuvė vis dar per lengva („2 ct — paspaudi 2“) → ✅ kaina niekada ne viena moneta, L1 3–9 ct su 1, 2, 5 ct; L5 be 1 ct
- P0 „Svarstyklės“ — „nesąmoningas, labai lengvas, viskas aišku po kelių kartų, niekas nesikeičia“ → ✅ išimta visai (2026-11-30)
- P0 „Padalink po lygiai“ — „visos tokios pat, po 2 reikia įdėti, nesąmoninga“ → ✅ išimta visai (2026-11-30)
- P0 „Rask visus būdus“ (perdažyk kaladėles) — „trink lauk, nesąmonė“ → ✅ išimta visai (2026-11-30). Pamoka: manipuliacija pati savaime nedaro užduoties įdomios — reikia aiškaus tikslo/istorijos.

### Kitam playtest'ui (paruošta 2026-12-15) — ką stebėti

- **🪑 Kur padėti?** Ar supranta „po“ ir „šalia“ be demonstracijos? Ar tempia, ar spaudžia? Ar po lovyte padėtas daiktas atrodo „po“ (lindi iš po antklodės)? ★★★ „kairėje nuo“ — ar žino kairę/dešinę?
- **🐜 Raidžių labirintas** — ar ★★★ panašios raidės (E/Ė) neerzina.
- **🛏️ Trumpi sakiniai** — ar skaito visą sakinį, ar tik pirmą žodį? Ar atskiria „ANT“ ir „PO“ raštu?
- **💧 Trūkstama raidė** — ar išgirsta raidę žodžio viduryje (VIŠ□A → T)? Ar ne per sunku be „kaip žodyje …“?
- **Lygiai** — ar po 10 nebėra staigaus šuolio (★★★★ dabar iki 15).
- **Perskaityk ir paspausk** — kitos rūšies irgi daug: ar skaito daiktavardį, ar spėlioja (Codex: pakeisti tik daiktavardį ir žiūrėti, ar pakeičia rūšį).
- **Ką nupirksi?** — ar skaičiuoja monetas (vidurinė kaina nebėra triukas).
- Sesijos pradžioje pavadinimas nebesakomas du kartus — ar dabar aišku, kas daroma?

### 2026-12-14 — dukra ir founderis — localhost (raidės, sujunk taškus)

- **Skiemenys išlindo iš plytelių** (VAR, KRIAU kompiuteryje / iPad) → plytelės pločio pagal tekstą; E2E dabar tikrina, ar tekstas neišlenda iš mygtuko.
- **„Sudėk žodį“ — pirmas skiemuo visada paskutinis** (2 plytelės = 2 tvarkos, „ne iš karto teisinga“ apversdavo) → visada + klaidinantis skiemuo, testas: nėra triuko nei iš kairės, nei iš dešinės.
- **Mažoji: „čia viščiukas?“** — antis buvo 🐤 → 🦆, paveikslėlio prompt'as — suaugusi antis.
- **„Sujunk taškus ★★★ vis tiek šūdas“** — buvo tas pats „eik ratu nuo 1“: vaikas seka kontūrą, skaičių neskaito; pabaigoje — tik spalvotas daugiakampis. Dabar: ★★★ nuo ne vieno + klaidinantis taškas, ★★★★ atgal (10 → 1), ★★★★★ po du (2, 4, 6…) su nelyginiais klaidinančiais; sujungus — paveikslėlis su akimis, langais, dėmėmis.
- **„Viskas per daug kartojasi — tame pačiame lygyje trys tokie pat“** — sesija lygino tik balso sakinį, o „Sudėk, kas nupiešta.“ visada tas pats → dabar lyginama, **kas** užduotyje (žodis, paveikslėlis), ir ankstesnės sesijos šiame atidaryme. Testas: kiekvienoje kortelėje, kiekviename lygyje 8 užduotys be pasikartojimų, kai yra iš ko rinktis.

- **„Rask poras“ šlykštus** — maži taškeliai didelėse kortelėse, kortelės prie kairės → dešimtukas per visą kortelę, dideli žetonai, iki 5 — viena eilė, eilės centre.
- **„Viską pagražinti“** — planšetėje viskas per smulku (daug tuščio ploto) → didesni atsakymai, dėsningumai, lygtys, vienas paveikslėlis (šešėlis, „rask tokį patį“) — didelis. Codex paveikslėliai (60/78) — vienas stilius, gerai.
- **Temų skirtukai išlindo 329 px lange** (slinkimas į šoną) — testai tikrino tik nuo 375 px → siaurame — 2 eilės po 3; testuose +Android 360 px ir 320 px langas.

**Pamoka:** po kiekvienos naujos užduoties — pažaisti visą sesiją (8 iš eilės) kiekviename lygyje ir žiūrėti, ar nesikartoja ir ar nėra triuko pagal vietą.

### 2026-12-13 — founderis — localhost (pratybų užduotys, struktūra)

- P0 „Iki 20“ kaip atskira kortelė — „sumalei į vieną“ → ✅ iki 20 tapo Sudėties ir Atimties ★★★★–★★★★★ (skaičių laiptai), + „Pagal amžių“ tėvų zonoje, + 5 kategorijų skirtukai temų ekrane
- P0 „Bokštelis“ (spalvink žiedus pagal užuominas „apatinis / uždėtas ant / tarp“) — „nesąmoningas žaidimas“ → ✅ išimta visai.
  Pamoka: pratybų užduotis, perkelta į ekraną 1:1, neveikia — popieriuje tai spalvinimo malonumas su pieštukais, ekrane lieka
  tik „klausyk ilgų sakinių ir atspėk“; užuominų paveikslėliai (mini bokšteliai, pusiau spalvoti žiedai) — nesuprantami.
  Iš pratybų imti **mintį** (ko moko), o mechaniką daryti ekranui natūralią (paspausk, tempk, rask).
- Balsas: perėjimas į Azure Seraphina DragonHD (geresni kirčiai), visos frazės pergeneruotos
