'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Pressable } from '@/components/Pressable';
import { AGE_PRESETS, levelLabel, SKILLS, TOPICS } from '@/content/catalog';
import { initialSkillState, MAX_LEVEL, MIN_LEVEL } from '@/engine/difficulty';
import { generatorsForSkill } from '@/engine/generators';
import type { Level } from '@/engine/types';
import { actions, useAppState } from '@/features/progress/store';
import { cn } from '@/lib/cn';
import { ADVANCE_OPTIONS, SESSION_LENGTHS } from '@/lib/storage';

import { ProgramFaq } from './ProgramFaq';
import { ProgressReport } from './ProgressReport';
import { useParentGuard } from './unlock';

/** Papildomus įgūdžius grupuojame pagal turinį, kol nėra atskiros klasės programos. */
const SKILL_GROUPS = [
  ...TOPICS.filter((t) => SKILLS.some((s) => s.topicId === t.id)).map((t) => ({
    id: t.id,
    title: t.title,
  })),
  ...(SKILLS.some((s) => s.topicId === 'klase1') ? [{ id: 'klase1', title: 'Skaičių tiesė' }] : []),
];

const LEVELS = Array.from(
  { length: MAX_LEVEL - MIN_LEVEL + 1 },
  (_, i) => (MIN_LEVEL + i) as Level,
);

