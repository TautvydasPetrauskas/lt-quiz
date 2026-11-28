'use client';

import { useRouter } from 'next/navigation';

import { audio } from '@/lib/audio';

import { Pressable } from './Pressable';

/** 🏠 — vienintelis „išėjimas“ vaiko kelyje: grįžta į temas. */
export function HomeButton({ href = '/temos' }: { href?: string }) {
  const router = useRouter();

  return (
    <Pressable
      size="icon"
      aria-label="Į pradžią"
      onClick={() => {
        audio.stopVoice();
        router.push(href);
      }}
    >
      🏠
    </Pressable>
  );
}
