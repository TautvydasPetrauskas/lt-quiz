import { StaggerIn } from '@/components/motion';
import { levelLabel, SKILLS } from '@/content/catalog';
import type { Level } from '@/engine/types';
import { cn } from '@/lib/cn';

/**
 * Užduoties lygis: ★★★☆☆ (vaikas neskaito — žvaigždutės, ne „3 lygis“).
 * Founderio sprendimas 2026-11-28: lygis rodomas visada (ir kylant, ir krentant).
 * Pasikeitus lygiui — žvaigždutės įšoka iš naujo (key = level).
 *
 * Lygis yra **kiekvieno įgūdžio atskiras**, o sesijoje įgūdžiai maišosi — todėl žvaigždutės gali
 * „šokinėti“ (skaičiavimas ★★★, figūros ★). Mažas įgūdžio pavadinimas šalia — tėvams, kad būtų aišku kodėl.
 */
export function LevelStars({ level, skillId }: { level: Level; skillId?: string }) {
  const title = SKILLS.find((s) => s.id === skillId)?.title;
  // „Sudėtis · iki 20“ — kad tėvams būtų aišku, ką reiškia žvaigždutės
  const range = levelLabel(skillId, level);
  const skill = title && range ? `${title} · ${range}` : title;

  return (
    <div
      key={`${skillId}-${level}`}
      className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center text-sm leading-none md:text-base"
      title={`${skill ? `${skill}: ` : ''}lygis ${level} iš 5`}
    >
      {skill && <span className="text-xs font-bold text-ink-soft md:text-sm">{skill}</span>}
      <span className="flex items-center gap-0.5">
        <span className="sr-only">{`Lygis ${level} iš 5`}</span>
        {([1, 2, 3, 4, 5] as const).map((l, i) => (
          <StaggerIn key={l} index={i} total={5}>
            <span aria-hidden className={cn(l <= level ? 'text-star' : 'text-muted-deep')}>
              ★
            </span>
          </StaggerIn>
        ))}
      </span>
    </div>
  );
}
