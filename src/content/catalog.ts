import { speak } from '@/engine/speech';
import type { Skill, Speech, Topic, TrackId } from '@/engine/types';

/**
 * Temos ir įgūdžiai. Vaikas renkasi TEMĄ (didelė kortelė su paveikslėliu),
 * sesija sudaroma iš temos įgūdžių generatorių.
 *
 * Track `preschool` — 5–7 m. Vėliau pridedamas `grade6` su `curriculumRef` į BP — engine nesikeičia.
 */
export const TOPICS: Topic[] = [
  { id: 'skaiciai', track: 'preschool', title: 'Skaičiai', icon: 'topic-numbers', order: 1 },
  {
    id: 'sudetis-atimtis',
    track: 'preschool',
    title: 'Sudėtis ir atimtis',
    icon: 'topic-plus-minus',
    order: 2,
  },
  {
    id: 'formos-desningumai',
    track: 'preschool',
    title: 'Formos ir dėsningumai',
    icon: 'topic-shapes',
    order: 3,
  },
  // „Mišrus“ rinkinys — po vieną iš visų įgūdžių pagal esamą lygį
  { id: 'misrus', track: 'preschool', title: 'Visko po truputį', icon: 'topic-mix', order: 4 },
  // 🔁 Kartojimas — tik jau žaisti tipai, pirmiausia seniai žaisti ir su klaidomis (engine/session.ts reviewTask)
  { id: 'kartojimas', track: 'preschool', title: 'Kartojimas', icon: 'emoji:🔁', order: 5 },
  // Raidės ir skaitymas (founderis 2026-12-13) — visos raidžių užduotys kartu
  { id: 'raides', track: 'preschool', title: 'Raidės', icon: 'emoji:🔤', order: 6 },
  // Pasaulis — visos pasaulio užduotys kartu (founderis 2026-12-20: „kai bus ≥ 3 tipai“; dabar 7)
  { id: 'pasaulis', track: 'preschool', title: 'Pasaulis', icon: 'emoji:🌍', order: 7 },
];

