/**
 * TTS tiekėjai. Naudojami TIK build/script metu — raktai niekada nepatenka į naršyklę.
 * Grąžina MP3 baitus.
 */
export type TtsProvider = { name: string; synthesize(text: string): Promise<Uint8Array> };

const req = (name: string): string => {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Trūksta ${name} (.env)`);
  }
  return v;
};

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Azure Neural TTS: **de-DE-Seraphina:DragonHDLatestNeural** (mot., daugiakalbis HD balsas) kalba lietuviškai
 * per `<lang xml:lang="lt-LT">`. Founderis 2026-12-13 palygino 12 variantų (Leonas/Ona, daugiakalbiai, DragonHD):
 * „Seraphina DragonHD — geras“, ypač dėl kirčių. Ankstesnis: lt-LT-LeonasNeural −15 % (2026-11-28).
 * Tempas −10 %. Nemokamas planas (F0) riboja užklausų greitį → 429 kartojamas su pauze.
 */
const AZURE_RATE = '-10%';
const AZURE_PITCH = '0%';
const MAX_RETRIES = 8;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function azure(): TtsProvider {
  const key = req('AZURE_SPEECH_KEY');
  const region = process.env.AZURE_SPEECH_REGION ?? 'westeurope';
  const voice = process.env.AZURE_VOICE ?? 'de-DE-Seraphina:DragonHDLatestNeural';
  return {
    name: `azure:${voice}`,
    async synthesize(text) {
      // daugiakalbiam balsui kalba nurodoma <lang> — kitaip gali skaityti vokiškai/angliškai
      const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="lt-LT"><voice name="${voice}"><lang xml:lang="lt-LT"><prosody rate="${AZURE_RATE}" pitch="${AZURE_PITCH}">${escapeXml(text)}</prosody></lang></voice></speak>`;
      for (let attempt = 0; ; attempt++) {
        const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': key,
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
            'User-Agent': 'uzduoteles-audio-gen',
          },
          body: ssml,
        });
        if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
          const after = Number(res.headers.get('retry-after'));
          const waitMs = Number.isFinite(after) && after > 0 ? after * 1000 : 5000 * (attempt + 1);
          console.log(`  Azure ${res.status} — laukiu ${Math.round(waitMs / 1000)} s`);
          await sleep(waitMs);
          continue;
        }
        if (!res.ok) {
          throw new Error(`Azure TTS ${res.status}: ${await res.text()}`);
        }
        return new Uint8Array(await res.arrayBuffer());
      }
    },
  };
}

/** ElevenLabs — gyvesnis balsas, bet brangesnis. Lietuvių palaikymą ir modelį patikrinti prieš naudojant. */
export function elevenlabs(): TtsProvider {
  const key = req('ELEVENLABS_API_KEY');
  const voiceId = req('ELEVENLABS_VOICE_ID');
  const modelId = process.env.ELEVENLABS_MODEL_ID || undefined;
  return {
    name: `elevenlabs:${voiceId}`,
    async synthesize(text) {
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_64`,
        {
          method: 'POST',
          headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text,
            ...(modelId ? { model_id: modelId } : {}),
            language_code: 'lt',
          }),
        },
      );
      if (!res.ok) {
        throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
      }
      return new Uint8Array(await res.arrayBuffer());
    },
  };
}

export function getProvider(): TtsProvider {
  const p = process.env.TTS_PROVIDER ?? 'azure';
  if (p === 'azure') {
    return azure();
  }
  if (p === 'elevenlabs') {
    return elevenlabs();
  }
  throw new Error(`Nežinomas TTS_PROVIDER: ${p}`);
}
