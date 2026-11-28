import { HomeButton } from '@/components/HomeButton';
import type { Level } from '@/engine/types';

import { LevelStars } from './LevelStars';
import { ProgressDots } from './ProgressDots';
import { SoundToggle } from './SoundToggle';

/**
 * Sesijos viršutinė juosta: 🏠 · taškai + lygis · 🔔. Atskirai — kad `/dev/task?embed=1` (Playwright testai)
 * atrodytų lygiai kaip tikra sesija.
 * 3 lygios kolonos — taškai visada centre, nors kraštuose skirtingi mygtukai.
 */
export function SessionHeader({
  total,
  done,
  level,
  skillId,
}: {
  total: number;
  done: number;
  /** nėra — sesija baigta (be 🏠 ir lygio) */
  level?: Level;
  skillId?: string;
}) {
  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
      <div className="flex justify-start">{level ? <HomeButton /> : null}</div>
      <div className="flex flex-col items-center gap-1.5">
        <ProgressDots total={total} done={done} />
        {level ? <LevelStars level={level} skillId={skillId} /> : null}
      </div>
      <div className="flex items-center justify-end gap-gutter-sm">
        <SoundToggle />
      </div>
    </header>
  );
}
