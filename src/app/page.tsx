import { TOPICS } from '@/content/catalog';
import { getGenerator } from '@/engine/generators';

// Etapas 1: tik patikra, kad Next + Tailwind + engine veikia kartu. Pradžios ekranas — 3 etape.
export default function HomePage() {
  const task = getGenerator('count-objects').generate(1, 1);

  return (
    <main className="flex min-h-full flex-col items-center justify-center gap-gutter p-8">
      <h1 className="text-number font-black">Užduotėlės</h1>
      <p className="text-ink-soft">Temos: {TOPICS.map((t) => t.title).join(' · ')}</p>
      <p className="rounded-tile border-chunky border-line bg-surface px-6 py-4 shadow-press">
        🔊 {task.prompt.text}
      </p>
    </main>
  );
}