export const SKILLS: Skill[] = [
  { id: 'counting', track: 'preschool', topicId: 'skaiciai', title: 'Skaičiavimas', order: 1 },
  {
    id: 'number-recognition',
    track: 'preschool',
    topicId: 'skaiciai',
    title: 'Skaičių pažinimas',
    order: 2,
  },
  {
    id: 'comparing',
    track: 'preschool',
    topicId: 'skaiciai',
    title: 'Daugiau ar mažiau',
    order: 3,
  },
  { id: 'number-order', track: 'preschool', topicId: 'skaiciai', title: 'Skaičių eilė', order: 4 },
  // laikrodis (2026-12-08, G5) — iš gyvenimo
  { id: 'time', track: 'preschool', topicId: 'skaiciai', title: 'Laikrodis', order: 5 },
  // savaitės dienos (2026-12-14, G9) — pirma-dienis = 1 … sekma-dienis = 7, todėl prie skaičių
  { id: 'weekdays', track: 'preschool', topicId: 'skaiciai', title: 'Savaitės dienos', order: 6 },
  { id: 'addition', track: 'preschool', topicId: 'sudetis-atimtis', title: 'Sudėtis', order: 1 },
  { id: 'subtraction', track: 'preschool', topicId: 'sudetis-atimtis', title: 'Atimtis', order: 2 },
  {
    id: 'number-bonds',
    track: 'preschool',
    topicId: 'sudetis-atimtis',
    title: 'Kiek trūksta',
    order: 3,
  },
  // „Turėjai tris obuolius. Gavai dar du.“ — sudėtis / atimtis gyvenimiška kalba
  {
    id: 'word-problems',
    track: 'preschool',
    topicId: 'sudetis-atimtis',
    title: 'Uždaviniai',
    order: 4,
  },
  {
    id: 'patterns',
    track: 'preschool',
    topicId: 'formos-desningumai',
    title: 'Dėsningumai',
    order: 1,
  },
  { id: 'shapes', track: 'preschool', topicId: 'formos-desningumai', title: 'Figūros', order: 2 },
  {
    id: 'sorting',
    track: 'preschool',
    topicId: 'formos-desningumai',
    title: 'Rūšiavimas',
    order: 3,
  },
  // „Rask tokį patį“, „Kuris kitoks?“ — vizualinis skyrimas ir logika
  { id: 'logic', track: 'preschool', topicId: 'formos-desningumai', title: 'Logika', order: 4 },
  // „Kuris didžiausias?“ — dydžių palyginimas (vėliau: surikiuok, ilgesnis/trumpesnis)
  { id: 'sizes', track: 'preschool', topicId: 'formos-desningumai', title: 'Dydžiai', order: 5 },
  // „Kur padėti?“ — ant, po, šalia, kairėje, dešinėje, tarp (founderis 2026-12-14 „Erdvė“)
  { id: 'space', track: 'preschool', topicId: 'formos-desningumai', title: 'Erdvė', order: 6 },
  // „Kas dingo?“ — atmintis (founderis 2026-12-14)
  { id: 'memory', track: 'preschool', topicId: 'formos-desningumai', title: 'Atmintis', order: 7 },
  // „Simetrija“ — nuspalvink kitą pusę / pastatyk veidrodinius bokštus (founderis 2026-12-14, M10)
  {
    id: 'symmetry',
    track: 'preschool',
    topicId: 'formos-desningumai',
    title: 'Simetrija',
    order: 8,
  },
  // „Dėlionė iš figūrų“ (tangramas) — founderis 2026-12-14 patvirtino, 2026-12-18 „go on“
  { id: 'puzzles', track: 'preschool', topicId: 'formos-desningumai', title: 'Dėlionės', order: 9 },
  // Pratybų kandidatai (founderis 2026-12-20) — kiekviena savo įgūdis: nauja kortelė pradeda nuo ★, ne nuo
  // jau pakilusio bendro „Logikos“ lygio (founderis: „įjungus iškart 4 žvaigždutės???“)
  {
    id: 'layers',
    track: 'preschool',
    topicId: 'formos-desningumai',
    title: 'Kas priekyje',
    order: 10,
  },
  { id: 'overlay', track: 'preschool', topicId: 'formos-desningumai', title: 'Uždėk', order: 11 },
  {
    id: 'snowmen',
    track: 'preschool',
    topicId: 'sudetis-atimtis',
    title: 'Sniego seniai',
    order: 6,
  },
  { id: 'copy', track: 'preschool', topicId: 'formos-desningumai', title: 'Kopijuok', order: 12 },
  // Mat. C1 — erdvės figūros (20 dok. #6)
  {
    id: 'solids',
    track: 'preschool',
    topicId: 'formos-desningumai',
    title: 'Kubas ir rutulys',
    order: 13,
  },
  // Pasaulio pažinimas (2026-12-20)
  { id: 'body', track: 'preschool', topicId: 'pasaulis', title: 'Kūno dalys', order: 1 },
  { id: 'animal-name', track: 'preschool', topicId: 'pasaulis', title: 'Žvėrys', order: 2 },
  { id: 'birds', track: 'preschool', topicId: 'pasaulis', title: 'Paukščiai', order: 3 },
  {
    id: 'water-animals',
    track: 'preschool',
    topicId: 'pasaulis',
    title: 'Vandens gyvūnai',
    order: 3,
  },
  { id: 'bugs', track: 'preschool', topicId: 'pasaulis', title: 'Vabzdžiai', order: 3 },
  { id: 'animal-home', track: 'preschool', topicId: 'pasaulis', title: 'Kur gyvena', order: 4 },
  { id: 'animal-winter', track: 'preschool', topicId: 'pasaulis', title: 'Kaip žiemoja', order: 5 },
  { id: 'animal-baby', track: 'preschool', topicId: 'pasaulis', title: 'Kieno vaikas', order: 6 },
  { id: 'trees', track: 'preschool', topicId: 'pasaulis', title: 'Medžiai', order: 7 },
  { id: 'transport', track: 'preschool', topicId: 'pasaulis', title: 'Transportas', order: 8 },
  { id: 'living', track: 'preschool', topicId: 'pasaulis', title: 'Gyva ir negyva', order: 9 },
  { id: 'seasons', track: 'preschool', topicId: 'pasaulis', title: 'Metų laikai', order: 10 },
  // priešmokyklinio programa, Sveikata A2 (20 dok. #2)
  { id: 'feelings', track: 'preschool', topicId: 'pasaulis', title: 'Jausmai', order: 11 },
  // Kalbinis A6 (20 dok. #3)
  { id: 'opposites', track: 'preschool', topicId: 'pasaulis', title: 'Priešingybės', order: 12 },
  // Gamtamokslinis A3 (20 dok. #4)
  {
    id: 'materials',
    track: 'preschool',
    topicId: 'pasaulis',
    title: 'Daiktai ir medžiagos',
    order: 13,
  },
  // Gamtamokslinis C3 (20 dok. #5)
  { id: 'waste', track: 'preschool', topicId: 'pasaulis', title: 'Rūšiavimas', order: 14 },
  // Visuomeninis B4 (20 dok. #7)
  { id: 'jobs', track: 'preschool', topicId: 'pasaulis', title: 'Profesijos', order: 15 },
  // Gamtamokslinis A1, Visuomeninis C2 (20 dok. #8)
  { id: 'daytime', track: 'preschool', topicId: 'pasaulis', title: 'Paros dalys', order: 16 },
  // Kalbinis B5 (20 dok. #9)
  { id: 'riddles', track: 'preschool', topicId: 'pasaulis', title: 'Mįslės', order: 17 },
  // Pažinimas C1.3, Sveikata B3 (20 dok. #11)
  { id: 'healthy', track: 'preschool', topicId: 'pasaulis', title: 'Sveikata', order: 18 },
  // Kalbinis A3 (20 dok. #12)
  { id: 'listen', track: 'preschool', topicId: 'pasaulis', title: 'Klausymas', order: 19 },
  // Matematinis B4 (20 dok. #10)
  { id: 'chart', track: 'preschool', topicId: 'skaiciai', title: 'Diagrama', order: 20 },
  // Iš gyvenimo (founderis 2026-11-29: „ypač užduotys su realiu panaudojimu“, 09-uzduociu-planas.md G1)
  { id: 'money', track: 'preschool', topicId: 'sudetis-atimtis', title: 'Pinigai', order: 5 },
  // Raidės ir skaitymas (founderis 2026-12-13, 07-kas-toliau.md 3 skyrius)
  { id: 'letters', track: 'preschool', topicId: 'raides', title: 'Raidės', order: 1 },
  { id: 'syllables', track: 'preschool', topicId: 'raides', title: 'Skiemenys', order: 2 },
  { id: 'reading', track: 'preschool', topicId: 'raides', title: 'Skaitymas', order: 3 },
  {
    id: 'story-reading',
    // 1–2 kl. lietuvių kalbos programa B1–B2 — 1 klasės temų ekrane (2026-12-25)
    track: 'grade1',
    topicId: 'klase1',
    title: 'Skaitymo supratimas',
    order: 4,
  },
  // 1 klasė (founderis 2026-12-18: „toliau — kiti lygiai“) — pirmas modulis „Iš ko sudėtas skaičius?“,
  // 13-uzduoteliu-auditas.md „Pirmos klasės pradžia“. Liko „Kur skaičius tiesėje?“ (kitos dvi ištrintos 2026-12-18).
  {
    id: 'place-value',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Dešimtys ir vienetai',
    order: 1,
    curriculumRef: {
      source: 'LT pradinio ugdymo matematikos BP (1–4 kl.)',
      version: '2025-10 išklotinė',
      code: '1 kl. 1.1 — skaičiai iki 100, skaičiaus sandara',
      url: 'https://emokykla.lt/upload/files/2025/10/02/matematikos-bp-1-4-kl-savokos-zymenys-formules.pdf',
    },
  },
  {
    id: 'hundred',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Skaičių lentelė',
    order: 2,
    curriculumRef: {
      source: 'LT pradinio ugdymo matematikos BP (1–4 kl.)',
      version: '2025-10 išklotinė',
      code: '1 kl. 1.1 — skaičiai iki 100, šimtalentė',
      url: 'https://emokykla.lt/upload/files/2025/10/02/matematikos-bp-1-4-kl-savokos-zymenys-formules.pdf',
    },
  },
  {
    id: 'sentence',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Sakinys',
    order: 4,
  },
  {
    id: 'arith100',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Sudėtis ir atimtis iki 100',
    order: 3,
    curriculumRef: {
      source: 'LT pradinio ugdymo matematikos BP (1–4 kl.)',
      version: '2025-10 išklotinė',
      code: '1 kl. — sudėtis ir atimtis iki 100',
      url: 'https://emokykla.lt/upload/files/2025/10/02/matematikos-bp-1-4-kl-savokos-zymenys-formules.pdf',
    },
  },
  {
    id: 'money',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Pinigai',
    order: 5,
    curriculumRef: {
      source: 'LT pradinio ugdymo matematikos BP (1–4 kl.)',
      version: '2025-10 išklotinė',
      code: '1 kl. C2 — finansiniai skaičiavimai',
      url: 'https://emokykla.lt/upload/files/2025/10/02/matematikos-bp-1-4-kl-savokos-zymenys-formules.pdf',
    },
  },
  {
    id: 'capitals',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Didžioji raidė',
    order: 6,
  },
  {
    id: 'time24',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Laikas',
    order: 7,
  },
  {
    id: 'compare100',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Palyginimas iki 100',
    order: 8,
  },
  {
    id: 'sentence-build',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Sakinys',
    order: 9,
  },
  {
    id: 'problem100',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Uždaviniai',
    order: 10,
  },
  {
    id: 'vowels',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Balsės ir priebalsės',
    order: 11,
  },
  {
    id: 'skip-count',
    track: 'grade1',
    topicId: 'klase1',
    title: 'Skaičių seka',
    order: 12,
  },
];

