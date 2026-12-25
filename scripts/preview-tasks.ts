/**
 * Greita peržiūra terminale: kaip atrodo kiekvieno generatoriaus užduotys kiekviename lygyje.
 *   npm run preview:tasks            — visi
 *   npm run preview:tasks addition   — vienas generatorius
 */
import { GENERATORS } from '../src/engine/generators';
import type { Item, Task, Visual } from '../src/engine/types';

const only = process.argv[2];

const fmtItem = (i: Item): string =>
  i.kind === 'number'
    ? String(i.value)
    : i.kind === 'sprite'
      ? `[${i.silhouette ? '■' : ''}${i.sprite}${i.upsideDown ? '↓' : ''}${i.scale ? `×${i.scale}` : ''}${i.price ? ` ${i.price}ct` : ''}]`
      : i.kind === 'clock'
        ? `🕒${i.hour}:${String(i.minute).padStart(2, '0')}`
        : i.kind === 'letter'
          ? `„${i.value}“`
          : i.kind === 'scene'
            ? `[${i.item} ${i.rel === 'on' ? 'ant' : 'po'} ${i.furniture}]`
            : i.kind === 'day'
              ? i.number
                ? `(${i.day + 1})`
                : `(${'PATKPŠS'[i.day]})`
              : i.kind === 'card'
                ? `kortelė[${i.cells.map((c) => (c ? c.shape[0] : '·')).join('')}]`
                : i.kind === 'snowman'
                  ? `☃(${i.numbers.map((n) => n ?? '?').join('/')})`
                  : i.kind === 'flag'
                    ? `vėliava${i.vertical ? '|' : '≡'}[${i.stripes.map((c) => c ?? '□').join('/')}]`
                    : i.kind === 'sky'
                      ? `☀${i.part}`
                      : i.kind === 'solid'
                        ? `⬛${i.solid}:${i.color}`
                        : i.kind === 'wasteBin'
                          ? `🗑${i.bin}`
                          : i.kind === 'face'
                            ? `☺${i.who}:${i.feeling}`
                            : i.kind === 'word'
                              ? `«${i.value}»`
                              : i.kind === 'digital'
                                ? `[${String(i.hour).padStart(2, '0')}:${String(i.minute).padStart(2, '0')}]`
                                : `<${i.color} ${i.shape}>`;

const fmtVisual = (v: Visual): string => {
  switch (v.kind) {
    case 'group':
      return `${v.count} × ${fmtItem(v.item)} (${v.layout})`;
    case 'equation': {
      const show = (k: 'left' | 'right' | 'result') => (v.hidden === k ? '□' : String(v[k]));
      return `${show('left')} ${v.op} ${show('right')} = ${show('result')}${v.item ? `  su ${fmtItem(v.item)}` : ''}`;
    }
    case 'compare':
      return `${v.left.count}×${fmtItem(v.left.item)}  vs  ${v.right.count}×${fmtItem(v.right.item)}`;
    case 'sequence':
      return v.items.map((i) => (i ? fmtItem(i) : '□')).join(' ');
    case 'numberLine':
      return Array.from({ length: v.to - v.from + 1 }, (_, i) => v.from + i)
        .map((n) => (n === v.hiddenValue ? '□' : n))
        .join(' ');
    case 'scatter':
      return `${v.read ? `„${v.read}“ ` : ''}${v.items.map((x) => fmtItem(x.item)).join(' ')}`;
    case 'coins':
      return `piniginė: ${v.coins.map((c) => `${c}ct`).join(' + ')}`;
    case 'word':
      return `žodis: ${v.text}`;
    case 'story':
      return `istorija: ${v.sentences.join(' ')}`;
    case 'gapWord':
      return `žodis: ${v.before}□${v.after}`;
    case 'stack':
      return `krūvelė (galas → priekis): ${v.items.map((x) => x.sprite).join(' ')}`;
    case 'overlay':
      return `${fmtItem(v.a)} + ${fmtItem(v.b)} = ?`;
    case 'chart':
      return v.columns.map((c) => `${fmtItem(c.item)}×${c.count}`).join(' ');
    case 'signGap':
      return `${v.sum ? v.sum.join(' + ') : v.left} □ ${v.right}`;
    case 'hundred':
      return v.rows
        .map((r) => r.map((x) => (x === null ? '·' : x === '' ? '_' : x)).join(' '))
        .join(' / ');
    case 'none':
      return '—';
  }
};

