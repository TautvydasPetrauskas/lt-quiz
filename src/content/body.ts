import type { SvgShape } from './coloring-kit';

/**
 * „Kūno dalys“ (pasaulio pažinimas, founderis 2026-12-20: „reikia kūno dalių 5 metų vaikui“). Vaikas — piešiamas
 * SVG kodu (kaip spalvinimo paveikslėliai, assets.md): kiekviena dalis — atskiras plotas, paspaudus žinoma, kas.
 *
 * viewBox 0 0 200 290, „čibi“ proporcijos (didelė galva — veido dalys didelės, pirštu pataikoma).
 * Tvarka svarbi: vėliau aprašytas plotas viršuje. `hit` — nematomas didesnis pataikymo ratas mažoms dalims
 * (nosis, burna, alkūnė): telefone 5-mečio pirštas platesnis nei nosis.
 * Vienas plotas gali būti kelios dalys: delnas — ir „ranka“, kelis — ir „koja“, akis — ir „galva“.
 */
export type BodyPart =
  | 'galva'
  | 'plaukai'
  | 'ausis'
  | 'akis'
  | 'nosis'
  | 'burna'
  | 'skruostas'
  | 'kaklas'
  | 'pilvas'
  | 'ranka'
  | 'alkūnė'
  | 'delnas'
  | 'koja'
  | 'kelis'
  | 'pėda'
  // founderis 2026-12-21: „antram lvl daug kartojasi“ — ★★★ smulkesnės dalys
  | 'kakta'
  | 'petys'
  | 'krūtinė'
  | 'pirštai'
  | 'šlaunis'
  | 'blauzda';

export type BodyRegion = SvgShape & {
  id: string;
  parts: BodyPart[];
  fill: string;
  hit?: { cx: number; cy: number; r: number };
};

const SKIN = '#FFD9B8';
const SHIRT = '#7DDDE8';
const PANTS = '#3E63DD';
const HAIR = '#9A5B34';
const SHOE = '#E5484D';

