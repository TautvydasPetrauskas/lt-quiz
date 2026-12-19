import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { DevDone } from './DevDone';

// Tik dev: sesijos pabaigos ekranas — /dev/done?stars=12&up=1 (Playwright išdėstymui). Production — 404.
export default function DevDonePage() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  return (
    <Suspense>
      <DevDone />
    </Suspense>
  );
}
