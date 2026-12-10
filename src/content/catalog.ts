import { speak } from '@/engine/speech';
import type { Skill, Speech, Topic } from '@/engine/types';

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
  // Iš gyvenimo (founderis 2026-11-29: „ypač užduotys su realiu panaudojimu“, 09-uzduociu-planas.md G1)
  { id: 'money', track: 'preschool', topicId: 'sudetis-atimtis', title: 'Pinigai', order: 5 },
];

/**
 * Naujos užduotys — KIEKVIENAS tipas atskira kortelė (founderis 2026-11-29: „turi būti sujunk taškus ir pan,
 * atskirai kortelės“, ne vėl „visko po truputį“) — tiesiai temų ekrane, ne už 🆕 kortelės.
 * Sesija = tik to tipo užduotys. Lygis skaičiuojamas pagal generatoriaus įgūdį. Ikona — `emoji:<simbolis>`.
 */
export const NEW_TOPICS: (Topic & { generatorId: string })[] = [
  // iš gyvenimo (2026-11-29) — pirmos, kad founderis iškart matytų
  ['kas-po-ko', 'sequence-order', 'Kas po ko?', '🐣'],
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
].map(([id, generatorId, title, emoji], i) => ({
  id: id!,
  generatorId: generatorId!,
  track: 'preschool',
  title: title!,
  icon: `emoji:${emoji}`,
  order: i,
}));

/** Temos, sudarytos ne iš įgūdžių, o iš konkrečių užduočių tipų (generatorId). */
/** Kartojimo tema — užduotys parenkamos ne pagal įgūdžius, o pagal tai, kas jau žaista. */
export const REVIEW_TOPIC = 'kartojimas';

export const TOPIC_GENERATORS: Record<string, string[]> = Object.fromEntries(
  NEW_TOPICS.map((t) => [t.id, [t.generatorId]]),
);

export const skillsForTopic = (topicId: string) =>
  topicId === 'misrus'
    ? SKILLS
    : SKILLS.filter((s) => s.topicId === topicId).toSorted((a, b) => a.order - b.order);

export const getTopic = (topicId: string): Topic | undefined =>
  TOPICS.find((t) => t.id === topicId) ?? NEW_TOPICS.find((t) => t.id === topicId);

/** Ką balsas pasako paspaudus temos kortelę. Įtraukta į `audio:gen` (TOPIC_PHRASES). */
export const topicSpeech = (topic: Topic): Speech => speak(`${topic.title}.`);
export const TOPIC_PHRASES = [...TOPICS, ...NEW_TOPICS].map((t) => topicSpeech(t).text);
