import type { Feeling, Who } from '@/content/feelings';
import type { ColorId, ShapeId, SpriteId } from '@/content/sprites';
import type { TanRot, TanShape } from '@/content/tangram';

/**
 * Pagrindinis kontraktas tarp engine ir UI.
 *
 * Generatorius → Task (grynas duomenų objektas, serializuojamas JSON).
 * UI renderina Task pagal `visual` (KĄ rodyti) ir `interaction` (KAIP atsakyti).
 * Atsakymas tikrinamas `checkAnswer(task, answer)` — UI niekada nelygina pats.
 */

// ─── Tekstas + balsas ─────────────────────────────────────────────────────────

/** Viskas, ką vaikas girdi. `audioKey` → public/audio/<audioKey>.mp3 (sugeneruota iš anksto). */
export type Speech = { text: string; audioKey: string };

// ─── Ką rodom ─────────────────────────────────────────────────────────────────

export type Item =
  /**
   * `upsideDown` — apverstas aukštyn kojom (subtilus skirtumas „Kuris kitoks?“, „Rask tokį patį“).
   * `scale` — santykinis dydis 0..1 („Kuris didžiausias?“); `silhouette` — juodas šešėlis („Kieno šešėlis?“).
   */
  | {
      kind: 'sprite';
      sprite: SpriteId;
      upsideDown?: boolean;
      /** veidrodinis (žiūri į kitą pusę) — „Kieno šešėlis?“ L4–5 */
      mirrored?: boolean;
      scale?: number;
      silhouette?: boolean;
      /** kainos etiketė centais („Ką nupirksi?“) */
      price?: number;
    }
  | { kind: 'shape'; shape: ShapeId; color: ColorId }
  | { kind: 'number'; value: number }
  /** Raidė (šriftu, kaip skaičius): „A“, „m“ */
  | { kind: 'letter'; value: string }
  /** Žodis plytelėje („Kur vardas?“, 1 kl.) — mažesnis šriftas nei raidė, telpa iki ~10 raidžių. */
  | { kind: 'word'; value: string }
  /** Rodyklinis laikrodis (SVG): `hour` 1–12, `minute` 0–55 (kas 5). */
  | { kind: 'clock'; hour: number; minute: number }
  /** Skaitmeninis laikrodis „15:00“ (1 kl. „Laikas“), hour 0–23. */
  | { kind: 'digital'; hour: number; minute: number }
  /**
   * Vėliava iš juostų (SVG, „Lietuvos vėliava“): `stripes` iš viršaus (ar iš kairės, kai `vertical`);
   * `null` — tuščia juosta („Kokios spalvos trūksta?“).
   */
  | { kind: 'flag'; stripes: (ColorId | null)[]; vertical?: boolean }
  /** Maža scena: baldas ir daiktas ant jo / po juo („Trumpi sakiniai“: KATĖ ANT LOVOS). */
  | { kind: 'scene'; furniture: SpriteId; item: SpriteId; rel: 'on' | 'under' }
  /**
   * Savaitės diena — spalvotas vagonėlis („Savaitės dienos“). `day` 0 = pirmadienis … 6 = sekmadienis.
   * `number` — rodyti eilės skaičių 1–7 (pirma-dienis = 1); be jo — tik spalva (vaikas skaičiuoja vietas).
   */
  | { kind: 'day'; day: number; number: boolean }
  /** Permatoma kortelė `size`×`size` su figūromis langeliuose („Uždėk vieną ant kito“). */
  | { kind: 'card'; size: number; cells: ({ shape: ShapeId; color: ColorId } | null)[] }
  /** Sniego senis su skaičiais (viršus → apačia); null — „?“ („Sniego seniai“). */
  | { kind: 'snowman'; numbers: (number | null)[] }
  /** Veidukas su jausmu (SVG, „Kaip jaučiasi?“). */
  | { kind: 'face'; who: Who; feeling: Feeling }
  /** Atliekų konteineris (SVG, spalva kaip Lietuvoje): popierius, plastikas, stiklas, maisto atliekos. */
  | { kind: 'wasteBin'; bin: WasteBin }
  /** Erdvės figūra (SVG): kubas arba rutulys („Kubas ar rutulys?“). */
  | { kind: 'solid'; solid: SolidId; color: ColorId }
  /** Paros dalis (SVG dangus): rytas — saulė teka, diena — aukštai, vakaras — leidžiasi, naktis — mėnulis. */
  | { kind: 'sky'; part: DayPart };