/**
 * Ką reiškia lygis (tėvams ir šalia žvaigždučių sesijoje): „Sudėtis · iki 20“.
 * Tik įgūdžiams, kur lygis tiksliai atitinka skaičių ribą (kitur lygis = keli parametrai, žr. generatorius).
 */
export const LEVEL_LABELS: Record<string, readonly [string, string, string, string, string]> = {
  addition: ['iki 5', 'iki 10', 'iki 10 skaičiais', 'iki 15', 'iki 20'],
  arith100: ['dešimtys', '+ vienetai', '+ dešimtys', 'dviženkliai', 'per dešimtį'],
  'sentence-build': ['3 žodžiai', 'ant, į, po', 'koks?', '5 žodžiai', 'kuris tinka?'],
  'skip-count': ['po 2, po 10', 'po 5', 'atgal', 'trūksta bet kur', 'po 3, po 4'],
  vowels: ['4 raidės', '6 raidės', 'mažosios', 'trumpas žodis', 'ilgas žodis'],
  problem100: ['iki 20', 'dešimtys', '+ vienetai', 'dviženkliai', 'daugiau, mažiau'],
  compare100: ['iki 20', 'iki 50', 'vienetai', 'spąstai', 'su suma'],
  time24: ['iki 12:00', 'po pietų', 'rytas ar vakaras?', 'pusvalandžiai', 'žodžiais'],
  subtraction: ['iki 5', 'iki 10', 'iki 10 skaičiais', 'iki 15', 'iki 20'],
};
export const levelLabel = (skillId: string | undefined, level: number): string | undefined =>
  skillId ? LEVEL_LABELS[skillId]?.[level - 1] : undefined;

