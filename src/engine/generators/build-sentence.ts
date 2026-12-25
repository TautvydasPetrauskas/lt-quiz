import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'build-sentence';

/**
 * „Sudėliok sakinį“ — 1 klasė, lietuvių kalba (1–2 kl. D3: sakinys, didžioji raidė, sakinio pabaigos ženklas).
 * Žodžiai išmėtyti plytelėse; vaikas spaudžia iš eilės. Didžioji raidė — pradžia, taškas — pabaiga.
 * Lietuvių kalboje žodžių tvarka laisva („Pieną geria katė.“ irgi sakinys), todėl sakiniai parinkti taip, kad,
 * žinant pradžią ir pabaigą, liktų TIK viena gera tvarka: būdvardis prie daiktavardžio, prielinksnis prieš
 * savo daiktavardį („ant kėdės“, ne „ant miega“).
 *  L1 3 žodžiai: Katė geria pieną.
 *  L2 4 su prielinksniu: Katė miega ant kėdės.
 *  L3 4 su būdvardžiu: Mažas šuo graužia kaulą.
 *  L4 5: Rudas šuo bėga į mišką.
 *  L5 + vienas žodis ne ta forma (kaulas / kaulą, Maža / Mažas brolis) — reikia išgirsti, kuris tinka
 */
type S = { text: string; extra?: string };
const L1: S[] = [
  { text: 'Katė geria pieną.' },
  { text: 'Šuo graužia kaulą.' },
  { text: 'Mama kepa pyragą.' },
  { text: 'Tėtis skaito knygą.' },
  { text: 'Brolis valgo obuolį.' },
  { text: 'Sesė piešia namą.' },
  { text: 'Senelis kasa daržą.' },
  { text: 'Vaikai žaidžia kieme.' },
  { text: 'Močiutė mezga kojines.' },
];
const L2: S[] = [
  { text: 'Katė miega ant kėdės.' },
  { text: 'Šuo bėga į mišką.' },
  { text: 'Paukštis tupi ant šakos.' },
  { text: 'Vaikai eina į mokyklą.' },
  { text: 'Mama grįžta iš darbo.' },
  { text: 'Kamuolys rieda po stalu.' },
  { text: 'Pelė slepiasi po lova.' },
  { text: 'Lėktuvas skrenda virš miesto.' },
  { text: 'Antis plaukia prie kranto.' },
];
const L3: S[] = [
  { text: 'Mažas šuo graužia kaulą.' },
  { text: 'Pilka katė gaudo pelę.' },
  { text: 'Mažas brolis valgo košę.' },
  { text: 'Didelis lėktuvas skrenda aukštai.' },
  { text: 'Linksmas klounas pučia balioną.' },
  { text: 'Geltona saulė šildo žemę.' },
  { text: 'Sena močiutė mezga kojines.' },
  { text: 'Greitas traukinys važiuoja toli.' },
];
const L4: S[] = [
  { text: 'Rudas šuo bėga į mišką.' },
  { text: 'Maža katė miega ant kilimo.' },
  { text: 'Mažas paukštis tupi ant šakos.' },
  { text: 'Balta antis plaukia prie kranto.' },
  { text: 'Raudonas kamuolys rieda po stalu.' },
  { text: 'Didelis autobusas važiuoja į miestą.' },
  { text: 'Pilka pelė slepiasi po lova.' },
  { text: 'Linksmi vaikai eina į mokyklą.' },
];
/** `extra` — tas pats žodis kita forma: vietoj jo sakinys nebūtų taisyklingas. */
const L5: S[] = [
  { text: 'Šuo graužia kaulą.', extra: 'kaulas.' },
  { text: 'Mama kepa pyragą.', extra: 'pyragas.' },
  { text: 'Katė miega ant kėdės.', extra: 'kėdė.' },
  { text: 'Vaikai eina į mokyklą.', extra: 'mokykla.' },
  { text: 'Mažas brolis valgo košę.', extra: 'Maža' },
  { text: 'Pilka katė gaudo pelę.', extra: 'Pilkas' },
  { text: 'Paukštis tupi ant šakos.', extra: 'šaka.' },
  { text: 'Rudas šuo bėga į mišką.', extra: 'miškas.' },
  { text: 'Tėtis skaito knygą.', extra: 'knyga.' },
];
const LEVELS: Record<number, S[]> = { 1: L1, 2: L2, 3: L3, 4: L4, 5: L5 };

export const BUILD_SENTENCE_PROMPT = 'Sudėliok sakinį.';

export const buildSentence: Generator = {
  id: ID,
  skillId: 'sentence-build',
  title: 'Sudėliok sakinį',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const s = rng.pick(levelParams(LEVELS, level, ID));
    const words = s.text.split(' ').map((w, i) => ({ id: `w${i}`, w }));
    const all = [...words, ...(s.extra ? [{ id: 'x0', w: s.extra }] : [])];
    // ne tokia tvarka, kad sakinys susidėtų spaudžiant iš eilės (iš kairės ar iš dešinės)
    const trivial = (xs: typeof all) => {
      const pos = words.map((t) => xs.indexOf(t));
      return pos.every((p, i) => p === i) || pos.every((p, i) => p === xs.length - 1 - i);
    };
    let shuffled = rng.shuffle(all);
    for (let i = 0; i < 20 && trivial(shuffled); i++) {
      shuffled = rng.shuffle(all);
    }
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(BUILD_SENTENCE_PROMPT),
      variety: s.text,
      visual: { kind: 'none' },
      interaction: {
        kind: 'orderSlots',
        options: shuffled.map((t) => ({ id: t.id, item: { kind: 'word', value: t.w } })),
      },
      solution: { kind: 'order', ids: words.map((t) => t.id) },
      explain: speak(s.text),
    };
  },
  phrases() {
    return [BUILD_SENTENCE_PROMPT, ...Object.values(LEVELS).flatMap((l) => l.map((s) => s.text))];
  },
};