export type DayPart = 'morning' | 'day' | 'evening' | 'night';

export type SolidId = 'cube' | 'sphere';

export type WasteBin = 'paper' | 'plastic' | 'glass' | 'food';

export type Visual =
  /** N vienodų objektų grupė (skaičiavimas). layout padeda UI: eilė / „kauliukas“ / išbarstyta. */
  | { kind: 'group'; item: Item; count: number; layout: 'row' | 'dice' | 'scatter' }
  /** a ○ b = ? su objektais arba skaičiais. `hidden` — kurią vietą reikia užpildyti. */
  | {
      kind: 'equation';
      left: number;
      op: '+' | '-';
      right: number;
      result: number;
      item?: Item;
      hidden: 'left' | 'right' | 'result';
      /** Atimtyje: animuojamas „išnykimas“ (balionai nuskrenda). */
      animateRemoval?: boolean;
    }
  /** Dvi grupės palyginimui. */
  | {
      kind: 'compare';
      left: { item: Item; count: number };
      right: { item: Item; count: number };
      showNumbers: boolean;
    }
  /** Seka su tuščia vieta. null = tuščia vieta. `large` — dideli, stovi ant vienos linijos (meškiukai). */
  | { kind: 'sequence'; items: (Item | null)[]; large?: boolean }
  /** Skaičių tiesė su paslėptu skaičiumi (kaimynai). */
  | { kind: 'numberLine'; from: number; to: number; hiddenValue: number }
  /** Išmėtyti įvairūs objektai (rasti / rūšiuoti). `read` — frazė skaitymui virš jų („DU GRYBAI“). */
  | { kind: 'scatter'; items: { id: string; item: Item }[]; read?: string }
  /** Piniginė: monetos (centais) — vaikas suskaičiuoja, kiek turi. */
  | { kind: 'coins'; coins: number[] }
  /** Žodis skaitymui („Perskaityk“) — didelėmis raidėmis šriftu */
  | { kind: 'word'; text: string }
  /** Susiję sakiniai skaitymui; iki atsakymo istorijos balsas neskaito („Kas turi kamuolį?“). */
  | { kind: 'story'; sentences: string[] }
  /** Žodis su trūkstama raide („Trūkstama raidė“): paveikslėlis, „KA“ □ „Ė“ */
  | { kind: 'gapWord'; picture: Item; before: string; after: string }
  /**
   * Krūvelė: daiktai vienas ant kito („Kas priekyje?“). `items[0]` — pačiame gale, paskutinis — priekyje.
   * `x`, `y` — centras (dalis nuo 0 iki 1); vieta nesusieta su tvarka (kad nebūtų triuko „dešinėje = priekyje“).
   */
  | { kind: 'stack'; items: { sprite: SpriteId; x: number; y: number }[] }
  /** Dvi permatomos kortelės: A + B = ? („Uždėk vieną ant kito“). */
  | { kind: 'overlay'; a: Item; b: Item }
  /** Tik užduoties tekstas/balsas, be papildomo vaizdo (pvz. „Rask skaičių 7“). */
  /** Paveikslėlių diagrama („Ką rinkosi iškylautojai?“): stulpeliai auga nuo bendros linijos, 1 balsas = 1 paveikslėlis. */
  | { kind: 'chart'; columns: { item: Item; count: number }[] }
  /**
   * Šimtalentės dalis („Skaičių lentelė“, 1 kl.): skaičius — matosi, '?' — klausiamas, '' — tuščias langelis,
   * null — nepiešiamas.
   */
  | { kind: 'hundred'; rows: (number | '?' | '' | null)[][] }
  /** „47 □ 74“ — □ ženklui (1 kl.). `sum` — kairė parašyta suma „30 + 5“ (left = jos rezultatas). */
  | { kind: 'signGap'; left: number; right: number; sum?: [number, number] }
  | { kind: 'none' };

// ─── Kaip atsakom ─────────────────────────────────────────────────────────────

export type Option = { id: string; item: Item };

