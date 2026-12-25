import type { SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option, Task } from '../types';
import { levelParams } from './helpers';

const ID = 'read-story';

/**
 * „Kas turi kamuolį?“ (07 dok., kalbos-planas.html): skaitomi susiję sakiniai.
 * Istorija iki atsakymo NEĮGARSINAMA. Klausimas ir paaiškinimas įgarsinti.
 * Paveikslėliai nerodo, kas turi kamuolį: atsakymą reikia rasti tekste.
 *
 * ★ du sakiniai didžiosiomis, perdavimas; ★★ + „rodo“ (kamuolys lieka pas turėtoją).
 * ★★★ mažosiomis, pradžia / dabar; ★★★★ trys sakiniai, duoda / rodo po perdavimo.
 * ★★★★★ trys sakiniai, atkurk visų trijų turėtojų eilę.
 * Atskiras įgūdis: pavienių žodžių skaitymo lygis neperkeliamas istorijoms.
 */
const ACTORS = {
  cat: { nom: 'katė', dat: 'katei', pronoun: 'Ji' },
  dog: { nom: 'šuo', dat: 'šuniui', pronoun: 'Jis' },
  fox: { nom: 'lapė', dat: 'lapei', pronoun: 'Ji' },
  hare: { nom: 'kiškis', dat: 'kiškiui', pronoun: 'Jis' },
} satisfies Partial<Record<SpriteId, { nom: string; dat: string; pronoun: string }>>;
type Actor = keyof typeof ACTORS;
type Mode = 'give' | 'show';
type Question = 'now' | 'start' | 'order';

// Bent aštuonios skirtingos istorijos kiekviename lygyje, ribotas paaiškinimų garso failų skaičius.
const CAST: readonly (readonly [Actor, Actor, Actor])[] = [
  ['cat', 'dog', 'fox'],
  ['dog', 'cat', 'hare'],
  ['fox', 'hare', 'cat'],
  ['hare', 'fox', 'dog'],
  ['cat', 'fox', 'hare'],
  ['dog', 'hare', 'fox'],
  ['fox', 'dog', 'cat'],
  ['hare', 'cat', 'dog'],
];

const LEVELS: Record<
  Level,
  { upper: boolean; three: boolean; show: boolean; questions: Question[] }
> = {
  1: { upper: true, three: false, show: false, questions: ['now'] },
  2: { upper: true, three: false, show: true, questions: ['now'] },
  3: { upper: false, three: false, show: true, questions: ['now', 'start'] },
  4: { upper: false, three: true, show: true, questions: ['now', 'start'] },
  5: { upper: false, three: true, show: false, questions: ['order'] },
};

const PROMPTS: Record<Question, string> = {
  now: 'Perskaityk. Kas dabar turi kamuolį?',
  start: 'Perskaityk. Kas turėjo kamuolį pradžioje?',
  order: 'Perskaityk. Kas turėjo kamuolį? Sudėk gyvūnus iš eilės.',
};

function story(cast: readonly [Actor, Actor, Actor], three: boolean, mode: Mode) {
  const [a, b, c] = cast;
  const first = ACTORS[a];
  const second = ACTORS[b];
  const last = ACTORS[c];
  const initial = `${capitalize(first.nom)} turi kamuolį.`;
  const pass = `${first.pronoun} duoda jį ${second.dat}.`;
  const show = `${first.pronoun} rodo jį ${second.dat}.`;
  const verb = mode === 'give' ? 'duoda' : 'rodo';
  const sentences = three
    ? [initial, pass, `${capitalize(second.nom)} ${verb} kamuolį ${last.dat}.`]
    : [initial, mode === 'give' ? pass : show];
  const end = mode === 'give' ? (three ? c : b) : three ? b : a;
  const holder = ACTORS[three ? b : a];
  const viewer = ACTORS[three ? c : b];
  const nowExplain =
    mode === 'give'
      ? `Dabar kamuolį turi ${ACTORS[end].nom}.`
      : `${capitalize(holder.nom)} kamuolį tik parodė ${viewer.dat}. Kamuolį tebeturi ${holder.nom}.`;
  return { sentences, end, nowExplain };
}

export const readStory: Generator = {
  id: ID,
  skillId: 'story-reading',
  title: 'Kas turi kamuolį?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level): Task {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const cast = rng.pick(CAST);
    const mode: Mode = p.show ? rng.pick(['give', 'show']) : 'give';
    const question = rng.pick(p.questions);
    const s = story(cast, p.three, mode);
    const [a, b, c] = cast;
    const ids = p.three ? [a, b, c] : [a, b];
    // Varianto id nepriklauso nuo teisingos vietos; ir eilės užduotyje negalima spausti tiesiog iš kairės.
    let shuffled = rng.shuffle(ids);
    if (question === 'order' && shuffled.every((id, i) => id === ids[i])) {
      shuffled = [...shuffled.slice(1), shuffled[0]!];
    }
    const options: Option[] = shuffled.map((id) => ({
      id,
      item: { kind: 'sprite', sprite: id },
    }));
    const explain =
      question === 'order'
        ? `Pirma kamuolį turėjo ${ACTORS[a].nom}, paskui ${ACTORS[b].nom}, o pabaigoje ${ACTORS[c].nom}.`
        : question === 'start'
          ? `Pradžioje kamuolį turėjo ${ACTORS[a].nom}.`
          : s.nowExplain;
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(PROMPTS[question]),
      variety: `${s.sentences.join(' ')}|${question}`,
      visual: {
        kind: 'story',
        sentences: s.sentences.map((text) => (p.upper ? text.toLocaleUpperCase('lt') : text)),
      },
      interaction:
        question === 'order' ? { kind: 'orderSlots', options } : { kind: 'choice', options },
      solution:
        question === 'order'
          ? { kind: 'order', ids }
          : { kind: 'choice', optionId: question === 'start' ? a : s.end },
      explain: speak(explain),
    };
  },
  phrases() {
    const out = Object.values(PROMPTS);
    for (const cast of CAST) {
      const [a, b, c] = cast;
      out.push(
        `Pradžioje kamuolį turėjo ${ACTORS[a].nom}.`,
        `Pirma kamuolį turėjo ${ACTORS[a].nom}, paskui ${ACTORS[b].nom}, o pabaigoje ${ACTORS[c].nom}.`,
      );
      for (const three of [false, true]) {
        for (const mode of ['give', 'show'] as const) {
          out.push(story(cast, three, mode).nowExplain);
        }
      }
    }
    return [...new Set(out)];
  },
};