export const BODY_REGIONS: BodyRegion[] = [
  // kojos (už marškinėlių)
  {
    id: 'leg-l',
    parts: ['koja'],
    fill: PANTS,
    tag: 'rect',
    x: 72,
    y: 196,
    width: 24,
    height: 70,
    rx: 8,
  },
  {
    id: 'leg-r',
    parts: ['koja'],
    fill: PANTS,
    tag: 'rect',
    x: 104,
    y: 196,
    width: 24,
    height: 70,
    rx: 8,
  },
  // šlaunys ir blauzdos — virš kojų, po keliais
  {
    id: 'thigh-l',
    parts: ['šlaunis', 'koja'],
    fill: PANTS,
    tag: 'rect',
    x: 72,
    y: 200,
    width: 24,
    height: 24,
    rx: 6,
  },
  {
    id: 'thigh-r',
    parts: ['šlaunis', 'koja'],
    fill: PANTS,
    tag: 'rect',
    x: 104,
    y: 200,
    width: 24,
    height: 24,
    rx: 6,
  },
  {
    id: 'shin-l',
    parts: ['blauzda', 'koja'],
    fill: PANTS,
    tag: 'rect',
    x: 72,
    y: 244,
    width: 24,
    height: 18,
    rx: 6,
  },
  {
    id: 'shin-r',
    parts: ['blauzda', 'koja'],
    fill: PANTS,
    tag: 'rect',
    x: 104,
    y: 244,
    width: 24,
    height: 18,
    rx: 6,
  },
  {
    id: 'knee-l',
    parts: ['kelis', 'koja'],
    fill: PANTS,
    tag: 'circle',
    cx: 84,
    cy: 234,
    r: 9,
    hit: { cx: 84, cy: 234, r: 13 },
  },
  {
    id: 'knee-r',
    parts: ['kelis', 'koja'],
    fill: PANTS,
    tag: 'circle',
    cx: 116,
    cy: 234,
    r: 9,
    hit: { cx: 116, cy: 234, r: 13 },
  },
  {
    id: 'foot-l',
    parts: ['pėda', 'koja'],
    fill: SHOE,
    tag: 'ellipse',
    cx: 80,
    cy: 272,
    rx: 20,
    ry: 10,
  },
  {
    id: 'foot-r',
    parts: ['pėda', 'koja'],
    fill: SHOE,
    tag: 'ellipse',
    cx: 120,
    cy: 272,
    rx: 20,
    ry: 10,
  },
  // rankos
  {
    id: 'arm-l',
    parts: ['ranka'],
    fill: SHIRT,
    tag: 'polygon',
    points: '66,146 34,188 48,198 76,164',
  },
  {
    id: 'arm-r',
    parts: ['ranka'],
    fill: SHIRT,
    tag: 'polygon',
    points: '134,146 166,188 152,198 124,164',
  },
  {
    id: 'elbow-l',
    parts: ['alkūnė', 'ranka'],
    fill: SHIRT,
    tag: 'circle',
    cx: 52,
    cy: 174,
    r: 7,
    hit: { cx: 52, cy: 174, r: 12 },
  },
  {
    id: 'elbow-r',
    parts: ['alkūnė', 'ranka'],
    fill: SHIRT,
    tag: 'circle',
    cx: 148,
    cy: 174,
    r: 7,
    hit: { cx: 148, cy: 174, r: 12 },
  },
  {
    id: 'hand-l',
    parts: ['delnas', 'pirštai', 'ranka'],
    fill: SKIN,
    tag: 'circle',
    cx: 38,
    cy: 204,
    r: 13,
  },
  {
    id: 'hand-r',
    parts: ['delnas', 'pirštai', 'ranka'],
    fill: SKIN,
    tag: 'circle',
    cx: 162,
    cy: 204,
    r: 13,
  },
  // liemuo
  {
    id: 'neck',
    parts: ['kaklas'],
    fill: SKIN,
    tag: 'rect',
    x: 89,
    y: 124,
    width: 22,
    height: 20,
    rx: 4,
  },
  {
    id: 'body',
    parts: ['pilvas'],
    fill: SHIRT,
    tag: 'rect',
    x: 62,
    y: 140,
    width: 76,
    height: 66,
    rx: 18,
  },
  {
    id: 'chest',
    parts: ['krūtinė'],
    fill: SHIRT,
    tag: 'rect',
    x: 70,
    y: 142,
    width: 60,
    height: 26,
    rx: 12,
  },
  {
    id: 'shoulder-l',
    parts: ['petys'],
    fill: SHIRT,
    tag: 'circle',
    cx: 68,
    cy: 148,
    r: 8,
    hit: { cx: 68, cy: 148, r: 11 },
  },
  {
    id: 'shoulder-r',
    parts: ['petys'],
    fill: SHIRT,
    tag: 'circle',
    cx: 132,
    cy: 148,
    r: 8,
    hit: { cx: 132, cy: 148, r: 11 },
  },
  // galva
  { id: 'ear-l', parts: ['ausis', 'galva'], fill: SKIN, tag: 'circle', cx: 46, cy: 80, r: 13 },
  { id: 'ear-r', parts: ['ausis', 'galva'], fill: SKIN, tag: 'circle', cx: 154, cy: 80, r: 13 },
  { id: 'face', parts: ['galva'], fill: SKIN, tag: 'circle', cx: 100, cy: 78, r: 52 },
  {
    id: 'hair',
    parts: ['plaukai', 'galva'],
    fill: HAIR,
    tag: 'path',
    d: 'M48 74 C 46 30, 76 20, 100 20 C 124 20, 154 30, 152 74 C 140 56, 120 48, 100 52 C 82 48, 60 56, 48 74 Z',
  },
  {
    id: 'forehead',
    parts: ['kakta', 'galva'],
    fill: SKIN,
    tag: 'ellipse',
    cx: 100,
    cy: 62,
    rx: 24,
    ry: 7,
  },
  {
    id: 'eye-l',
    parts: ['akis', 'galva'],
    fill: '#2B2540',
    tag: 'ellipse',
    cx: 80,
    cy: 80,
    rx: 7,
    ry: 9,
    hit: { cx: 80, cy: 80, r: 12 },
  },
  {
    id: 'eye-r',
    parts: ['akis', 'galva'],
    fill: '#2B2540',
    tag: 'ellipse',
    cx: 120,
    cy: 80,
    rx: 7,
    ry: 9,
    hit: { cx: 120, cy: 80, r: 12 },
  },
  {
    id: 'cheek-l',
    parts: ['skruostas', 'galva'],
    fill: '#FF9DB5',
    tag: 'circle',
    cx: 68,
    cy: 100,
    r: 8,
    hit: { cx: 68, cy: 100, r: 12 },
  },
  {
    id: 'cheek-r',
    parts: ['skruostas', 'galva'],
    fill: '#FF9DB5',
    tag: 'circle',
    cx: 132,
    cy: 100,
    r: 8,
    hit: { cx: 132, cy: 100, r: 12 },
  },
  {
    id: 'nose',
    parts: ['nosis', 'galva'],
    fill: '#F0B48C',
    tag: 'ellipse',
    cx: 100,
    cy: 96,
    rx: 7,
    ry: 6,
    hit: { cx: 100, cy: 95, r: 11 },
  },
  {
    id: 'mouth',
    parts: ['burna', 'galva'],
    fill: '#E5484D',
    tag: 'path',
    d: 'M86 110 Q 100 126 114 110 Z',
    hit: { cx: 100, cy: 115, r: 12 },
  },
];