export type Interaction =
  /** „Kūno dalys“: didelė vaiko figūra (`content/body.ts`), spausk dalį. */
  | { kind: 'tapPart'; figure: 'kid' }
  /**
   * Paspausk vieną teisingą. `layout: 'train'` — variantai yra traukinio vagonėliai (nesilaužia į kelias
   * eilutes, tvarka svarbi): `options[0]` — prie garvežio; `engineSide` — kurioje pusėje garvežys.
   */
  | {
      kind: 'choice';
      options: Option[];
      /** `strip` — variantai patys yra eilė (dėsningumas „Kur suklydo?“), tankiai, be atskiro vaizdo */
      layout?: 'train' | 'strip' | 'week';
      engineSide?: 'left' | 'right';
      /**
       * `week` — savaitės juosta (variantai — 7 dienos iš eilės nuo pirmadienio): paspaudus dieną balsas pasako
       * jos pavadinimą ir ji pažymima, ✓ — atsakymas (vaikas neskaito, bet gali „paklausyti“ kiekvienos dienos).
       * `marked` — dienos, apie kurią klausiama, variantas (rodyklė virš jos), žemiems lygiams.
       */
      marked?: string;
    }
  /** Pažymėk visus teisingus (iš `visual.scatter`). */
  | { kind: 'multiSelect'; targetIds: string[] }
  /** Įtempk vieną variantą į tuščią vietą. */
  | { kind: 'dragToSlot'; options: Option[] }
  /** Surūšiuok objektus į dėžes. */
  | { kind: 'sortToBins'; bins: { id: string; label: Speech; item?: Item }[] }
  /**
   * Pažymėk lygiai `count` objektų (bet kuriuos tinkamus iš `visual.scatter`) ir paspausk ✓.
   * „Paspausk keturis obuolius.“ — vaikas skaičiuoja pats; auto-pabaigos nėra, kitaip užtektų spaudinėti.
   */
  | { kind: 'selectCount'; count: number }
  /**
   * Sujunk taškus: spausk skaičius iš eilės, linija piešiasi; sujungus visus — paveikslėlis nusidažo `fill`.
   * Koordinatės 0–100 (kvadratas). Atsakymas — `order` (taškų id tvarka).
   */
  | {
      kind: 'connectDots';
      /** taškai + klaidinantys (ne `solution` sąraše — paspaudus sudreba) */
      dots: { id: string; x: number; y: number; label: number }[];
      fill: ColorId;
      /** `DOT_PICTURES` id — sujungus rodomos jo detalės (akys, langai) */
      picture: string;
    }
  /** Surikiuok: spausk variantus teisinga tvarka — kiekvienas nukeliauja į kitą □ viršuje. */
  | { kind: 'orderSlots'; options: Option[] }
  /**
   * „Įdėk tiek, koks skaičius ant stogo“: vaikas deda `item` į namelį (paspaudimu), paspaudęs įdėtą — išima,
   * tada ✓. `roof` — skaičius ant stogo, `max` — kiek vietų namelyje.
   */
  | { kind: 'makeCount'; item: Item; roof: number; max: number }
  /**
   * Labirintas: tinklelis `rows`×`cols`, langeliai eilutėmis. `cells[i]` — skaičius arba raidė langelyje,
   * `null` — startas (🐜, `start`) ir tikslas (🧺, `goal`). Vaikas spaudžia **gretimus** langelius su
   * skaičiumi `target` nuo starto iki tikslo; paspaudus jau eitą — kelias sutrumpėja (grįžti iš aklavietės).
   */
  | {
      kind: 'gridPath';
      rows: number;
      cols: number;
      cells: (number | string | null)[];
      start: number;
      goal: number;
      target: number | string;
    }
  /**
   * Parduotuvė: `item` kainuoja `price` centų. Vaikas spaudžia monetas (`coins` — kokios yra piniginėje,
   * neribotai), jos krenta į lėkštelę; paspaudus monetą lėkštelėje — grįžta. ✓ — moka.
   */
  | { kind: 'pay'; item: Item; price: number; coins: number[] }
  /**
   * „Sumokėk dviem būdais“ (1 kl., eurai): ta pati kaina sumokama du kartus skirtingais pinigais; tie patys pinigai
   * kita tvarka — tas pats būdas. `money` — kokius pinigus galima imti (1, 2 € monetos; 5, 10, 20, 50 € banknotai).
   */
  | { kind: 'payTwice'; item: Item; price: number; money: number[] }
  /**
   * „Rask poras“: kortelės (`cards` — vertė ir kaip rodoma: taškai dešimtuke ar skaičius). Paspaudi dvi —
   * jei kartu `target`, pora dingsta. Kortelės be poros (L5) — klaidinančios, jų nereikia.
   */
  | {
      kind: 'pairs';
      target: number;
      cards: { id: string; value: number; show: 'dots' | 'number' }[];
    }
  /**
   * Varlytė ant skaičių tiesės: skaičiai `from`…`to`, varlytė sėdi ant `start`. Vaikas paspaudžia skaičių,
   * kur ji nusileis (kiek šuolių ir kuria kryptimi — balse).
   */
  | { kind: 'hop'; from: number; to: number; start: number }
  /**
   * „Kur padėti?“ — scena: baldai eilėje iš kairės (`furniture`), prie jų vietos (`spots`): ant, po, kairėje,
   * dešinėje, tarp (`ref` — baldas; „tarp“ — kairysis iš dviejų). Vaikas tempia daiktą (`items`) į vietą arba
   * paspaudžia daiktą → vietą. Sprendimas ir atsakymas — kaip rūšiavime (`placement`: daiktas → vieta).
   */
  | {
      kind: 'place';
      furniture: { id: string; sprite: SpriteId }[];
      spots: { id: string; rel: SpotRel; ref: string }[];
      items: { id: string; item: Item }[];
    }
  /**
   * Simetrija: tinklelis `rows`×`cols` (langeliai eilutėmis), ašis per vidurį (`axis`: vertikali — pusės kairė /
   * dešinė, horizontali — viršus / apačia). `cells` — pavyzdinė pusė nuspalvinta (`given`: 'first' — kairė / viršus,
   * 'second' — dešinė / apačia), kita pusė tuščia (null). Vaikas spalvina tuščią pusę veidrodžiu: pasirenka spalvą iš
   * `colors` (viena — paletės nėra) ir spaudžia langelį. `cubes` — kubeliai krenta į stulpelio apačią (bokštai,
   * ašis vertikali): spaudžiamas stulpelis.
   */
  | {
      kind: 'mirror';
      rows: number;
      cols: number;
      axis: 'vertical' | 'horizontal';
      given: 'first' | 'second';
      cells: (ColorId | null)[];
      colors: ColorId[];
      cubes: boolean;
      /**
       * „Kopijuok tinklelyje“: ne veidrodis, o kopija — spalvinama pusė tokia pati kaip pavyzdys (UI: tarp pusių
       * rodyklė, ne ašis). Sprendimą sudaro generatorius; UI ir `mirrorStep` tikrina tik `solution.cells`.
       */
      copy?: boolean;
    }
  /**
   * „Dėlionė iš figūrų“: siluetas `w`×`h` vienetų iš vietų (`slots`, kiekviena — figūra su pasukimu ir vieta;
   * `lined` — ar matomas jos kontūras). Vaikas tempia figūrą (`pieces`, pradinis pasukimas `rot`) į vietą arba
   * paspaudžia figūrą → vietą; `rotate` — yra 🔄 mygtukas (pasuka pažymėtą figūrą 90°). Figūra tinka į vietą,
   * kai ji visa silueto viduje ir likusias dar galima sudėti (`tangramStep`) — tinka ir kitoks nei vietų sudėliojimas;
   * lieka figūrų, kurios niekur netinka (★★★★★).
   */
  | {
      kind: 'tangram';
      w: number;
      h: number;
      slots: { id: string; shape: TanShape; rot: TanRot; x: number; y: number; lined: boolean }[];
      pieces: { id: string; shape: TanShape; rot: TanRot; color: ColorId }[];
      rotate: boolean;
    }
  /**
   * Skaičių tiesė `from`…`to` kas `step`; skaičiai parašyti tik ties `labels`. Vaikas paspaudžia (ar tempia)
   * tiesėje — žymeklis prilimpa prie artimiausio brūkšnelio, ✓ — atsakymas (`hop`: pažymėtas skaičius).
   */
  | { kind: 'markLine'; from: number; to: number; step: number; labels: number[] }
  /**
   * „Nuvesk robotuką“: tinklelis `size`×`size` (langeliai eilutėmis), robotukas `start`, žvaigždutė `goal`,
   * akmenys `rocks`. Vaikas sudeda `slots` rodyklių ir paspaudžia ▶ — robotukas eina. `given` — rodyklės jau
   * sudėtos, viena netinka (pataisyk); `null` — programa tuščia.
   */
  | {
      kind: 'program';
      size: number;
      start: number;
      goal: number;
      rocks: number[];
      slots: number;
      given: Dir[] | null;
    }
  | MemoryInteraction;

