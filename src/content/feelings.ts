/**
 * Jausmai (priešmokyklinio programa, Sveikata A2: „džiaugsmas, liūdesys, pyktis, baimė, nuostaba“; 20 dok. #2).
 * Veidukai piešiami SVG kodu (`components/FaceView.tsx`), ne generuojami — kad išraiška būtų tiksli ir vienoda.
 */
export type Feeling = 'happy' | 'sad' | 'angry' | 'scared' | 'surprised';
export type Who = 'boy' | 'girl' | 'bear' | 'cat';

export const FEELINGS: Feeling[] = ['happy', 'sad', 'angry', 'scared', 'surprised'];
export const WHOS: Who[] = ['boy', 'girl', 'bear', 'cat'];

/** Būdvardžiai: vyr. g., mot. g., dgs. (vyr. — mišriai porai „Abu …“). */
export const FEELING_ADJ: Record<Feeling, { m: string; f: string; pl: string }> = {
  happy: { m: 'linksmas', f: 'linksma', pl: 'linksmi' },
  sad: { m: 'liūdnas', f: 'liūdna', pl: 'liūdni' },
  angry: { m: 'piktas', f: 'pikta', pl: 'pikti' },
  scared: { m: 'išsigandęs', f: 'išsigandusi', pl: 'išsigandę' },
  surprised: { m: 'nustebęs', f: 'nustebusi', pl: 'nustebę' },
};

export const WHO_FORMS: Record<
  Who,
  { nom: string; gen: string; dat: string; gender: 'm' | 'f'; which: string; pron: string }
> = {
  boy: {
    nom: 'berniukas',
    gen: 'berniuko',
    dat: 'berniukui',
    gender: 'm',
    which: 'Kuris',
    pron: 'jis',
  },
  girl: {
    nom: 'mergaitė',
    gen: 'mergaitės',
    dat: 'mergaitei',
    gender: 'f',
    which: 'Kuri',
    pron: 'ji',
  },
  bear: {
    nom: 'meškiukas',
    gen: 'meškiuko',
    dat: 'meškiukui',
    gender: 'm',
    which: 'Kuris',
    pron: 'jis',
  },
  cat: {
    nom: 'kačiukas',
    gen: 'kačiuko',
    dat: 'kačiukui',
    gender: 'm',
    which: 'Kuris',
    pron: 'jis',
  },
};

/**
 * Situacijos (vaikui balsu): `{nom}`, `{gen}`, `{dat}` — berniukas / mergaitė. `exclude` — jausmai, kurie čia irgi
 * tiktų (gavus šuniuką galima ir nustebti), todėl tarp variantų jų nerodom: teisingas visada vienintelis.
 * `clear` — akivaizdžios (★★★); kitos — ★★★★★.
 */
export type Situation = { text: string; feeling: Feeling; exclude: Feeling[]; clear: boolean };

export const SITUATIONS: Situation[] = [
  { text: '{Dat} padovanojo šuniuką.', feeling: 'happy', exclude: ['surprised'], clear: true },
  {
    text: '{Dat} šiandien gimtadienis, atėjo draugai.',
    feeling: 'happy',
    exclude: ['surprised'],
    clear: true,
  },
  { text: 'Tėtis supa {acc} sūpuoklėse.', feeling: 'happy', exclude: [], clear: false },
  { text: '{Gen} ledai nukrito ant žemės.', feeling: 'sad', exclude: ['angry'], clear: true },
  { text: '{Gen} mėgstamas žaislas sulūžo.', feeling: 'sad', exclude: ['angry'], clear: true },
  {
    text: 'Draugas išvažiavo, ir {dat} nėra su kuo žaisti.',
    feeling: 'sad',
    exclude: [],
    clear: false,
  },
  { text: 'Kažkas tyčia sugriovė {gen} bokštą.', feeling: 'angry', exclude: ['sad'], clear: true },
  {
    text: 'Brolis atėmė iš {gen} žaislą ir nebeduoda.',
    feeling: 'angry',
    exclude: ['sad'],
    clear: true,
  },
  {
    text: 'Draugas tyčia suplėšė {gen} piešinį.',
    feeling: 'angry',
    exclude: ['sad'],
    clear: false,
  },
  {
    text: 'Naktį {dat} prisisapnavo baisus sapnas.',
    feeling: 'scared',
    exclude: ['sad'],
    clear: true,
  },
  {
    text: 'Prie {gen} pribėgo didelis lojantis šuo.',
    feeling: 'scared',
    exclude: ['surprised'],
    clear: true,
  },
  {
    text: 'Tamsoje {nom} išgirdo keistą garsą.',
    feeling: 'scared',
    exclude: ['surprised'],
    clear: false,
  },
  {
    text: '{Nom} pažiūrėjo pro langą, o kieme stovi dramblys!',
    feeling: 'surprised',
    exclude: ['happy', 'scared'],
    clear: false,
  },
  {
    text: '{Nom} atidarė dėžutę, o joje dar viena dėžutė!',
    feeling: 'surprised',
    exclude: ['happy'],
    clear: false,
  },
  {
    text: 'Žiemą {nom} pamatė sniege žydinčią gėlę.',
    feeling: 'surprised',
    exclude: ['happy'],
    clear: false,
  },
];

/** Vaikui skirtos formos situacijose (galininkas — „supa berniuką“). */
const ACC: Record<'boy' | 'girl', string> = { boy: 'berniuką', girl: 'mergaitę' };

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);

export function situationText(s: Situation, who: 'boy' | 'girl'): string {
  const f = WHO_FORMS[who];
  return s.text
    .replace('{Nom}', cap(f.nom))
    .replace('{nom}', f.nom)
    .replace('{Gen}', cap(f.gen))
    .replace('{gen}', f.gen)
    .replace('{Dat}', cap(f.dat))
    .replace('{dat}', f.dat)
    .replace('{acc}', ACC[who]);
}
