'use client';

import { useSearchParams } from 'next/navigation';

import { SessionDone } from '@/features/session/SessionDone';
import { SessionHeader } from '@/features/session/SessionHeader';

/** Sesijos pabaiga su tikra juosta — kaip `SessionScreen` (tie patys tarpai). */
export function DevDone() {
  const q = useSearchParams();
  const stars = Number(q.get('stars') ?? 8);
  return (
    <main className="flex min-h-full flex-col gap-4 p-4 md:p-6 short:gap-1 short:p-2">
      <SessionHeader total={stars} done={stars} />
      <SessionDone stars={stars} levelUp={q.get('up') === '1'} onAgain={() => {}} />
    </main>
  );
}