/**
 * Pagal amžių — pradinis lygis VISIEMS įgūdžiams (tėvų zona). Amžiaus nesaugom (privacy.md) — tik lygį.
 * Skaičių laiptai: 4–5 m. — iki 5; 5–6 m. — iki 10; 6–7 m. (priešmokyklinė) — iki 10 be paveikslėlių;
 * 7 m. (1 klasė) — iki 15, toliau iki 20. Toliau lygis kyla/krenta pats pagal sesijas.
 */
export const AGE_PRESETS = [
  { label: '4–5 m.', level: 1, note: 'iki 5' },
  { label: '5–6 m.', level: 2, note: 'iki 10' },
  { label: '6–7 m.', level: 3, note: 'iki 10, be paveikslėlių' },
  { label: '7 m. (1 kl.)', level: 4, note: 'iki 15' },
] as const;

/**
 * Naujos užduotys — KIEKVIENAS tipas atskira kortelė (founderis 2026-11-29: „turi būti sujunk taškus ir pan,
 * atskirai kortelės“, ne vėl „visko po truputį“) — tiesiai temų ekrane, ne už 🆕 kortelės.
 * Sesija = tik to tipo užduotys. Lygis skaičiuojamas pagal generatoriaus įgūdį. Ikona — `emoji:<simbolis>`.
 */
