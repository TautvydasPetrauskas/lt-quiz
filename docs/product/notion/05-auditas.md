# 51 užduoties auditas · sunkumas penkiamečiui ir spėjimo būdai · 2026-12-20

> [„Notion“ šaltinis](https://app.notion.com/p/43cc567cfa3081ec940dddc81699b43e) · 2026-12-20 kopija. Dabartiniai sprendimai ir darbai yra [bendrame plane](../07-kas-toliau.md).

**2026-12-20 · Nepriklausoma techninė patikra.** Siūlau pirmiausia taisyti „Uždėk“ ir patikrinti „Kūno dalis“ tikrame telefone. Tai stebėjimai iš generatorių ir naršyklės. Vaiko elgesio dar nematavome.

## 1. Ką perduoti „Claude“

### P1 · Uždėk vieną ant kito

[Atverti ★ pavyzdį šiame kompiuteryje](http://localhost:3000/dev/task?embed=1&g=overlay-cards&l=1&s=9). Uždenkite viršutines korteles ir apačioje rinkitės variantą, turintį daugiausia figūrų. Visais 3 000 atvejų per ★, ★★ ir ★★★ tik vienas variantas turėjo daugiausia figūrų ir jis buvo teisingas. Nuo ★★★★ yra ir tokių pat gausių klaidingų variantų.

- „Uždėk vieną kortelę ant kitos“ kviečia judinti korteles. Viršus yra statiškas. Išbandyti frazę „Kuriame paveikslėlyje abi figūros yra savo vietose?“ kai yra dvi figūros. Universali frazė „Pasirink, kaip atrodys abi kortelės kartu.“
- Pirmą pavyzdį galima palikti lengvą. Nuo antro pateikti bent vieną klaidingą kortelę su tiek pat figūrų, vieną perkėlus į kitą langelį. Po atsakymo trumpai sujungti abi korteles.
- Patikra faile `src/engine/generators/overlay.ts` ir testuose. Kiekvienoje vertinamoje užduotyje yra tokio pat dydžio alternatyva, tik vienas variantas tiksliai atitinka abi korteles.

### P1 · Kūno dalys

[Kūno dalių ekranas](http://localhost:3000/dev/task?embed=1&g=body-parts&l=1&s=9). Pavyzdyje klausiama apie koją. Tą pačią figūrą naudoja ir nosies klausimas. Naršyklėje išmatavau nematomą SVG apskritimą `[data-hit=nose]`. Jo skersmuo 34,8 px stačiai ir 17,2 px gulsčiai. Įprasti mygtukų testai šio apskritimo nevertina. Klausimams apie veidą išbandyti visos galvos vaizdą su ausimis, paliekant kelias galimas pasirinkimo vietas. Patikrinti, kad nosies centras ir kraštai neaktyvintų burnos. Nekeisti mastelio vien pagal teisingą atsakymą, kad vaizdas jo neišduotų.

### P1 · Sniego seniai

★ taisyklė visada „dar vienas“. 561 iš 1 000 teisingų atsakymų viršijo 5. 153 užduotyse buvo bent vienas dviženklis pasirinkimas. Vaikas turi pažinti skaitmenis, suprasti skaitymo kryptį ir pratęsti seką.

- [1, 2, ?](http://localhost:3000/dev/task?embed=1&g=snowman-rule&l=1&s=27) ir [7, 8, ?](http://localhost:3000/dev/task?embed=1&g=snowman-rule&l=1&s=9). Iš pradžių leisti atsakyti be pagalbos. Jei stringa, perskaityti tik paskutinio sniego senio skaičius. Atskirai užrašyti, ar vaikas pasako atsakymą ir ar randa jo mygtuką.
- ★ išbandyti taškelius ir skaitmenis 1–5, taip pat riboti atsakymų variantus. Palikus tris skirtingus senius ir ribą 5 galimos tik trys sekos. Kad sprendimas nesikartotų, pradėti nuo vieno pavyzdžio ir vienos neužbaigtos sekos.

### P2 · Sudėtis ir traukinukas

- „Sudėtis“ ★ didžiausias iš trijų variantų tiko 543 iš 1 000 kartų. Atsitiktinio pasirinkimo vidurkis būtų apie 333. Įtraukti daugiau alternatyvų virš teisingos sumos ir išlaikyti lengvo lygio ribas.
- „Kelintas eilėje“ ★ rodo tris vagonėlius, klausia tik apie pirmą arba antrą. ★★★★★ pirmi du nuo garvežio niekada nebūna teisingi. Vietą skaičiuoti nuo garvežio, nes jis gali būti abiejose pusėse. Siūlau aukštesniuose lygiuose palikti retesnių ankstesnių klausimų.
- „Kuris kitoks?“ vienintelio kitokio objekto radimas ir yra užduoties tikslas. Šio rezultato nelaikau spėjimo spraga.

## 2. Balsas, judesys ir ekranai

- 4 454 skirtingiems rastiems klausimų bei paaiškinimų garso raktams yra įrašai kataloge ir MP3 failai. Tai neapima visų įmanomų tarpinių veiksmų. Tarimas ir kirčiai nevertinti.
- Iš 51 ★ klausimo su pradine reikšme 9 dešimt įrašų truko ilgiau nei 4 s. Raidžių labirintas 7,37 s, skaičių 5,88 s. Po pirmo pavyzdžio kartoti tik tikslą, pvz., „Spausk tik M“. Patikrinti, ar nespaudžia prieš išgirsdamas tikslą.
- Paspaudimo, pasirodymo ir klaidos animacijoms kode skirta 100, 350 ir 300 ms. Sumažinto judesio režimu konfeti išjungiami. Tikrinti, ar klaidos atveju matyti, ką verta pakeisti. Kadrų dažnis fizinėje planšetėje nematuotas.
- Visų 51 užduoties ★ pavyzdžiai tilpo abiem kryptimis. Piešinių galerija slenkama, nes joje daugiau kortelių. Skaičių labirinte 56 × 56 px mygtukai atitinka automatinę patikrą, nors vaiko sąsajos gairėse numatyta 64 × 64 px. Patikrinti, ar vaikas dažnai paliečia kaimyną.

## 3. Kaip parinkti pirmas veiklas

- **Pradėti nuo vaizdo ir balso.** „Kas dingo?“, „Kas priekyje?“, „Kopijuok tinklelyje“, paprasta simetrija. Įvertinti, ar po pirmo balso nurodymo vaikas žino, kur paliesti.
- **Atskirti kiekį nuo skaitmens.** „Rask poras“ su taškeliais, tada skaičiavimas su skaitiniais atsakymais, „Sniego seniai“ ir laikrodis. Jei suklydo, patikrinti žodinį atsakymą.
- **Skaitymą rinktis sąmoningai.** „Perskaityk“, „Trumpi sakiniai“, „Perskaityk ir paspausk“ vertina skaitymą. Jų rezultatus atskirti nuo bendros logikos ir skaičiavimo. Skaičių tiesės užduotį iki 20 vertinti pagal atskirą pirmos klasės kryptį.

## 4. Dvi naujos misijos be naujų iliustracijų

1. **Kas pasislėpė po pirštine?** Uždėkite pirštinę ant šaliko, tada sukeiskite juos vietomis. Paklauskite „Kas viršuje? Iš kur žinai?“ Žaidime parodykite du kitus daiktus. Stebėkite, ar vaikas seka uždengimą.
2. **Gyvas veidrodis.** Suaugusysis pakelia vieną ranką. Vaikas atkuria vaizdą lyg veidrodyje. Sukeiskite vaidmenis. Grįžus prie ekrano palyginti kopijavimą ir simetriją tuo pačiu tinkleliu. Užrašyti, ar vaikas suprato skirtumą be žodžių „kairė“ ir „dešinė“.

## Patikros ribos

2026-12-20 darbo kopija su dar kuriamais „Kūno dalių“ ir „Kopijuok“ generatoriais. 715 iš 715 Vitest testų praėjo. 51 generatorius × 5 lygiai × 1 000 pradinių reikšmių (13 000 001–13 001 000) sudaro 255 000 sugeneruotų užduočių. Pozicijos, skaičiaus dydžio ir pasikartojimo strategijos vertintos tik atitinkamiems atsakymų tipams. Procentai nusako automatines strategijas, ne vaikų rezultatus.

Chromium, 360 × 740 ir 844 × 390 CSS px. Vienas ★ pavyzdys kiekvienam generatoriui ir 7 papildomi ekranai, iš viso 116 vaizdų patikrų. Patikrintas ekrano turinio tilpimas ir paveikslėlių įkėlimas. Ne visos sąveikos pereitos iki pabaigos. Nuorodos veikia tame kompiuteryje, kuriame paleistas vietinis projekto serveris.
