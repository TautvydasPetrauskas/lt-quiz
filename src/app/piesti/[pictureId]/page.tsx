import { notFound } from 'next/navigation';

import { COLORING_PICTURES, getPicture } from '@/content/coloring';
import { ColoringScreen } from '@/features/drawing/ColoringScreen';

export function generateStaticParams() {
  return COLORING_PICTURES.map((p) => ({ pictureId: p.id }));
}

export default async function ColoringPage({ params }: { params: Promise<{ pictureId: string }> }) {
  const { pictureId } = await params;
  if (!getPicture(pictureId)) {
    notFound();
  }

  return <ColoringScreen pictureId={pictureId} />;
}