export const NEW_TOPICS: (Topic & { generatorId: string })[] = [
  // raidės ir skaitymas (2026-12-13)
  ['rask-raide', 'find-letter', 'Rask raidę', '🅰️'],
  ['raidziu-labirintas', 'letter-maze', 'Raidžių labirintas', '🐜'],
  ['pirmoji-raide', 'first-letter', 'Kokia raide prasideda?', '🐱'],
  ['trukstama-raide', 'missing-letter', 'Trūkstama raidė', '💧'],
  ['skiemenys', 'find-syllable', 'Skiemenys', '🔡'],
  ['sudek-zodi', 'build-word', 'Sudėk žodį', '🧱'],
  ['perskaityk', 'read-word', 'Perskaityk', '📖'],
  ['trumpi-sakiniai', 'read-sentence', 'Trumpi sakiniai', '🛏️'],
  ['kas-turi-kamuoli', 'read-story', 'Kas turi kamuolį?', '⚽', 'grade1'],
  ['skaityk-paspausk', 'read-count', 'Perskaityk ir paspausk', '🍄'],
  // iš pratybų (2026-12-13, founderis: „kaip pratybose“) — pirmos, kad iškart matytųsi
  ['kur-suklydo', 'pattern-error', 'Kur suklydo?', '🔍'],
  ['kur-padeti', 'place-item', 'Kur padėti?', '🪑'],
  ['kas-dingo', 'what-missing', 'Kas dingo?', '🙈'],
  ['simetrija', 'mirror', 'Simetrija', '🦋'],
  ['delione', 'tangram', 'Dėlionė iš figūrų', '🧩'],
  // pratybų kandidatai — founderis 2026-12-20 išsirinko visus keturis
  ['kas-priekyje', 'layers', 'Kas priekyje?', '🧣'],
  ['uzdek', 'overlay-cards', 'Uždėk vieną ant kito', '🪟'],
  ['sniego-seniai', 'snowman-rule', 'Sniego seniai', '⛄'],
  ['kopijuok', 'copy-grid', 'Kopijuok tinklelyje', '🔳'],
  // priešmokyklinio programa, Mat. B2–B3 + skaitmeninė kompetencija (20 dok. #1, 2026-12-22)
  ['robotukas', 'robot-path', 'Nuvesk robotuką', '🤖'],
  ['kubas-rutulys', 'solids', 'Kubas ar rutulys?', '🧊'],
  // pasaulio pažinimas (2026-12-20)
  ['kuno-dalys', 'body-parts', 'Kūno dalys', '👃'],
  // „Kas čia?“ išskaidyta (founderis 2026-12-22: „atskirai paukščiai, atskirai gyvūnai, atskirai vandens“)
  ['kas-cia', 'animal-name', 'Koks žvėris?', '🦊'],
  ['koks-paukstis', 'bird-name', 'Koks paukštis?', '🐦'],
  ['vandens-gyvunai', 'water-name', 'Kas gyvena vandenyje?', '🐟'],
  ['vabzdziai', 'bug-name', 'Vabzdžiai ir mažyliai', '🐞'],
  ['kur-gyvena', 'animal-home', 'Kur gyvena?', '🏡'],
  ['kaip-ziemoja', 'animal-winter', 'Kaip žiemoja?', '❄️'],
  ['kieno-vaikas', 'animal-baby', 'Kieno vaikas?', '🐣'],
  ['koks-medis', 'tree-name', 'Koks medis?', '🌳'],
  ['kuo-keliausi', 'transport', 'Kuo keliausi?', '✈️'],
  ['gyva-negyva', 'living', 'Gyva ar negyva?', '🌱'],
  ['metu-laikai', 'seasons', 'Koks metų laikas?', '🍂'],
  ['jausmai', 'feelings', 'Kaip jaučiasi?', '😊'],
  ['priesingybes', 'opposites', 'Priešingybės', '↔️'],
  ['skesta', 'sink-float', 'Skęsta ar plūduriuoja?', '🛟'],
  ['kur-ismesti', 'waste-sort', 'Kur išmesti?', '♻️'],
  ['kas-ka-dirba', 'jobs', 'Kas ką dirba?', '👩‍🚒'],
  ['diena-naktis', 'daytime', 'Diena ir naktis', '🌙'],
  ['misles', 'riddles', 'Mįslės', '🧩'],
  ['iskylautojai', 'chart', 'Ką rinkosi iškylautojai?', '📊'],
  ['sveika', 'healthy', 'Sveika ar tik kartais?', '🍎'],
  ['klausyk', 'listen', 'Klausyk ir atsakyk', '👂'],
  // iš gyvenimo (2026-11-29)
  ['kas-po-ko', 'sequence-order', 'Kas po ko?', '🐣'],
  ['savaites-dienos', 'weekdays', 'Savaitės dienos', '📅'],
  ['laikrodis', 'clock', 'Laikrodis', '🕒'],
  ['varlyte', 'number-line-hop', 'Varlytė šokinėja', '🐸'],
  ['poros', 'number-pairs', 'Rask poras', '🔟'],
  ['parduotuve', 'shop', 'Parduotuvė', '🛒'],
  ['ka-nupirksi', 'shop-afford', 'Ką nupirksi?', '👛'],
  ['sujunk-taskus', 'connect-dots', 'Sujunk taškus', '✏️'],
  ['labirintas', 'number-maze', 'Skaičių labirintas', '🧭'],
  ['idek-tiek', 'make-count', 'Įdėk tiek, kiek reikia', '🏠'],
  ['kelintas', 'ordinal-position', 'Kelintas eilėje?', '🚂'],
  ['meskiukai', 'size-order', 'Kam kuris tinka?', '🧸'],
  ['seselis', 'shadow-match', 'Kieno šešėlis?', '👤'],
  ['uzdaviniai', 'word-problems', 'Uždaviniai', '🚗'],
  ['kiek-bus', 'tap-result', 'Kiek bus?', '➕'],
  // 1 klasė (2026-12-18) — „Iš ko sudėtas skaičius?“: pagaliukai → strypeliai ir kubeliai → tiesė
  ['kur-tieseje', 'line-place', 'Kur skaičius tiesėje?', '📏', 'grade1'],
  // 1 klasė pagal programą (2026-12-25): šimtalentė — ±1 į šoną, ±10 žemyn / aukštyn
  ['simtalente', 'hundred-chart', 'Skaičių lentelė', '💯', 'grade1'],
  ['iki-simto', 'arith-100', 'Sudėtis ir atimtis iki 100', '➕', 'grade1'],
  ['du-budai', 'pay-twice', 'Sumokėk dviem būdais', '💶', 'grade1'],
  ['kur-vardas', 'find-name', 'Kur vardas?', '🔠', 'grade1'],
  ['laikas', 'time-24', 'Laikas', '⏰', 'grade1'],
  ['zenklai', 'compare-100', 'Daugiau, mažiau ar lygu?', '⚖️', 'grade1'],
  ['sudeliok-sakini', 'build-sentence', 'Sudėliok sakinį', '🧱', 'grade1'],
  ['uzdavinys', 'problem-100', 'Uždavinys', '🧺', 'grade1'],
  ['balses', 'vowels', 'Balsės ir priebalsės', '🔴', 'grade1'],
  ['seka', 'skip-count', 'Skaičių seka', '🔢', 'grade1'],
  // 1–2 kl. kalba D: „Šuo miega.“ ar „Ar šuo miega?“ (2026-12-25)
  ['taskas-klaustukas', 'sentence-end', 'Taškas ar klaustukas?', '❓', 'grade1'],
].map(([id, generatorId, title, emoji, track], i) => ({
  id: id!,
  generatorId: generatorId!,
  track: (track ?? 'preschool') as TrackId,
  title: title!,
  icon: `emoji:${emoji}`,
  order: i,
}));

