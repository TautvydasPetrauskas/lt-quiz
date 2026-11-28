import { notFound } from 'next/navigation';

import { DevCatalog } from './DevCatalog';

// Tik dev: visų sprite'ų, figūrų, skaičių ir garsų peržiūra (vienodumo patikrai). Production — 404.
export default function DevPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  return <DevCatalog />;
}