/** Galininkas („Paspausk nosį“) ir vardininkas („Čia nosis!“). */
export const PART_WORDS: Record<BodyPart, { acc: string; nom: string }> = {
  galva: { acc: 'galvą', nom: 'galva' },
  plaukai: { acc: 'plaukus', nom: 'plaukai' },
  ausis: { acc: 'ausį', nom: 'ausis' },
  akis: { acc: 'akį', nom: 'akis' },
  nosis: { acc: 'nosį', nom: 'nosis' },
  burna: { acc: 'burną', nom: 'burna' },
  skruostas: { acc: 'skruostą', nom: 'skruostas' },
  kaklas: { acc: 'kaklą', nom: 'kaklas' },
  pilvas: { acc: 'pilvą', nom: 'pilvas' },
  ranka: { acc: 'ranką', nom: 'ranka' },
  alkūnė: { acc: 'alkūnę', nom: 'alkūnė' },
  delnas: { acc: 'delną', nom: 'delnas' },
  koja: { acc: 'koją', nom: 'koja' },
  kelis: { acc: 'kelį', nom: 'kelis' },
  pėda: { acc: 'pėdą', nom: 'pėda' },
  kakta: { acc: 'kaktą', nom: 'kakta' },
  petys: { acc: 'petį', nom: 'petys' },
  krūtinė: { acc: 'krūtinę', nom: 'krūtinė' },
  pirštai: { acc: 'pirštus', nom: 'pirštai' },
  šlaunis: { acc: 'šlaunį', nom: 'šlaunis' },
  blauzda: { acc: 'blauzdą', nom: 'blauzda' },
};

/** Kam reikalinga (★★★★–★★★★★): „Kuo girdime?“ → ausis. */
export const PART_USES: { ask: string; part: BodyPart }[] = [
  { ask: 'Kuo uodžiame kvapus?', part: 'nosis' },
  { ask: 'Kuo girdime?', part: 'ausis' },
  { ask: 'Kuo žiūrime?', part: 'akis' },
  { ask: 'Kuo valgome?', part: 'burna' },
  { ask: 'Kuo vaikštome?', part: 'koja' },
  { ask: 'Kuo piešiame?', part: 'ranka' },
  { ask: 'Ant ko užsidedame kepurę?', part: 'galva' },
  { ask: 'Ką apsivyniojame šaliku?', part: 'kaklas' },
  { ask: 'Ką sušukuojame šukomis?', part: 'plaukai' },
  { ask: 'Kuo plojame?', part: 'delnas' },
  // founderis 2026-12-21: daugiau ir sunkesnių (PU: „pažįsta aplinką per pojūčius“; 1 kl. kūno dalys ir jutimo organai)
  { ask: 'Kuo ragaujame?', part: 'burna' },
  { ask: 'Kur mūvime batus?', part: 'pėda' },
  { ask: 'Kur sulinksta ranka?', part: 'alkūnė' },
  { ask: 'Kur sulinksta koja?', part: 'kelis' },
  { ask: 'Kur mūvime žiedą?', part: 'pirštai' },
  { ask: 'Ant ko dedame akinius?', part: 'nosis' },
  { ask: 'Kas parausta, kai šalta?', part: 'skruostas' },
  { ask: 'Ant ko nešiojame kuprinę?', part: 'petys' },
  { ask: 'Kur plaka širdis?', part: 'krūtinė' },
  { ask: 'Ką suraukiame, kai pykstame?', part: 'kakta' },
  { ask: 'Kur nukeliauja maistas?', part: 'pilvas' },
];

