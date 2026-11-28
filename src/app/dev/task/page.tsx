import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { DevTask } from './DevTask';

// Tik dev: viena konkreti užduotis — /dev/task?g=addition&l=1&s=3. Production — 404.
export default function DevTaskPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  return (
    <Suspense>
      <DevTask />
    </Suspense>
  );
}
