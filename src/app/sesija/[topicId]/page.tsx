import { notFound } from 'next/navigation';

import { getTopic, NEW_TOPICS, TOPICS } from '@/content/catalog';
import { SessionScreen } from '@/features/session/SessionScreen';

export function generateStaticParams() {
  return [...TOPICS, ...NEW_TOPICS].map((t) => ({ topicId: t.id }));
}

export const dynamicParams = false;

export default async function SessionPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params;
  if (!getTopic(topicId)) {
    notFound();
  }

  return <SessionScreen topicId={topicId} />;
}
