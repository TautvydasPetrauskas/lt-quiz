'use client';

import Link from 'next/link';

import { type ProgressReport as Report, progressReport, type ReportLine } from '@/content/report';
import type { ProgressV1 } from '@/engine/progress';

/**
 * „Kaip sekasi“ — tėvams paprastais žodžiais (07 dok. 6 punktas). Tik iš įrenginyje esančių duomenų;
 * procentų nerodom — „7 iš 8“ suprantamiau. Pasiūlymai veda tiesiai į kortelę.
 */
export function ProgressReport({ progress }: { progress: ProgressV1 }) {
  const r: Report = progressReport(progress);

  return (
    <div className="flex flex-col gap-3" data-testid="progress-report">
      {!r.enoughData && (
        <p className="rounded-xl bg-surface px-4 py-3 text-sm">
          Kol kas per mažai užduočių ({r.total}), kad būtų ką pasakyti. Po kelių sesijų čia
          matysite, kas sekasi be pagalbos ir kur verta pažaisti kartu.
        </p>
      )}
      {r.independent.length > 0 && (
        <Group title="Sekasi be pagalbos">
          {r.independent.map((l) => (
            <Line key={l.generatorId} l={l} />
          ))}
        </Group>
      )}
      {r.needsHelp.length > 0 && (
        <Group
          title="Dažniau prireikia pagalbos"
          note="Pažaiskite kartu: tegul vaikas balsu pasako, ką daro. Lygis pats nusileidžia, kol pradeda sektis."
        >
          {r.needsHelp.map((l) => (
            <Line key={l.generatorId} l={l} />
          ))}
        </Group>
      )}
      {r.enoughData && r.independent.length === 0 && r.needsHelp.length === 0 && (
        <p className="rounded-xl bg-surface px-4 py-3 text-sm">
          Kiekvienoje kortelėje dar mažiau nei 4 užduotys arba sekasi vidutiniškai — išvadų dar
          nedarome.
        </p>
      )}
      {r.tryNext.length > 0 && (
        <Group title="Išbandyti toliau" note="Dar nežaistos kortelės.">
          {r.tryNext.map((t) => (
            <Link
              key={t.cardId}
              href={`/sesija/${t.cardId}`}
              className="flex items-center justify-between gap-2 rounded-xl bg-surface px-4 py-2 font-bold"
            >
              <span>
                {t.title} <span className="font-normal text-ink-soft">· {t.category}</span>
              </span>
              <span aria-hidden>→</span>
            </Link>
          ))}
        </Group>
      )}
    </div>
  );
}

function Group({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-bold text-ink-soft">{title}</h3>
      {note && <p className="text-sm text-ink-soft">{note}</p>}
      {children}
    </div>
  );
}

function Line({ l }: { l: ReportLine }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-xl bg-surface px-4 py-2">
      <span className="font-bold">{l.title}</span>
      <span className="text-sm text-ink-soft">
        iš pirmo karto {l.firstTry} iš {l.attempts}
        {l.hinted > 0 && ` · parodytas atsakymas ${l.hinted} k.`}
      </span>
    </div>
  );
}