/** Tėvų zona — suaugusiems: įprastas tekstas, mažesni valdikliai. Jokių duomenų iš įrenginio. */
export function ParentSettings() {
  const router = useRouter();
  const { progress, settings, loaded } = useAppState();
  const [confirmReset, setConfirmReset] = useState(false);
  const allowed = useParentGuard();

  if (!loaded || !allowed) {
    return <main className="min-h-full" />;
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 p-6 text-base">
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-black">Tėvams</h1>
        <Pressable size="adult" tapSound={false} onClick={() => router.push('/')}>
          ← Atgal
        </Pressable>
      </header>

      <Section
        title="Tikslai ir lipdukai"
        note="Pvz. „eiti miegoti laiku“ 7 kartus → prizas. Vaikas kas dieną pats priklijuoja lipduką."
      >
        <Link
          href="/tevams/tikslai"
          className="self-start rounded-xl border-chunky border-line bg-surface px-4 py-3 font-bold shadow-press-sm"
        >
          🎯 Tikslų lenta →
        </Link>
      </Section>

      <Section
        title="Kaip sekasi"
        note="Pagal visas išspręstas užduotis šiame įrenginyje. Niekur nesiunčiama."
      >
        <ProgressReport progress={progress} />
      </Section>

      <Section title="Sesija">
        <Row label="Užduočių sesijoje">
          {SESSION_LENGTHS.map((n) => (
            <Choice
              key={n}
              active={settings.sessionLength === n}
              onClick={() => actions.updateSettings({ sessionLength: n })}
            >
              {n}
            </Choice>
          ))}
        </Row>
        <Row label="Po teisingo atsakymo">
          {ADVANCE_OPTIONS.map((a) => (
            <Choice
              key={a}
              active={settings.advance === a}
              onClick={() => actions.updateSettings({ advance: a })}
            >
              {a === 'button' ? 'Mygtukas ▶' : `Po ${a} s`}
            </Choice>
          ))}
        </Row>
        <Row label="Balsas">
          <Toggle value={settings.voice} onChange={(voice) => actions.updateSettings({ voice })} />
        </Row>
        <Row label="Garso efektai">
          <Toggle value={settings.sfx} onChange={(sfx) => actions.updateSettings({ sfx })} />
        </Row>
      </Section>

      <Section title="Kaip veikia lygiai">
        <ul className="flex list-disc flex-col gap-1 rounded-xl bg-surface py-3 pr-4 pl-8 text-sm">
          <li>
            Lygis (1–5) yra <b>kiekvienam įgūdžiui atskiras</b>: pvz. „Skaičiavimas“ gali būti 4, o
            „Figūros“ — 1.
          </li>
          <li>
            Sesijoje įgūdžiai maišosi, todėl žvaigždutės viršuje keičiasi tarp užduočių — šalia
            parašyta, kurio įgūdžio tai lygis.
          </li>
          <li>
            <b>Lygis keičiasi tik sesijos pabaigoje</b> — visa sesija sprendžiama tame pačiame
            lygyje.
          </li>
          <li>
            <b>Aukštyn:</b> ≥ 75 % užduočių teisingai iš pirmo karto (pvz. 6 iš 8) — vienu lygiu,
            vaikas pamato „⬆️ Kitas lygis!“.
          </li>
          <li>
            <b>Mišriose sesijose</b> („Visko po truputį“, temų kortelės, Kartojimas) vienam įgūdžiui
            tenka tik 1–3 užduotys, todėl rezultatai <b>kaupiami per kelias sesijas</b>: lygis
            keičiasi, kai to įgūdžio susikaupia ≥ 6 atsakymai (tos pačios taisyklės: ≥ 75 % / ≤ 40
            %).
          </li>
          <li>
            <b>Žemyn:</b> ≤ 40 % (pvz. 3 iš 8) — vienu lygiu. Jei per sesiją suklysta 2 kartus iš
            eilės — likusios užduotys lengvesnės, o pabaigoje lygis nukrenta (nebent vėliau sekėsi ≥
            75 %). Vaikui nerodoma, kad „nukrito“.
          </li>
          <li>
            <b>Skaičių laiptai</b> (sudėtis, atimtis ir kiti skaičių įgūdžiai): ★ iki 5 → ★★ iki 10
            su paveikslėliais → ★★★ iki 10 skaičiais (kiti: iki 12) → ★★★★ iki 15 → ★★★★★ iki 20, ir
            per dešimtį (8 + 5, 13 − 5).
          </li>
          <li>
            Galite nustatyti lygį patys — žemiau: <b>pagal amžių</b>, visiems iš karto arba
            kiekvienam atskirai.
          </li>
        </ul>
      </Section>

      <Section
        title="Progresas"
        note={`⭐ ${progress.stars} · sesijų: ${progress.sessionsCompleted}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface px-4 py-2">
          <div className="min-w-40">
            <div className="font-bold">Pagal amžių</div>
            <div className="text-sm text-ink-soft">pradinis lygis visiems; toliau kyla pats</div>
          </div>
          <div className="flex flex-wrap gap-1">
            {AGE_PRESETS.map((a) => (
              <Choice
                key={a.label}
                active={SKILLS.every((s) => (progress.skills[s.id]?.level ?? 1) === a.level)}
                onClick={() =>
                  actions.setAllLevels(
                    SKILLS.map((s) => s.id),
                    a.level,
                  )
                }
              >
                <span className="flex flex-col items-center leading-tight">
                  {a.label}
                  <span className="text-xs font-normal">{a.note}</span>
                </span>
              </Choice>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface px-4 py-2">
          <div className="min-w-40">
            <div className="font-bold">Visiems įgūdžiams</div>
            <div className="text-sm text-ink-soft">nustato visų lygį iš karto</div>
          </div>
          <div className="flex gap-1">
            {LEVELS.map((l) => (
              <Choice
                key={l}
                active={SKILLS.every((s) => (progress.skills[s.id]?.level ?? 1) === l)}
                onClick={() =>
                  actions.setAllLevels(
                    SKILLS.map((s) => s.id),
                    l,
                  )
                }
              >
                {l}
              </Choice>
            ))}
          </div>
        </div>
        {SKILL_GROUPS.map((topic) => (
          <div key={topic.id} className="flex flex-col gap-2">
            <h3 className="font-bold text-ink-soft">{topic.title}</h3>
            {SKILLS.filter((s) => s.topicId === topic.id).map((skill) => {
              const st = progress.skills[skill.id] ?? initialSkillState();
              const pct = st.totalAttempts
                ? Math.round((st.totalCorrectFirstTry / st.totalAttempts) * 100)
                : null;

              return (
                <div
                  key={skill.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface px-4 py-2"
                >
                  <div className="min-w-40">
                    <div className="font-bold">
                      {skill.title}{' '}
                      <span className="font-normal text-star">
                        {'★'.repeat(st.level)}
                        <span className="text-muted-deep">{'★'.repeat(5 - st.level)}</span>
                      </span>
                      {levelLabel(skill.id, st.level) && (
                        <span className="font-normal text-ink-soft">
                          {' '}
                          · {levelLabel(skill.id, st.level)}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-ink-soft">
                      {generatorsForSkill(skill.id)
                        .map((g) => g.title)
                        .join(' · ')}
                    </div>
                    <div className="text-sm text-ink-soft">
                      bandymų: {st.totalAttempts}
                      {pct !== null && ` · iš pirmo karto: ${pct} %`}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {LEVELS.map((l) => (
                      <Choice
                        key={l}
                        active={st.level === l}
                        onClick={() => actions.setSkillLevel(skill.id, l)}
                      >
                        {l}
                      </Choice>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </Section>

      {process.env.NODE_ENV !== 'production' && (
        <Section
          title="Visos užduotys"
          note="Peržiūra: kiekvienas užduoties tipas bet kuriuo lygiu (🆕 — naujos). Progreso nekeičia."
        >
          <Link
            href="/dev"
            className="self-start rounded-xl border-chunky border-line bg-surface px-4 py-3 font-bold shadow-press-sm"
          >
            Atidaryti sąrašą →
          </Link>
        </Section>
      )}

      <Section title="Išvalyti">
        {confirmReset ? (
          <div className="flex flex-wrap items-center gap-3">
            <span>Ištrinti visą progresą ir žvaigždutes?</span>
            <Pressable
              size="adult"
              tone="primary"
              tapSound={false}
              onClick={() => {
                actions.resetProgress();
                setConfirmReset(false);
              }}
            >
              Taip, išvalyti
            </Pressable>
            <Pressable size="adult" tapSound={false} onClick={() => setConfirmReset(false)}>
              Ne
            </Pressable>
          </div>
        ) : (
          <Pressable size="adult" tapSound={false} onClick={() => setConfirmReset(true)}>
            Išvalyti progresą…
          </Pressable>
        )}
      </Section>
      <ProgramFaq sources />
    </main>
  );
}

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-black">{title}</h2>
      {note && <p className="text-sm text-ink-soft">{note}</p>}
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface px-4 py-2">
      <span className="font-bold">{label}</span>
      <div className="flex flex-wrap gap-1">{children}</div>
    </div>
  );
}

function Choice({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      size="adult"
      tone={active ? 'primary' : 'surface'}
      tapSound={false}
      aria-pressed={active}
      className={cn('min-w-12', !active && 'shadow-none')}
      onClick={onClick}
    >
      {children}
    </Pressable>
  );
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <>
      <Choice active={value} onClick={() => onChange(true)}>
        Įjungta
      </Choice>
      <Choice active={!value} onClick={() => onChange(false)}>
        Išjungta
      </Choice>
    </>
  );
}
