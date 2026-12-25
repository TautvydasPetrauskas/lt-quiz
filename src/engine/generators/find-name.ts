import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'find-name';

/**
 * „Kur vardas?“ — 1 klasė, lietuvių kalba (founderis 2026-12-25: „pirmai klasei užduotys pagal programą“; 1–2 kl.
 * kalbos programa: didžioji raidė asmenvardžiuose, gyvūnų varduose, vietovardžiuose). Sakinys parašytas VISAS
 * mažosiomis; vaikas paspaudžia žodį, kurį VISADA rašome didžiąja raide (vardą, ne sakinio pradžią — jos tarp
 * variantų nėra).
 * Po atsakymo balsas perskaito sakinį.
 *  L1 žmonių vardai („vakar tomas valgė obuolį“)
 *  L2 gyvūnų vardai („mūsų šuo rudis miega“)
 *  L3 miestai („močiutė gyvena kaune“)
 *  L4 upės, ežerai, šalys
 *  L5 vardas, kuris dar ir daiktas: „rūta pasodino rūtą“ — vardas tik vienas (pagal prasmę)
 * Sakinio pirmas žodis — vardas tik kartais (kad triukas „spausk pirmą“ neveiktų); kiti žodžiai — variantai.
 */
type S = { words: string[]; name: number; text: string };
const s = (text: string, name: string): S => {
  const words = text.replace(/[.?!]$/, '').split(' ');
  const i = words.indexOf(name);
  if (i < 0) {
    throw new Error(`find-name: „${name}“ nėra sakinyje „${text}“`);
  }
  return { words, name: i, text };
};

const L1 = [
  s('Vakar Tomas valgė obuolį.', 'Tomas'),
  s('Rasa piešia namą.', 'Rasa'),
  s('Mano draugas Jonas bėga.', 'Jonas'),
  s('Šiandien Ema skaito knygą.', 'Ema'),
  s('Senelis Petras taiso dviratį.', 'Petras'),
  s('Lukas žaidžia kieme.', 'Lukas'),
  s('Teta Giedrė kepa pyragą.', 'Giedrė'),
  s('Kur dingo mūsų Ugnė?', 'Ugnė'),
  s('Brolis Matas miega lovoje.', 'Matas'),
];
const L2 = [
  s('Mūsų šuo Rudis miega.', 'Rudis'),
  s('Katinas Murkis gaudo pelę.', 'Murkis'),
  s('Arklys Bėris ėda šieną.', 'Bėris'),
  s('Žiogas Šokis šokinėja pievoje.', 'Šokis'),
  s('Mano triušis Pūkas baltas.', 'Pūkas'),
  s('Karvė Margė ganosi pievoje.', 'Margė'),
  s('Šuniukas Reksas garsiai loja.', 'Reksas'),
  s('Papūga Kiki gražiai kalba.', 'Kiki'),
];
const L3 = [
  s('Mano močiutė gyvena Kaune.', 'Kaune'),
  s('Mes važiuojame traukiniu į Vilnių.', 'Vilnių'),
  s('Klaipėda yra prie jūros.', 'Klaipėda'),
  s('Teta atvažiavo traukiniu iš Šiaulių.', 'Šiaulių'),
  s('Vasarą mes būsime Palangoje.', 'Palangoje'),
  s('Panevėžys labai gražus.', 'Panevėžys'),
  s('Mano dėdė dirba Alytuje.', 'Alytuje'),
  s('Ar tu jau buvai Trakuose?', 'Trakuose'),
];
const L4 = [
  s('Nemunas yra didelė upė.', 'Nemunas'),
  s('Vasarą mes maudėmės Plateliuose.', 'Plateliuose'),
  s('Neris teka pro miestą.', 'Neris'),
  s('Didelis lėktuvas skrenda į Latviją.', 'Latviją'),
  s('Senelis dažnai žvejoja Dusioje.', 'Dusioje'),
  s('Mano draugė gyvena Lenkijoje.', 'Lenkijoje'),
  s('Prie Šventosios auga ąžuolai.', 'Šventosios'),
  s('Lietuva yra mūsų šalis.', 'Lietuva'),
];
/** Vardas, kuris sutampa su daiktavardžiu — sprendžiama pagal prasmę. */
const L5 = [
  s('Rūta pasodino rūtą.', 'Rūta'),
  s('Ant žolės Rasa mato rasą.', 'Rasa'),
  s('Gintaras rado gintarą.', 'Gintaras'),
  s('Vėjas pūtė, o Vėjūnas bėgo.', 'Vėjūnas'),
  s('Aušra matė aušrą.', 'Aušra'),
  s('Mama Daina dainuoja dainą.', 'Daina'),
  s('Linas pasėjo liną.', 'Linas'),
  s('Ar Jūratė matė jūrą?', 'Jūratė'),
];
const LEVELS: Record<number, S[]> = { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5 };

export const FIND_NAME_PROMPT = 'Perskaityk. Kurį žodį visada rašome didžiąja raide?';
/** Didžiausias variantų skaičius (plytelės telefone telpa po 2 eilėje). */
const MAX_OPTIONS = 4;

export const findName: Generator = {
  id: ID,
  skillId: 'capitals',
  title: 'Kur vardas?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const sent = rng.pick(levelParams(LEVELS, level, ID));
    const lower = sent.words.map((w) => w.toLocaleLowerCase('lt'));
    // variantai: vardas + kiti žodžiai (be trumpų „į“, „o“, „ar“ — jie nieko nemoko), iki 4
    // sakinio pirmas žodis irgi rašomas didžiąja (sakinio pradžia) — variantu nerodomas, nebent jis ir yra vardas
    const clean = lower.map((w) => w.replace(/[,.?!]/g, ''));
    const others = rng.shuffle(
      clean
        .map((w, i) => ({ w, i }))
        .filter(({ w, i }) => i !== sent.name && i !== 0 && w.length > 2),
    );
    const picked = rng.shuffle([
      { w: clean[sent.name]!, i: sent.name },
      ...others.slice(0, MAX_OPTIONS - 1),
    ]);
    const options = picked.map((p) => ({
      id: `w${p.i}`,
      item: { kind: 'word' as const, value: p.w },
    }));
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(FIND_NAME_PROMPT),
      variety: sent.text,
      visual: { kind: 'word', text: lower.join(' ') },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: `w${sent.name}` },
      explain: speak(sent.text),
    };
  },
  phrases() {
    return [FIND_NAME_PROMPT, ...Object.values(LEVELS).flatMap((l) => l.map((x) => x.text))];
  },
};
