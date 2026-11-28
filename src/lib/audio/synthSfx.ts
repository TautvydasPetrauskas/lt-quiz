import type { SfxName } from './AudioManager';

/**
 * Laikini garso efektai, kol public/sfx/*.mp3 nėra. Trumpi, švelnūs (sine/triangle), be aštrių garsų.
 * Kai atsiras tikri failai — AudioManager juos naudos automatiškai, šito neliečia.
 */
type Note = { freq: number; at: number; dur: number; type?: OscillatorType; gain?: number };

const PATTERNS: Record<SfxName, Note[]> = {
  // „tik“ — trumpas, tylus
  tap: [{ freq: 880, at: 0, dur: 0.05, type: 'sine', gain: 0.25 }],
  // „ding-ding“ — kylanti tercija
  correct: [
    { freq: 1046.5, at: 0, dur: 0.14, type: 'triangle' },
    { freq: 1318.5, at: 0.09, dur: 0.22, type: 'triangle' },
  ],
  // švelnus žemas „bum“ — ne „klaida!“, o „hmm“
  wrong: [{ freq: 196, at: 0, dur: 0.22, type: 'sine', gain: 0.6 }],
  // trumpos fanfaros — arpeggio C-E-G-C
  fanfare: [
    { freq: 523.3, at: 0, dur: 0.14, type: 'triangle' },
    { freq: 659.3, at: 0.12, dur: 0.14, type: 'triangle' },
    { freq: 784, at: 0.24, dur: 0.14, type: 'triangle' },
    { freq: 1046.5, at: 0.36, dur: 0.45, type: 'triangle' },
  ],
};

export function synthSfx(ctx: AudioContext, out: AudioNode, name: SfxName) {
  const t0 = ctx.currentTime;
  for (const n of PATTERNS[name]) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = n.type ?? 'sine';
    osc.frequency.value = n.freq;
    const start = t0 + n.at;
    const peak = n.gain ?? 0.5;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(peak, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, start + n.dur);
    osc.connect(g).connect(out);
    osc.start(start);
    osc.stop(start + n.dur + 0.02);
  }
}
