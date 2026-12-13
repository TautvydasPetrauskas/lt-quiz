import type { Speech } from '@/engine/types';

import { synthSfx } from './synthSfx';

/**
 * Vienintelis garso kelias app'e (Web Audio API).
 *
 * - Balsas: public/audio/<audioKey>.mp3 (sugeneruota iš anksto, runtime TTS nėra).
 *   Vienu metu skamba tik viena frazė — nauja nutraukia ankstesnę.
 * - SFX: public/sfx/<name>.mp3; kol failo nėra — trumpas sintezuotas tonas (synthSfx).
 * - iOS: AudioContext atrakinamas `unlock()` per pirmą paspaudimą („Žaisti“).
 * - Trūksta failo → tyliai praleidžia (dev: console.warn su tekstu). UI niekada neužstringa.
 */

export type SfxName = 'tap' | 'correct' | 'wrong' | 'fanfare';
export type AudioSettings = { voice: boolean; sfx: boolean };

const VOICE_GAIN = 1;
const SFX_GAIN = 0.5;
const MISSING = null;

type Loaded = AudioBuffer | typeof MISSING;

const isDev = process.env.NODE_ENV !== 'production';

class AudioManager {
  private ctx: AudioContext | null = null;
  private voiceGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private buffers = new Map<string, Loaded>();
  private loading = new Map<string, Promise<Loaded>>();
  private voiceSource: AudioBufferSourceNode | null = null;
  private voiceToken = 0;
  private cancelVoice: (() => void) | null = null;
  private settings: AudioSettings = { voice: true, sfx: true };

  /** Sukuria kontekstą (galima ir be paspaudimo — jis bus „suspended“, bet dekoduoti leidžia). */
  private context(): AudioContext | null {
    if (this.ctx) {
      return this.ctx;
    }
    if (typeof window === 'undefined' || !window.AudioContext) {
      return null;
    }
    const ctx = new AudioContext();
    // Automatiniai testai (Playwright: navigator.webdriver) — tylūs. Headless WebKit nenutildomas ir grodavo
    // užduotis founderio Mac garsiakalbiuose (2026-12-13). Logika ta pati, tik garsumas 0.
    const muted = navigator.webdriver;
    this.voiceGain = ctx.createGain();
    this.voiceGain.gain.value = muted ? 0 : VOICE_GAIN;
    this.voiceGain.connect(ctx.destination);
    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.value = muted ? 0 : SFX_GAIN;
    this.sfxGain.connect(ctx.destination);
    this.ctx = ctx;

    // iOS sustabdo kontekstą grįžus į kortelę / po skambučio — atgaivinam.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        void this.resume();
      }
    });

    return ctx;
  }

  /** Kviesti SINCHRONIŠKAI paspaudimo handler'yje (iOS reikalavimas). Saugu kviesti kelis kartus. */
  unlock() {
    const ctx = this.context();
    if (!ctx) {
      return;
    }
    // Tylus buferis — senesniems iOS Safari, kad kontekstas tikrai „atsirakintų“.
    const silent = ctx.createBufferSource();
    silent.buffer = ctx.createBuffer(1, 1, 22050);
    silent.connect(ctx.destination);
    silent.start(0);
    void this.resume();
  }

  private async resume() {
    if (this.ctx && this.ctx.state !== 'running') {
      try {
        await this.ctx.resume();
      } catch {
        /* bus atrakinta kitu paspaudimu */
      }
    }
  }

  get unlocked() {
    return this.ctx?.state === 'running';
  }

  setSettings(next: Partial<AudioSettings>) {
    this.settings = { ...this.settings, ...next };
    if (!this.settings.voice) {
      this.stopVoice();
    }
  }

  private load(url: string): Promise<Loaded> {
    const cached = this.buffers.get(url);
    if (cached !== undefined) {
      return Promise.resolve(cached);
    }
    const pending = this.loading.get(url);
    if (pending) {
      return pending;
    }
    const ctx = this.context();
    if (!ctx) {
      return Promise.resolve(MISSING);
    }
    const p = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error(String(res.status)))))
      .then((data) => ctx.decodeAudioData(data))
      .catch((): Loaded => MISSING)
      .then((buf) => {
        this.buffers.set(url, buf);
        this.loading.delete(url);

        return buf;
      });
    this.loading.set(url, p);

    return p;
  }

  private voiceUrl = (audioKey: string) => `/audio/${audioKey}.mp3`;
  private sfxUrl = (name: SfxName) => `/sfx/${name}.mp3`;

  /** Iš anksto parsisiunčia ir dekoduoja frazes (sesijos užduotims). */
  preload(keys: readonly string[]): Promise<void> {
    return Promise.all(keys.map((k) => this.load(this.voiceUrl(k)))).then(() => undefined);
  }

  preloadSfx(names: readonly SfxName[] = ['tap', 'correct', 'wrong', 'fanfare']): Promise<void> {
    return Promise.all(names.map((n) => this.load(this.sfxUrl(n)))).then(() => undefined);
  }

  /**
   * Pasako frazę. Nutraukia ankstesnę.
   * Grąžina `false`, jei frazę nutraukė kita (`say` / `stopVoice`), kitaip `true`
   * (taip pat kai garsas išjungtas ar failo nėra — tęsti galima).
   */
  async say(speech: Speech): Promise<boolean> {
    this.stopVoice();
    const token = this.voiceToken;
    if (!this.settings.voice) {
      return true;
    }
    const buf = await this.load(this.voiceUrl(speech.audioKey));
    if (token !== this.voiceToken) {
      return false;
    }
    if (!buf) {
      if (isDev) {
        console.warn(`[audio] trūksta ${speech.audioKey}.mp3 — „${speech.text}“ (pnpm audio:gen)`);
      }

      return true;
    }
    const ctx = this.ctx;
    const out = this.voiceGain;
    if (!ctx || !out) {
      return true;
    }
    await this.resume();
    if (token !== this.voiceToken) {
      return false;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(out);
    this.voiceSource = src;
    await new Promise<void>((resolve) => {
      src.onended = () => resolve();
      this.cancelVoice = resolve;
      src.start();
    });
    if (this.voiceSource === src) {
      this.voiceSource = null;
    }

    return token === this.voiceToken;
  }

  /** Kelios frazės iš eilės (pvz. pagyrimas → paaiškinimas). Nauja `say` nutraukia visą seką. */
  async sayAll(list: readonly (Speech | undefined)[]): Promise<boolean> {
    for (const s of list) {
      if (s && !(await this.say(s))) {
        return false;
      }
    }

    return true;
  }

  stopVoice() {
    this.voiceToken++;
    this.cancelVoice?.();
    this.cancelVoice = null;
    if (this.voiceSource) {
      try {
        this.voiceSource.onended = null;
        this.voiceSource.stop();
      } catch {
        /* jau sustojo */
      }
      this.voiceSource = null;
    }
  }

  /** Garso efektas. Nelaukia — groja lygiagrečiai su balsu, atskiru kanalu. */
  sfx(name: SfxName) {
    if (!this.settings.sfx) {
      return;
    }
    const ctx = this.context();
    if (!ctx || !this.sfxGain) {
      return;
    }
    const out = this.sfxGain;
    void this.load(this.sfxUrl(name)).then((buf) => {
      if (buf) {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(out);
        src.start();
      } else {
        synthSfx(ctx, out, name);
      }
    });
  }
}

/** Vienas egzempliorius visam app'ui. */
export const audio = new AudioManager();
