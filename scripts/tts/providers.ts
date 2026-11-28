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
 * Azure Neural TTS: lt-LT-LeonasNeural (vyr., pasirinktas 2026-11-28) / lt-LT-OnaNeural (mot.).
 * Tempas −15 % (vaikams), tonas natūralus — founderis palygino 7 variantus, „Leonas lėčiau“ skambėjo geriausiai.
 * Nemokamas planas (F0) riboja užklausų greitį → 429 kartojamas su pauze.
 */
const AZURE_RATE = '-15%';
const AZURE_PITCH = '0%';
const MAX_RETRIES = 8;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function azure(): TtsProvider {
  const key = req('AZURE_SPEECH_KEY');
  const region = process.env.AZURE_SPEECH_REGION ?? 'westeurope';
  const voice = process.env.AZURE_VOICE ?? 'lt-LT-LeonasNeural';
  return {
    name: `azure:${voice}`,
    async synthesize(text) {
      const ssml = `<speak version="1.0" xml:lang="lt-LT"><voice name="${voice}"><prosody rate="${AZURE_RATE}" pitch="${AZURE_PITCH}">${escapeXml(text)}</prosody></voice></speak>`;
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