/** Robotuko komanda (absoliuti kryptis ekrane). */
export type Dir = 'up' | 'down' | 'left' | 'right';

/**
 * „Kas dingo?“ — vaikas žiūri į `before`, pats paspaudžia „uždenk“ (antklodė; laikmačio nėra), paspaudžia
 * antklodę — atsidengia `after`. `missing`: vieno daikto nebėra (`null` — tuščia jo vieta žemuose lygiuose),
 * atsakymas — iš `options` apačioje. `added`: atsirado naujas — paspausti jį tarp `after`. `ask` — balsas
 * atidengus („Kas dingo?“). Sprendimas — `choice` (option id).
 */
export type MemoryInteraction = {
  kind: 'memory';
  before: Item[];
  after: (Option | null)[];
  mode: 'missing' | 'added';
  options: Option[];
  ask: Speech;
};

/** dėlionė: figūra → kur (kairysis viršutinis kampas, vienetais) ir kaip pasukta */
export type TanPlacement = Record<string, { x: number; y: number; rot: TanRot }>;

export type SpotRel = 'on' | 'under' | 'left' | 'right' | 'between' | 'above';

export type Answer =
  | { kind: 'choice'; optionId: string }
  | { kind: 'multiSelect'; selectedIds: string[] }
  | { kind: 'dragToSlot'; optionId: string }
  | { kind: 'sortToBins'; placement: Record<string, string> } // itemId → binId
  | { kind: 'selectCount'; selectedIds: string[] }
  | { kind: 'order'; ids: string[] }
  | { kind: 'makeCount'; count: number }
  /** labirintas: paspaustų langelių indeksai nuo starto (be starto ir tikslo) */
  | { kind: 'path'; cells: number[] }
  /** parduotuvė: sumokėtos monetos (vertės centais) */
  | { kind: 'pay'; coins: number[] }
  | { kind: 'payTwice'; first: number[]; second: number[] }
  /** rask poras: sujungtų kortelių id poros */
  | { kind: 'pairs'; pairs: [string, string][] }
  /** simetrija: visas tinklelis, kaip nuspalvintas (pavyzdinė pusė + vaiko) */
  | { kind: 'mirror'; cells: (ColorId | null)[] }
  /** dėlionė: figūra → vieta ir kaip pasukta */
  | { kind: 'tangram'; placement: TanPlacement }
  /** varlytė / „Kur skaičių tiesėje?“: paspaustas (pažymėtas) skaičius tiesėje */
  | { kind: 'hop'; value: number }
  /** kūno dalys: paspaustas figūros plotas (`content/body.ts`) */
  | { kind: 'tapPart'; region: string }
  /** robotukas: sudėtos rodyklės */
  | { kind: 'program'; steps: Dir[] };