/**
 * Nuotykiai — ne užduočių sesija, o savas ekranas (prototipai). Kortelė kategorijoje, kaip temos.
 *  - `iskyla` — founderis 2026-12-19 („taip, mažas prototipas“);
 *  - `lobis` — lobių paieška namuose (Notion 2026-12-19 „Surask namuose“);
 *  - `spalvink` — spalvink pagal skaičių (ne sesija: spalvinimo paveikslėlis su skaičiais).
 */
export const ADVENTURES: Record<string, { title: string; emoji: string; href: string }> = {
  iskyla: { title: 'Iškyla', emoji: '🧺', href: '/iskyla' },
  lobis: { title: 'Meškiuko lobis', emoji: '🗝️', href: '/lobis' },
  // scope.md: „Piešimas… Toliau: sujunk taškus, spalvink pagal skaičių“ (2026-12-20)
  spalvink: { title: 'Spalvink pagal skaičių', emoji: '🖍️', href: '/spalvink' },
};

/**
 * Kategorijos temų ekrane (skirtukai) — kortelių per daug vienoje krūvoje (founderis 2026-12-13: „plius kategorijos“).
 * Kaip Dino Mokyklėlė (sritys) ir mūsų 09-uzduociu-planas.md 4 skyrius. Kiekviena kortelė — lygiai vienoje
 * kategorijoje (testas tikrina). `piesti` — ne sesija, o piešimo lenta; `iskyla` — nuotykis.
 */