const fmtAnswer = (t: Task): string => {
  const s = t.solution;
  if (s.kind === 'choice' && t.interaction.kind === 'memory') {
    const m = t.interaction;
    const after = m.after
      .map((o) => (o ? (o.id === s.optionId ? `✔${fmtItem(o.item)}` : fmtItem(o.item)) : '□'))
      .join(' ');
    const opts = m.options
      .map((o) => (o.id === s.optionId ? `✔${fmtItem(o.item)}` : fmtItem(o.item)))
      .join(' ');
    return `${m.before.map(fmtItem).join(' ')}  ⟶ 🙈 ⟶  ${after}   🔊 ${m.ask.text} ${opts}`;
  }
  if (s.kind === 'choice' || s.kind === 'dragToSlot') {
    const opts =
      t.interaction.kind === 'choice' || t.interaction.kind === 'dragToSlot'
        ? t.interaction.options
        : [];
    return opts
      .map((o) => (o.id === s.optionId ? `✔${fmtItem(o.item)}` : fmtItem(o.item)))
      .join('  ');
  }
  if (s.kind === 'multiSelect') {
    return `pažymėti: ${s.ids.join(', ')}`;
  }
  if (s.kind === 'order') {
    if (t.interaction.kind === 'connectDots') {
      const dots = t.interaction.dots;
      return `taškai: ${s.ids
        .map((id) => {
          const d = dots.find((x) => x.id === id)!;
          return `${d.label}(${d.x},${d.y})`;
        })
        .join(' → ')}`;
    }
    const opts = t.interaction.kind === 'orderSlots' ? t.interaction.options : [];
    return `tvarka: ${s.ids.map((id) => fmtItem(opts.find((o) => o.id === id)!.item)).join(' → ')}`;
  }
  if (s.kind === 'path' && t.interaction.kind === 'gridPath') {
    const g = t.interaction;
    const rows = Array.from({ length: g.rows }, (_, r) =>
      g.cells
        .slice(r * g.cols, (r + 1) * g.cols)
        .map((v, c) => {
          const i = r * g.cols + c;
          return i === g.start
            ? '🐜'
            : i === g.goal
              ? '🧺'
              : s.cells.includes(i)
                ? `[${v}]`
                : ` ${v} `;
        })
        .join(''),
    );
    return `\n      ${rows.join('\n      ')}`;
  }
  if (s.kind === 'tangram' && t.interaction.kind === 'tangram') {
    const ia = t.interaction;
    const lined = ia.slots.filter((sl) => sl.lined).length;
    return `${t.variety} ${ia.w}×${ia.h}: ${ia.slots.map((sl) => `${sl.shape}${sl.rot}`).join(' ')} | kontūrų ${lined} | figūros ${ia.pieces.map((p) => `${p.shape}${p.rot}${s.placement[p.id] ? '' : '(lieka)'}`).join(' ')}`;
  }
  if (s.kind === 'hop' && t.interaction.kind === 'hop') {
    const h = t.interaction;
    const line = Array.from({ length: h.to - h.from + 1 }, (_, i) => h.from + i)
      .map((n) => (n === h.start ? `🐸${n}` : n === s.value ? `[${n}]` : `${n}`))
      .join(' ');
    return `${line}   → ${t.explain?.text ?? ''}`;
  }
  if (s.kind === 'mirror' && t.interaction.kind === 'mirror') {
    const m = t.interaction;
    const ch = (c: string | null, given: boolean) =>
      c === null ? (given ? ' .' : ' _') : given ? ` ${c[0]!.toUpperCase()}` : ` ${c[0]}`;
    const rows = Array.from({ length: m.rows }, (_, r) =>
      Array.from({ length: m.cols }, (_, c) => {
        const i = r * m.cols + c;
        const bar = m.axis === 'vertical' && c === m.cols / 2 ? ' ┆' : '';
        return bar + ch(s.cells[i] ?? null, m.cells[i] !== null || s.cells[i] === null);
      }).join(''),
    );
    const head = `${m.cubes ? 'kubeliai' : m.axis} pavyzdys=${m.given} paletė=${m.colors.join('/')}`;
    return `${head} → ${t.explain?.text ?? ''}\n      ${rows.join('\n      ')}`;
  }
  if (s.kind === 'hop' && t.interaction.kind === 'markLine') {
    const m = t.interaction;
    const line = Array.from({ length: 11 }, (_, i) => m.from + i * m.step)
      .map((n) => (n === s.value ? `[·]` : m.labels.includes(n) ? `${n}` : '|'))
      .join(' ');
    return `${line}   → ${s.value}`;
  }
  if (s.kind === 'makeCount') {
    return `įdėti ${s.count}`;
  }
  if (s.kind === 'selectCount') {
    return `pažymėti ${s.count} iš ${s.validIds.length} tinkamų`;
  }
  if (s.kind !== 'sortToBins') {
    return s.kind;
  }
  return `rūšiuoti: ${Object.entries(s.placement)
    .map(([k, v]) => `${k}→${v}`)
    .join(', ')}`;
};

for (const g of GENERATORS.filter((g) => !only || g.id === only)) {
  console.log(`\n━━ ${g.title} (${g.id}) ━━`);
  for (const level of g.levels) {
    for (const seed of [11, 222, 3333]) {
      const t = g.generate(seed, level);
      console.log(
        `L${level}  🔊 ${t.prompt.text.padEnd(32)} ${fmtVisual(t.visual).padEnd(48)} ${fmtAnswer(t)}`,
      );
    }
  }
}