export type Solution =
  | { kind: 'choice'; optionId: string }
  | { kind: 'multiSelect'; ids: string[] }
  | { kind: 'dragToSlot'; optionId: string }
  | { kind: 'sortToBins'; placement: Record<string, string> }
  /** `validIds` — kuriuos galima žymėti (tinkamos rūšies); teisinga, kai pažymėta lygiai `count` iš jų. */
  | { kind: 'selectCount'; validIds: string[]; count: number }
  /** connectDots / orderSlots: teisinga spaudimo tvarka */
  | { kind: 'order'; ids: string[] }
  | { kind: 'makeCount'; count: number }
  /** vienas teisingas kelias (pagalbai); priimamas bet kuris taisyklingas kelias */
  | { kind: 'path'; cells: number[] }
  /** priimamas bet koks monetų rinkinys, kurio suma = kaina */
  | { kind: 'pay'; price: number }
  | { kind: 'payTwice'; price: number }
  /** visos poros, kurių suma `target`; `pairs` — kiek jų turi būti (kortelės be poros lieka) */
  | { kind: 'pairs'; target: number; pairs: number }
  | { kind: 'hop'; value: number }
  /** simetrija: visas veidrodinis paveikslėlis (abi pusės) */
  | { kind: 'mirror'; cells: (ColorId | null)[] }
  /** vienas teisingas sudėliojimas (pagal vietas; pagalbai); priimamas bet kuris, tiksliai uždengiantis siluetą */
  | { kind: 'tangram'; placement: TanPlacement }
  /** kūno dalys: tinka bet kuris plotas, kuris yra ši dalis (abi ausys; „ranka“ — ir delnas, ir alkūnė) */
  | { kind: 'tapPart'; part: string }
  /** vienas trumpiausias kelias (pagalbai); priimama bet kuri tiek pat rodyklių programa, nuvedanti iki žvaigždutės */
  | { kind: 'program'; steps: Dir[] };