export const CATEGORIES = [
  {
    id: 'skaiciai',
    title: 'Skaičiai',
    emoji: '🔢',
    cards: [
      'skaiciai',
      'idek-tiek',
      'kelintas',
      'labirintas',
      'sujunk-taskus',
      'spalvink',
      'varlyte',
      'poros',
      'iskylautojai',
    ],
  },
  {
    id: 'sudetis',
    title: 'Sudėtis ir atimtis',
    emoji: '➕',
    cards: ['sudetis-atimtis', 'kiek-bus', 'uzdaviniai', 'sniego-seniai'],
  },
  {
    id: 'logika',
    title: 'Logika ir formos',
    emoji: '🧩',
    cards: [
      'formos-desningumai',
      'robotukas',
      'kubas-rutulys',
      'kur-padeti',
      'delione',
      'kur-suklydo',
      'simetrija',
      'kopijuok',
      'seselis',
      'meskiukai',
      'kas-dingo',
      'uzdek',
    ],
  },
  {
    id: 'gyvenimas',
    title: 'Iš gyvenimo',
    emoji: '🛒',
    cards: [
      'parduotuve',
      'ka-nupirksi',
      'laikrodis',
      'kas-po-ko',
      'savaites-dienos',
      // daiktai vienas ant kito — kaip kasdien (logikoje telefone netilpo)
      'kas-priekyje',
    ],
  },
  {
    // founderis 2026-12-22 išsirinko Codex pasiūlymą: kelių veiksmų misijos su bendra pabaiga (07 dok.)
    // `iskyla`, `lobis` — ne sesija, o nuotykiai (`ADVENTURES`)
    id: 'nuotykiai',
    title: 'Nuotykiai',
    emoji: '🧭',
    cards: ['iskyla', 'lobis'],
  },
  {
    id: 'raides',
    title: 'Raidės',
    emoji: '🔤',
    // sunkumo tvarka: raidės → skiemenys → žodis iš skiemenų → skaitymas (founderis 2026-12-13)
    cards: [
      'raides',
      'rask-raide',
      'raidziu-labirintas',
      'pirmoji-raide',
      'trukstama-raide',
      'skiemenys',
      'sudek-zodi',
      'perskaityk',
      'trumpi-sakiniai',
      'skaityk-paspausk',
    ],
  },
  {
    id: 'pasaulis',
    title: 'Gamta',
    emoji: '🌳',
    // pasaulio pažinimas (founderis 2026-12-20; 19-pasaulis-programa.md); 2026-12-23 padalinta į „Gamta“ ir
    // „Aš ir kiti“ — buvo 15 kortelių. Kortelė „pasaulis“ — visos pasaulio užduotys kartu.
    cards: [
      'pasaulis',
      'koks-medis',
      'gyva-negyva',
      'metu-laikai',
      'diena-naktis',
      'skesta',
      'kur-ismesti',
      'priesingybes',
      'misles',
    ],
  },
  {
    id: 'as-ir-kiti',
    title: 'Aš ir kiti',
    emoji: '🧒',
    cards: ['kuno-dalys', 'jausmai', 'sveika', 'kas-ka-dirba', 'kuo-keliausi', 'klausyk'],
  },
  {
    // founderis 2026-12-22: „atskirai paukščiai, atskirai gyvūnai, atskirai vandens… išplėsti stipriai“
    id: 'gyvunai',
    title: 'Gyvūnai',
    emoji: '🦊',
    cards: [
      'kas-cia',
      'koks-paukstis',
      'vandens-gyvunai',
      'vabzdziai',
      'kur-gyvena',
      'kaip-ziemoja',
      'kieno-vaikas',
    ],
  },
  {
    id: 'kita',
    title: 'Piešti ir kartoti',
    emoji: '🎨',
    cards: ['piesti', 'misrus', 'kartojimas'],
  },
] as const;

