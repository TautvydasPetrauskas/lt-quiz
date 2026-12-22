import {
  FEELING_ADJ,
  FEELINGS,
  type Feeling,
  SITUATIONS,
  situationText,
  type Who,
  WHO_FORMS,
  WHOS,
} from '@/content/feelings';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

/**
 * „Kaip jaučiasi?“ (20 dok. #2) — priešmokyklinio programa, Sveikata A2: atpažįsta emocijas (džiaugsmas, liūdesys,
 * pyktis, baimė, nuostaba). Veidukai — SVG (`face`), keturi veikėjai: berniukas, mergaitė, meškiukas, kačiukas.
 *
 *  L1 „Kuris meškiukas liūdnas?“ — 3 aiškiai skirtingi: linksmas, liūdnas, piktas
 *  L2 tas pats, 4 iš 5 jausmų (+ išsigandęs, nustebęs — abu plačiomis akimis)
 *  L3 situacija balsu → jausmas („Berniuko ledai nukrito ant žemės. Kaip jis jaučiasi?“), 3 variantai
 *  L4 „Kuri mergaitė jaučiasi taip pat kaip kačiukas?“ — tas pats jausmas kitame veide (4 variantai)
 *  L5 subtilesnės situacijos (ir nuostaba), 4 variantai
 * Situacijose variantų nerodom jausmų, kurie irgi tiktų (`exclude`) — teisingas visada vienas.
 */
const ID = 'feelings';
type Mode = 'name' | 'situation' | 'match';
const LEVELS: Record<Level, { mode: Mode; options: number; pool: Feeling[]; clear?: boolean }> = {
  1: { mode: 'name', options: 3, pool: ['happy', 'sad', 'angry'] },
  2: { mode: 'name', options: 4, pool: FEELINGS },
  3: { mode: 'situation', options: 3, pool: FEELINGS, clear: true },
  4: { mode: 'match', options: 4, pool: FEELINGS },
  5: { mode: 'situation', options: 4, pool: FEELINGS, clear: false },
};

const ask = (who: Who, f: Feeling) =>
  `${WHO_FORMS[who].which} ${WHO_FORMS[who].nom} ${FEELING_ADJ[f][WHO_FORMS[who].gender]}?`;
const matchAsk = (who: Who, target: Who) =>
  `${WHO_FORMS[who].which} ${WHO_FORMS[who].nom} jaučiasi taip pat kaip ${WHO_FORMS[target].nom}?`;
const howFeels = (who: 'boy' | 'girl') => `Kaip ${WHO_FORMS[who].pron} jaučiasi?`;
const yes = (who: 'boy' | 'girl', f: Feeling) =>
  `Taip, ${WHO_FORMS[who].pron} ${FEELING_ADJ[f][WHO_FORMS[who].gender]}!`;
const both = (f: Feeling) => `Abu ${FEELING_ADJ[f].pl}!`;

const faces = (who: Who, fs: Feeling[]): Option[] =>
  fs.map((feeling, i) => ({ id: `o${i}`, item: { kind: 'face', who, feeling } }));

export const feelings: Generator = {
  id: ID,
  skillId: 'feelings',
  title: 'Kaip jaučiasi?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const base = { id: `${ID}:${seed}`, generatorId: ID, skillId: this.skillId, level, seed };

    if (p.mode === 'situation') {
      const s = rng.pick(SITUATIONS.filter((x) => (p.clear ? x.clear : true)));
      const who = rng.pick(['boy', 'girl'] as const);
      const others = rng.sample(
        FEELINGS.filter((f) => f !== s.feeling && !s.exclude.includes(f)),
        p.options - 1,
      );
      const options = faces(who, rng.shuffle([s.feeling, ...others]));
      const correct = options.find((o) => o.item.kind === 'face' && o.item.feeling === s.feeling)!;
      return {
        ...base,
        prompt: speak(`${situationText(s, who)} ${howFeels(who)}`),
        visual: { kind: 'none' },
        interaction: { kind: 'choice', options },
        solution: { kind: 'choice', optionId: correct.id },
        explain: speak(yes(who, s.feeling)),
        variety: `${s.text}|${who}`,
      };
    }

    const feeling = rng.pick(p.pool);
    const target = rng.pick(WHOS);
    const who = p.mode === 'match' ? rng.pick(WHOS.filter((w) => w !== target)) : target;
    const others = rng.sample(
      p.pool.filter((f) => f !== feeling),
      p.options - 1,
    );
    const options = faces(who, rng.shuffle([feeling, ...others]));
    const correct = options.find((o) => o.item.kind === 'face' && o.item.feeling === feeling)!;
    return {
      ...base,
      prompt: speak(p.mode === 'match' ? matchAsk(who, target) : ask(who, feeling)),
      visual:
        p.mode === 'match'
          ? { kind: 'group', item: { kind: 'face', who: target, feeling }, count: 1, layout: 'row' }
          : { kind: 'none' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correct.id },
      ...(p.mode === 'match' ? { explain: speak(both(feeling)) } : {}),
      variety: `${p.mode}|${target}|${who}|${feeling}`,
    };
  },
  phrases() {
    const out = new Set<string>();
    for (const w of WHOS) {
      for (const f of FEELINGS) {
        out.add(ask(w, f));
        out.add(both(f));
      }
      for (const t of WHOS) {
        if (t !== w) {
          out.add(matchAsk(w, t));
        }
      }
    }
    for (const who of ['boy', 'girl'] as const) {
      for (const s of SITUATIONS) {
        out.add(`${situationText(s, who)} ${howFeels(who)}`);
      }
      for (const f of FEELINGS) {
        out.add(yes(who, f));
      }
    }
    return [...out];
  },
};