export const regionParts = (regionId: string): BodyPart[] =>
  BODY_REGIONS.find((r) => r.id === regionId)?.parts ?? [];

/**
 * Spaudžiamos vietos ant iliustracijos `public/sprites/ill-kuno-dalys.webp` (512×512, išmatuota 2026-12-20).
 * `id` — tie patys kaip `BODY_REGIONS` (dalys iš ten). Tvarka: dideli pirma, maži viršuje.
 * Plotai šiek tiek didesni už piešinį — 5-mečio pirštas platesnis nei nosis.
 */
export const BODY_IMAGE = { src: '/sprites/ill-kuno-dalys.webp', viewBox: '115 40 275 432' };
export const BODY_HOTSPOTS: (SvgShape & { id: string })[] = [
  { id: 'leg-l', tag: 'rect', x: 190, y: 297, width: 54, height: 125, rx: 10 },
  { id: 'leg-r', tag: 'rect', x: 246, y: 297, width: 54, height: 125, rx: 10 },
  { id: 'body', tag: 'rect', x: 198, y: 205, width: 94, height: 92, rx: 12 },
  // krūtinė — viršutinė marškinėlių pusė (pilvas lieka apačioje)
  { id: 'chest', tag: 'rect', x: 204, y: 209, width: 82, height: 40, rx: 10 },
  { id: 'arm-l', tag: 'polygon', points: '198,218 168,262 150,286 166,298 188,272 208,244' },
  { id: 'arm-r', tag: 'polygon', points: '292,218 322,262 340,286 324,298 302,272 282,244' },
  { id: 'shoulder-l', tag: 'circle', cx: 206, cy: 222, r: 13 },
  { id: 'shoulder-r', tag: 'circle', cx: 285, cy: 222, r: 13 },
  { id: 'hair', tag: 'ellipse', cx: 245, cy: 84, rx: 66, ry: 28 },
  { id: 'face', tag: 'ellipse', cx: 245, cy: 146, rx: 54, ry: 46 },
  { id: 'forehead', tag: 'ellipse', cx: 245, cy: 114, rx: 34, ry: 10 },
  { id: 'neck', tag: 'ellipse', cx: 245, cy: 196, rx: 16, ry: 9 },
  { id: 'ear-l', tag: 'circle', cx: 182, cy: 150, r: 14 },
  { id: 'ear-r', tag: 'circle', cx: 306, cy: 150, r: 14 },
  { id: 'thigh-l', tag: 'rect', x: 192, y: 299, width: 50, height: 46, rx: 8 },
  { id: 'thigh-r', tag: 'rect', x: 248, y: 299, width: 50, height: 46, rx: 8 },
  { id: 'shin-l', tag: 'rect', x: 194, y: 384, width: 46, height: 36, rx: 8 },
  { id: 'shin-r', tag: 'rect', x: 250, y: 384, width: 46, height: 36, rx: 8 },
  { id: 'knee-l', tag: 'circle', cx: 213, cy: 365, r: 16 },
  { id: 'knee-r', tag: 'circle', cx: 277, cy: 365, r: 16 },
  { id: 'foot-l', tag: 'ellipse', cx: 196, cy: 440, rx: 32, ry: 17 },
  { id: 'foot-r', tag: 'ellipse', cx: 293, cy: 440, rx: 32, ry: 17 },
  { id: 'hand-l', tag: 'circle', cx: 146, cy: 300, r: 22 },
  { id: 'hand-r', tag: 'circle', cx: 344, cy: 298, r: 22 },
  { id: 'elbow-l', tag: 'circle', cx: 182, cy: 261, r: 13 },
  { id: 'elbow-r', tag: 'circle', cx: 308, cy: 261, r: 13 },
  { id: 'cheek-l', tag: 'circle', cx: 208, cy: 160, r: 11 },
  { id: 'cheek-r', tag: 'circle', cx: 281, cy: 158, r: 11 },
  { id: 'eye-l', tag: 'circle', cx: 220, cy: 141, r: 14 },
  { id: 'eye-r', tag: 'circle', cx: 268, cy: 141, r: 14 },
  { id: 'mouth', tag: 'ellipse', cx: 245, cy: 174, rx: 22, ry: 12 },
  // nosis — didžiausia, kiek leidžia akys ir burna (telefone gulsčiai figūra maža; Codex patikra 2026-12-20)
  { id: 'nose', tag: 'circle', cx: 244, cy: 154, r: 13 },
];