/**
 * 1 klasė — atskiras temų ekranas (founderis 2026-12-25: „kada jau pirmai klasei bus užduotys pagal programą?“;
 * pasirinko: klasė renkama pradžios ekrane, matematika ir lietuvių kalba pakaitomis). Kortelės — pagal
 * 1 kl. matematikos programą (18 dok.) ir 1–2 kl. lietuvių kalbos programą (`public/kalbos-planas.html`).
 */
export const GRADE1_CATEGORIES = [
  {
    id: 'k1-matematika',
    title: 'Matematika',
    emoji: '💯',
    cards: [
      'simtalente',
      'seka',
      'zenklai',
      'iki-simto',
      'uzdavinys',
      'du-budai',
      'laikas',
      'kur-tieseje',
    ],
  },
  {
    id: 'k1-kalba',
    title: 'Lietuvių kalba',
    emoji: '📖',
    cards: ['balses', 'sudeliok-sakini', 'kas-turi-kamuoli', 'taskas-klaustukas', 'kur-vardas'],
  },
] as const;

export type Grade = 'darzelis' | 'klase1';
export const GRADES: { id: Grade; title: string; emoji: string; say: string }[] = [
  { id: 'darzelis', title: 'Darželis', emoji: '🧸', say: 'Darželis.' },
  { id: 'klase1', title: '1 klasė', emoji: '🎒', say: 'Pirma klasė.' },
];
export const ALL_CATEGORIES = [...CATEGORIES, ...GRADE1_CATEGORIES] as const;
export const categoriesFor = (grade: Grade) =>
  grade === 'klase1' ? GRADE1_CATEGORIES : CATEGORIES;
export type CategoryId = (typeof ALL_CATEGORIES)[number]['id'];
export const CATEGORY_PHRASES = [
  ...ALL_CATEGORIES.map((c) => `${c.title}.`),
  ...GRADES.map((g) => g.say),
];

/** Temos, sudarytos ne iš įgūdžių, o iš konkrečių užduočių tipų (generatorId). */
/** Kartojimo tema — užduotys parenkamos ne pagal įgūdžius, o pagal tai, kas jau žaista. */
export const REVIEW_TOPIC = 'kartojimas';

export const TOPIC_GENERATORS: Record<string, string[]> = Object.fromEntries(
  NEW_TOPICS.map((t) => [t.id, [t.generatorId]]),
);

export const skillsForTopic = (topicId: string) =>
  topicId === 'misrus'
    ? SKILLS.filter((s) => s.track === 'preschool')
    : SKILLS.filter((s) => s.topicId === topicId).toSorted((a, b) => a.order - b.order);

export const getTopic = (topicId: string): Topic | undefined =>
  TOPICS.find((t) => t.id === topicId) ?? NEW_TOPICS.find((t) => t.id === topicId);

/** Ką balsas pasako paspaudus temos kortelę. Įtraukta į `audio:gen` (TOPIC_PHRASES). */
export const topicSpeech = (topic: Topic): Speech => speak(`${topic.title}.`);

const norm = (s: string) =>
  s
    .toLocaleLowerCase('lt')
    .replaceAll(/[^\p{L}\p{N} ]/gu, '')
    .trim();
/**
 * Ką pasakyti sesijos pradžioje. Atskiro tipo kortelėse (`NEW_TOPICS`) pavadinimas nesakomas — užduoties sakinys
 * pats jį pakartoja („Kur suklydo.“ + „Kur suklydo? Paspausk tą…“; founderis 2026-12-15: „pavadinimą pasako du
 * kartus“). Temose (Skaičiai, Raidės…) — pavadinimas, nebent užduotis juo prasideda.
 */
export const sessionIntro = (topic: Topic | undefined, prompt: Speech): Speech[] =>
  topic &&
  !NEW_TOPICS.some((t) => t.id === topic.id) &&
  !norm(prompt.text).startsWith(norm(topic.title))
    ? [topicSpeech(topic), prompt]
    : [prompt];

export const TOPIC_PHRASES = [
  ...[...TOPICS, ...NEW_TOPICS].map((t) => topicSpeech(t).text),
  ...CATEGORY_PHRASES,
];