// ─── Užduotis ─────────────────────────────────────────────────────────────────

export type Level = 1 | 2 | 3 | 4 | 5;

export type Task = {
  /** `${generatorId}:${seed}` — užduotį galima atkurti. */
  id: string;
  generatorId: string;
  skillId: string;
  level: Level;
  seed: number;
  prompt: Speech;
  /**
   * Ekrano tekstas, jei kitoks nei balsas. Kai balso sakinyje yra atsakymas („Rask skiemenį ma.“), ekrane jo
   * nerodom — skaitantis vaikas nukopijuotų (founderis 2026-12-19: „slėpti atsakymą“). Nenurodyta — `prompt.text`.
   */
  display?: string;
  /**
   * Trumpas klausimas, kai sesijoje ta pati užduotis ne pirmą kartą (balsas automatiškai sako jį vietoj `prompt`;
   * 🔊 vis tiek groja pilną). Ilgiems įvadams: labirintuose „Spausk tik skaičių penki.“ (auditas 2026-12-20, P2:
   * pilnas įrašas 6–7 s).
   */
  again?: Speech;
  visual: Visual;
  interaction: Interaction;
  solution: Solution;
  /** Po teisingo atsakymo pasakoma (pvz. „Trys ir du – penki!“). Neprivaloma. */
  explain?: Speech;
  /**
   * Kas šioje užduotyje „tas pats“ vaikui (sesija nekartoja, `taskWhat`): raidė, skaičius, paveikslėlis.
   * Nenurodyta — `explain`, o be jo — sakinys + visi užduoties daiktai. Nurodyti, kai `explain` pastovus
   * („Radai klaidą!“) arba kai svarbiausias vienas dalykas, o ne visas rinkinys.
   */
  variety?: string;
  /**
   * Užuomina pagal klaidą (07 dok. 2 punktas, 2026-12-24): pasirinkus šį klaidingą variantą balsas po „bandyk dar“
   * pasako `say`, o žodis `mark` ekrano tekste (`visual.kind === 'word'`) paryškinamas. Atsakymo nesako — tik
   * parodo, kur žiūrėti. Raktas — varianto `id`.
   */
  wrongHints?: Record<string, WrongHint>;
};

export type WrongHint = { say: Speech; mark: string };

export type CheckResult = { correct: boolean; /** daliniam multiSelect / sort */ partial?: number };

// ─── Generatorius ─────────────────────────────────────────────────────────────

export type Generator = {
  id: string;
  skillId: string;
  title: string; // tėvams / dev'ui, LT
  /** Lygiai, kuriuos generatorius palaiko. */
  levels: Level[];
  generate(seed: number, level: Level): Task;
  /**
   * VISOS frazės, kurias generatorius gali pasakyti (visuose lygiuose).
   * Naudojama `audio:gen` — garsai sugeneruojami iš anksto, runtime TTS nereikia.
   * Testas tikrina, kad kiekvienas sugeneruotas Task'o tekstas yra šiame sąraše.
   */
  phrases(): string[];
};

// ─── Įgūdžiai / temos ─────────────────────────────────────────────────────────

/**
 * Track leidžia vėliau pridėti mokyklos programą (pvz. „6 klasė pagal BP“) be architektūros keitimo.
 * `grade1` — 1 klasė pagal LT 1–4 kl. matematikos BP (pirmas modulis „Iš ko sudėtas skaičius?“, 2026-12-18).
 */
export type TrackId = 'preschool' | 'grade1' | 'grade6';

export type Skill = {
  id: string;
  track: TrackId;
  topicId: string;
  title: string;
  /** Rekomenduojama tvarka temoje. */
  order: number;
  /** Ateičiai: susiejimas su BP (mokyklos programoms). */
  curriculumRef?: { source: string; version: string; code?: string; url?: string };
};

export type Topic = { id: string; track: TrackId; title: string; icon: string; order: number };
