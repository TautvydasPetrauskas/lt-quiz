import { describe, expect, it } from 'vitest';

import { LETTERS, LOOKALIKES, letterOf, READ_WORDS } from '@/content/letters';
import { SPRITES } from '@/content/sprites';
import { getGenerator } from '@/engine/generators';
import type { Item, Level, Task } from '@/engine/types';

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 5);
const LEVELS: Level[] = [1, 2, 3, 4, 5];

const options = (t: Task) => (t.interaction.kind === 'choice' ? t.interaction.options : []);
const answer = (t: Task): Item =>
  options(t).find((o) => t.solution.kind === 'choice' && o.id === t.solution.optionId)!.item;

describe('raidžių turinys', () => {
  it('mažoji = didžioji mažosiomis, raidės unikalios', () => {
    for (const l of LETTERS) {
      expect(l.upper.toLocaleLowerCase('lt')).toBe(l.lower);
    }
    expect(new Set(LETTERS.map((l) => l.upper)).size).toBe(LETTERS.length);
  });
  it('pavyzdinis žodis prasideda ta raide', () => {
    for (const l of LETTERS) {
      expect(l.word[0]).toBe(l.lower);
    }
  });
  it('skaitymo žodžiai: paveikslėlis yra, prasideda žinoma raide, be dublikatų', () => {
    for (const w of READ_WORDS) {
      expect(SPRITES[w.sprite]).toBeDefined();
      expect(letterOf(w.word[0]!)).toBeDefined();
    }
    expect(new Set(READ_WORDS.map((w) => w.sprite)).size).toBe(READ_WORDS.length);
  });
  it('panašios raidės — tik tikros raidės', () => {
    for (const c of LOOKALIKES.flat()) {
      expect(letterOf(c)).toBeDefined();
    }
  });
});

describe('Rask raidę', () => {
  it.each(LEVELS)('lygis %i: atsakymas — paminėta raidė, variantai unikalūs', (level) => {
    for (const seed of SEEDS) {
      const t = getGenerator('find-letter').generate(seed, level);
      const a = answer(t);
      expect(a.kind).toBe('letter');
      const l = letterOf(a.kind === 'letter' ? a.value : '')!;
      expect(t.prompt.text).toContain(
        `raidę ${a.kind === 'letter' ? a.value : ''}, kaip žodyje ${l.word}`,
      );
      // L4–5 mažosios, kitur didžiosios
      expect(a.kind === 'letter' && a.value === (level >= 4 ? l.lower : l.upper)).toBe(true);
      const vals = options(t).map((o) => (o.item.kind === 'letter' ? o.item.value : ''));
      expect(new Set(vals).size).toBe(vals.length);
    }
  });
});

describe('Kokia raide prasideda?', () => {
  it.each(LEVELS)('lygis %i: teisinga pirmoji raidė', (level) => {
    for (const seed of SEEDS) {
      const t = getGenerator('first-letter').generate(seed, level);
      const a = answer(t);
      if (level === 5) {
        // atvirkščiai: raidė rodoma, atsakymas — paveikslėlis; kiti paveikslėliai — kitomis raidėmis
        const w = READ_WORDS.find((x) => a.kind === 'sprite' && x.sprite === a.sprite)!;
        const shown =
          t.visual.kind === 'group' && t.visual.item.kind === 'letter' ? t.visual.item.value : '';
        expect(letterOf(shown)).toBe(letterOf(w.word[0]!));
        const starts = options(t).map(
          (o) =>
            READ_WORDS.find((x) => o.item.kind === 'sprite' && x.sprite === o.item.sprite)!.word[0],
        );
        expect(new Set(starts).size).toBe(starts.length);
        continue;
      }
      const pic =
        t.visual.kind === 'group' && t.visual.item.kind === 'sprite' ? t.visual.item.sprite : '';
      const w = READ_WORDS.find((x) => x.sprite === pic)!;
      expect(t.prompt.text).toBe(`Kokia raide prasideda žodis ${w.word}?`);
      expect(a.kind === 'letter' && letterOf(a.value)).toBe(letterOf(w.word[0]!));
    }
  });
});

describe('Perskaityk', () => {
  it.each(LEVELS)('lygis %i: paveikslėlis atitinka žodį, balsas žodžio nesako', (level) => {
    for (const seed of SEEDS) {
      const t = getGenerator('read-word').generate(seed, level);
      const text = t.visual.kind === 'word' ? t.visual.text : '';
      const w = READ_WORDS.find(
        (x) => x.word === text.toLocaleLowerCase('lt').replaceAll('-', ''),
      )!;
      const a = answer(t);
      expect(a.kind === 'sprite' && a.sprite).toBe(w.sprite);
      expect(t.prompt.text).not.toContain(w.word);
      const shown = level <= 2 ? w.syl : w.word;
      expect(text).toBe(level >= 4 ? shown : shown.toLocaleUpperCase('lt'));
      const sprites = options(t).map((o) => (o.item.kind === 'sprite' ? o.item.sprite : ''));
      expect(new Set(sprites).size).toBe(sprites.length);
      // 👩 mama ir mergaitė niekada kartu
      expect(sprites.includes('mom') && sprites.includes('girl')).toBe(false);
      if (level === 1) {
        // trumpiausi 8 (iki 5 raidžių: ANTIS, LAPAS) — kad ★ sesijoje nesikartotų
        expect(w.word.length).toBeLessThanOrEqual(5);
      }
    }
  });
});

describe('skiemenų skaidymas', () => {
  it('skiemenys sudaro žodį', () => {
    for (const w of READ_WORDS) {
      expect(w.syl.replaceAll('-', '')).toBe(w.word);
    }
  });
});

describe('Skiemenys', () => {
  it.each(LEVELS)('lygis %i: atsakymas — paminėtas skiemuo, variantai unikalūs', (level) => {
    for (const seed of SEEDS) {
      const t = getGenerator('find-syllable').generate(seed, level);
      const a = answer(t);
      const v = a.kind === 'letter' ? a.value : '';
      expect(t.prompt.text).toBe(`Rask skiemenį ${v.toLocaleLowerCase('lt')}.`);
      const vals = options(t).map((o) => (o.item.kind === 'letter' ? o.item.value : ''));
      expect(new Set(vals).size).toBe(vals.length);
      expect(vals.length).toBe([3, 4, 4, 4, 5][level - 1]);
    }
  });
});

describe('Sudėk žodį', () => {
  it.each(LEVELS)('lygis %i: teisinga tvarka sudaro paveikslėlio žodį', (level) => {
    for (const seed of SEEDS) {
      const t = getGenerator('build-word').generate(seed, level);
      if (t.interaction.kind !== 'orderSlots' || t.solution.kind !== 'order') {
        throw new Error('netikėta');
      }
      const ia = t.interaction;
      const byId = new Map(
        ia.options.map((o) => [o.id, o.item.kind === 'letter' ? o.item.value : '']),
      );
      const built = t.solution.ids
        .map((id) => byId.get(id))
        .join('')
        .toLocaleLowerCase('lt');
      const pic =
        t.visual.kind === 'group' && t.visual.item.kind === 'sprite' ? t.visual.item.sprite : '';
      expect(READ_WORDS.find((w) => w.sprite === pic)!.word).toBe(built);
      // klaidinantys skiemenys nesutampa su žodžio skiemenimis
      const vals = ia.options.map((o) => byId.get(o.id));
      expect(new Set(vals).size).toBe(vals.length);
    }
  });

  // founderis 2026-12-14: „kodėl visi atvirkščiai? pirmas skiemuo paskutinis“ — jokio triuko pagal vietą
  it.each(LEVELS)('lygis %i: nėra triuko — nei iš kairės, nei iš dešinės', (level) => {
    let leftToRight = 0;
    let rightToLeft = 0;
    let firstLeftOfSecond = 0;
    for (const seed of SEEDS) {
      const t = getGenerator('build-word').generate(seed, level);
      if (t.interaction.kind !== 'orderSlots' || t.solution.kind !== 'order') {
        throw new Error('netikėta');
      }
      const ids = t.interaction.options.map((o) => o.id);
      const sol = t.solution.ids;
      const pos = sol.map((id) => ids.indexOf(id));
      if (pos.every((p, i) => p === i)) {
        leftToRight++;
      }
      if (pos.every((p, i) => p === ids.length - 1 - i)) {
        rightToLeft++;
      }
      if (pos[0]! < pos[1]!) {
        firstLeftOfSecond++;
      }
      // visada yra bent vienas klaidinantis skiemuo (kitaip 2 plytelės = tik 2 tvarkos)
      expect(ids.length).toBeGreaterThan(sol.length);
    }
    expect(leftToRight, 'spaudžiant iš kairės').toBe(0);
    expect(rightToLeft, 'spaudžiant iš dešinės').toBe(0);
    // pirmas skiemuo kairėje maždaug pusę kartų, ne visada ir ne niekada
    expect(firstLeftOfSecond / SEEDS.length).toBeGreaterThan(0.25);
    expect(firstLeftOfSecond / SEEDS.length).toBeLessThan(0.75);
  });
});

describe('balsui — raidės garsas, ne pavadinimas', () => {
  it('ekrane raidė, TTS — garsas (M → mmm, m → mmm, T → tė); kiti žodžiai nekeičiami', async () => {
    const { ttsLetters } = await import('../scripts/tts/letters');
    expect(ttsLetters('Rask raidę M, kaip žodyje mama.')).toBe('Rask raidę mmm, kaip žodyje mama.');
    expect(ttsLetters('Rask mažąją raidę m, kaip žodyje mama.')).toBe(
      'Rask mažąją raidę mmm, kaip žodyje mama.',
    );
    expect(ttsLetters('Tėtis prasideda raide T.')).toBe('Tėtis prasideda raide tė.');
    expect(ttsLetters('Kas prasideda raide Ą?')).toBe('Kas prasideda raide nosinė a?');
    expect(ttsLetters('Kokia raide prasideda žodis mama?')).toBe(
      'Kokia raide prasideda žodis mama?',
    );
  });
});
