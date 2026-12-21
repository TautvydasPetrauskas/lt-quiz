'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Pressable } from '@/components/Pressable';
import {
  CUSTOM_ICONS,
  CUSTOM_PRIZE_ICONS,
  GOAL_TEMPLATES,
  type GoalTemplate,
  PRIZES,
  stickerById,
  templateById,
} from '@/content/goals';
import {
  addDays,
  bestCount,
  canAddGoal,
  clampDays,
  clearMissed,
  createGoal,
  DAY_OPTIONS,
  daysBetween,
  DEFAULT_DAYS,
  editGoal,
  type Goal,
  isComplete,
  markDay,
  markMissed,
  MAX_ACTIVE,
  MAX_DAYS,
  parseDay,
  record,
  restartGoal,
  stickerCount,
  visibleGoals,
} from '@/engine/goals';
import { useParentGuard } from '@/features/parent/unlock';
import { cn } from '@/lib/cn';

import { SaveWarning } from './SaveWarning';
import { goalActions, newGoalId, today, useGoals, useToday } from './store';

const WEEKDAYS = ['Sk', 'Pr', 'An', 'Tr', 'Kt', 'Pn', 'Št'];
/** Tėvų pataisymams rodoma ne daugiau dienų atgal (senesnės lentos — tik paskutinės). */
const MAX_DAYS_SHOWN = 42;

/** Tėvų zona: sukurti tikslą, pataisyti pamirštas dienas, paslėpti įvykdytą. Suaugusiems — įprastas tekstas. */
export function GoalsAdmin() {
  const router = useRouter();
  const { goals, loaded } = useGoals();
  const [creating, setCreating] = useState(false);
  const allowed = useParentGuard();
  const active = visibleGoals(goals);
  const archived = goals.filter((g) => g.archived).toSorted((a, b) => b.createdAt - a.createdAt);

  if (!loaded || !allowed) {
    return <main className="min-h-full" />;
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 p-6 text-base">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-black">Tikslų lenta</h1>
        <Pressable size="adult" tapSound={false} onClick={() => router.push('/tevams')}>
          ← Atgal
        </Pressable>
      </header>
      <SaveWarning />
      {active.length > 0 && (
        <Pressable size="adult" tone="hint" onClick={() => router.push('/tikslai')}>
          Atverti vaiko lentą →
        </Pressable>
      )}

      <details className="rounded-xl bg-surface px-4 py-3 text-sm">
        <summary className="cursor-pointer font-bold">
          Kaip lipdukai veikia geriausiai (trumpai)
        </summary>
        <ul className="mt-2 flex list-disc flex-col gap-1 pl-5">
          <li>
            <b>Vienas aiškus tikslas</b>, pasakytas teigiamai: „eiti miegoti laiku“, ne
            „nesiginčyti“. Geriausia 1, daugiausia {MAX_ACTIVE}.
          </li>
          <li>
            <b>Trumpai:</b> 4–6 m. vaikui 5–7 lipdukai iki prizo. Pirmas lipdukas — jau pirmą dieną.
            Pavyko — kitą kartą ilgesnė lenta.
          </li>
          <li>
            <b>Ne „iš eilės“:</b> skaičiuojami kartai, kai pavyko. Nepavyko — nieko neatimam, rytoj
            nauja diena.
          </li>
          <li>
            <b>Iškart ir kartu:</b> lipduką vaikas klijuoja pats, kai pavyko, o jūs pasakote, ką
            būtent padarė („Išsivalei dantukus pats!“). Balsas tai irgi pasako.
          </li>
          <li>
            <b>Prizas</b> — geriau kartu praleistas laikas (parkas, kepam kartu) nei daiktas.
            Lipdukų nenaudokite tam, ką vaikas ir taip mėgsta daryti (piešti, skaityti) — gali
            dingti noras.
          </li>
          <li>
            <b>Šlapinimasis naktį:</b> vaikas to nevaldo, todėl gydytojų gairės (NICE) pataria
            apdovanoti ne „sausą naktį“, o tai, ką gali padaryti: <b>prieš miegą — į tualetą</b>,{' '}
            <b>dieną gerti vandens</b>. Jei šlapinasi dažnai ir vaikui ≥ 5 m. — pasitarkite su
            gydytoju.
          </li>
          <li>
            <b>↺ Nepavyko – iš naujo</b> (prie tikslo): lipdukai nuimami, bet bandymas lieka{' '}
            <b>vaiko rekordu</b> („🏅 Rekordas: 3“), balsas padrąsina („Nieko tokio! Pradedam iš
            naujo.“) ir pasidžiaugia, kai rekordas pagerinamas. Be šio mygtuko praleista diena nieko
            neatima.
          </li>
          <li>
            <b>Nauji lipdukai:</b> už kiekvieną pasiektą tikslą vaikui atsirakina naujas lipdukas
            (🐉 🦁 🐬 …).
          </li>
        </ul>
      </details>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-black">
          Aktyvūs ({active.length}/{MAX_ACTIVE})
        </h2>
        {active.length === 0 && !creating && (
          <p className="text-ink-soft">
            Sukurkite pirmą tikslą. Vaikas jį ras pradžios ekrane paspaudęs „Tikslų lenta“.
          </p>
        )}
        {active.map((g) => (
          <GoalCard key={g.id} goal={g} />
        ))}
        {creating ? (
          <GoalForm onDone={() => setCreating(false)} />
        ) : canAddGoal(goals) ? (
          <Pressable
            size="adult"
            tone="primary"
            tapSound={false}
            className="self-start"
            onClick={() => setCreating(true)}
          >
            ＋ Naujas tikslas
          </Pressable>
        ) : (
          <p className="text-sm text-ink-soft">
            Daugiau nei {MAX_ACTIVE} tikslai vienu metu — per daug. Paslėpkite įvykdytą.
          </p>
        )}
      </section>

      {archived.length > 0 && (
        <details className="flex flex-col gap-2">
          <summary className="cursor-pointer text-xl font-black">
            Įvykdyti / paslėpti ({archived.length})
          </summary>
          <ul className="mt-3 flex flex-col gap-2">
            {archived.map((g) => (
              <li
                key={g.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface px-4 py-2"
              >
                <span>
                  {g.icon} <b>{g.title}</b> · {stickerCount(g)}/{g.days}
                  {g.prize && ` · ${g.prize.icon} ${g.prize.title}`}
                </span>
                <span className="flex flex-wrap gap-1">
                  {isComplete(g) ? (
                    <RepeatButton goal={g} disabled={!canAddGoal(goals)} />
                  ) : (
                    <Pressable
                      size="adult"
                      tapSound={false}
                      disabled={!canAddGoal(goals)}
                      onClick={() => goalActions.save({ ...g, archived: false })}
                    >
                      Grąžinti
                    </Pressable>
                  )}
                  <DeleteButton id={g.id} />
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </main>
  );
}

function GoalCard({ goal }: { goal: Goal }) {
  const day = useToday();
  const done = isComplete(goal);
  const span = Math.min(MAX_DAYS_SHOWN, Math.max(0, daysBetween(goal.startDay, day)) + 1);
  const days = Array.from({ length: span }, (_, i) => addDays(day, i - span + 1));
  const [editing, setEditing] = useState(false);

  if (editing) {
    return <GoalForm editing={goal} onDone={() => setEditing(false)} />;
  }

  return (
    <article className="flex flex-col gap-3 rounded-xl bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-lg font-black">
            {goal.icon} {goal.title}
          </div>
          <div className="text-sm text-ink-soft">
            {stickerCount(goal)} iš {goal.days} lipdukų
            {goal.prize ? ` · prizas: ${goal.prize.icon} ${goal.prize.title}` : ' · be prizo'}
            {done && ' · ✅ įvykdyta!'}
          </div>
          {goal.tries.length > 0 && (
            <div className="text-sm text-ink-soft" data-testid="tries">
              Ankstesni bandymai: {goal.tries.map((t) => t.count).join(', ')} · rekordas{' '}
              {bestCount(goal)}
              {stickerCount(goal) > record(goal) && ' (dabartinis — naujas!)'}
            </div>
          )}
        </div>
        <span className="flex flex-wrap gap-1">
          {done && (
            <Pressable
              size="adult"
              tone="correct"
              tapSound={false}
              onClick={() => goalActions.save({ ...goal, archived: true })}
            >
              Prizas įteiktas — paslėpti
            </Pressable>
          )}
          {done && <RepeatButton goal={goal} />}
          {!done && stickerCount(goal) > 0 && <RestartButton goal={goal} />}
          <Pressable size="adult" tapSound={false} onClick={() => setEditing(true)}>
            ✏️ Keisti
          </Pressable>
          <DeleteButton id={goal.id} />
        </span>
      </div>
      <div>
        <div className="mb-1 text-sm text-ink-soft">
          Dienos nuo pradžios. Paspauskite dieną: tuščia → lipdukas → ✕ neįvykdyta (tikslas tęsiasi,
          nieko nenunulina) → tuščia.
        </div>
        <div className="flex flex-wrap gap-1">
          {days.map((d) => {
            const mark = goal.marks[d];
            const missed = goal.missed.includes(d);
            const date = parseDay(d);
            // tuščia → lipdukas → neįvykdyta → tuščia (pilnoje lentoje naujo lipduko nebėra — iškart „neįvykdyta“)
            const next = () =>
              mark
                ? markMissed(goal, d)
                : missed
                  ? clearMissed(goal, d)
                  : done
                    ? markMissed(goal, d)
                    : markDay(goal, d, 'heart', Date.now());
            return (
              <button
                key={d}
                type="button"
                aria-pressed={Boolean(mark)}
                aria-label={`${d}${mark ? ' — yra lipdukas' : missed ? ' — neįvykdyta' : ''}`}
                className={cn(
                  'flex min-h-12 w-12 flex-col items-center justify-center rounded-lg border-2 text-xs leading-tight',
                  mark
                    ? 'border-line bg-hint'
                    : missed
                      ? 'border-muted-deep bg-muted text-ink-soft'
                      : 'border-dashed border-muted-deep',
                  d === day && 'outline-2 outline-primary',
                )}
                onClick={() => goalActions.save(next())}
              >
                <span>
                  {WEEKDAYS[date.getDay()]} {date.getDate()}
                </span>
                <span className="font-bold">
                  {mark ? stickerById(mark).emoji : missed ? '✕' : '·'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}

/**
 * Įvykdytą tikslą — iš naujo: senas paslepiamas (lieka archyve), sukuriamas toks pat su tuščia lenta
 * (auditas 2026-12-18: „Grąžinti“ atkurdavo pilną lentą, pakartoti nebuvo kaip).
 */
function RepeatButton({ goal, disabled }: { goal: Goal; disabled?: boolean }) {
  return (
    <Pressable
      size="adult"
      tapSound={false}
      disabled={disabled}
      onClick={() => {
        goalActions.save({ ...goal, archived: true });
        goalActions.save(
          createGoal(
            {
              id: newGoalId(),
              templateId: goal.templateId,
              title: goal.title,
              icon: goal.icon,
              days: goal.days,
              prize: goal.prize,
            },
            today(),
            Date.now(),
          ),
        );
      }}
    >
      🔁 Dar kartą
    </Pressable>
  );
}

/**
 * „Nepavyko – pradėti iš naujo“ (founderis 2026-12-20: „reikia nunulinti, nes nebuvo sausa“). Tik tėvų zonoje —
 * vaiko kelyje lipdukų niekas neatima. Bandymas lieka (`tries`): vaikas mato rekordą, balsas padrąsina.
 */
function RestartButton({ goal }: { goal: Goal }) {
  const [confirm, setConfirm] = useState(false);
  return confirm ? (
    <>
      <Pressable
        size="adult"
        tone="primary"
        tapSound={false}
        onClick={() => {
          goalActions.save(restartGoal(goal, today()));
          setConfirm(false);
        }}
      >
        Taip, iš naujo ({stickerCount(goal)} → rekordas)
      </Pressable>
      <Pressable size="adult" tapSound={false} onClick={() => setConfirm(false)}>
        Ne
      </Pressable>
    </>
  ) : (
    <Pressable size="adult" tapSound={false} onClick={() => setConfirm(true)}>
      ↺ Nepavyko – iš naujo
    </Pressable>
  );
}

function DeleteButton({ id }: { id: string }) {
  const [confirm, setConfirm] = useState(false);
  return confirm ? (
    <>
      <Pressable
        size="adult"
        tone="primary"
        tapSound={false}
        onClick={() => goalActions.remove(id)}
      >
        Taip, ištrinti
      </Pressable>
      <Pressable size="adult" tapSound={false} onClick={() => setConfirm(false)}>
        Ne
      </Pressable>
    </>
  ) : (
    <Pressable size="adult" tapSound={false} onClick={() => setConfirm(true)}>
      Ištrinti…
    </Pressable>
  );
}

type PrizeChoice = { kind: 'none' } | { kind: 'preset'; id: string } | { kind: 'custom' };

const prizeChoice = (prize: Goal['prize']): PrizeChoice =>
  !prize ? { kind: 'none' } : prize.id ? { kind: 'preset', id: prize.id } : { kind: 'custom' };

/** Naujas tikslas arba esamo keitimas (`editing`) — lipdukai ir pradžios diena lieka. */
function GoalForm({ onDone, editing }: { onDone: () => void; editing?: Goal }) {
  const [template, setTemplate] = useState<GoalTemplate | null | undefined>(
    editing ? (templateById(editing.templateId) ?? null) : undefined,
  );
  const [title, setTitle] = useState(editing?.title ?? '');
  const [icon, setIcon] = useState<string>(editing?.icon ?? CUSTOM_ICONS[0]);
  const [days, setDays] = useState(editing?.days ?? DEFAULT_DAYS);
  const todayKey = useToday();
  const [startDay, setStartDay] = useState(editing?.startDay ?? todayKey);
  const [prize, setPrize] = useState<PrizeChoice>(prizeChoice(editing?.prize ?? null));
  const [prizeTitle, setPrizeTitle] = useState(
    editing?.prize && !editing.prize.id ? editing.prize.title : '',
  );
  const [prizeIcon, setPrizeIcon] = useState<string>(
    editing?.prize && !editing.prize.id ? editing.prize.icon : CUSTOM_PRIZE_ICONS[0],
  );
  const placed = editing ? Object.keys(editing.marks).length : 0;

  // 1 žingsnis — šablonas arba savas
  if (template === undefined) {
    return (
      <div className="flex flex-col gap-3 rounded-xl border-2 border-dashed border-muted-deep p-4">
        <div className="font-bold">Koks tikslas?</div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {GOAL_TEMPLATES.map((t) => (
            <Pressable
              key={t.id}
              size="adult"
              tapSound={false}
              className="justify-start gap-2 text-left"
              onClick={() => {
                setTemplate(t);
                setTitle(t.title);
                setIcon(t.icon);
                setDays(t.days);
              }}
            >
              <span className="text-2xl">{t.icon}</span> {t.title}
            </Pressable>
          ))}
          <Pressable
            size="adult"
            tapSound={false}
            className="justify-start gap-2"
            onClick={() => setTemplate(null)}
          >
            <span className="text-2xl">✏️</span> Savas tikslas…
          </Pressable>
        </div>
        <Pressable size="adult" tapSound={false} className="self-start" onClick={onDone}>
          Atšaukti
        </Pressable>
      </div>
    );
  }

  const valid =
    title.trim().length > 0 && (prize.kind !== 'custom' || prizeTitle.trim().length > 0);
  const keepsTemplate =
    template !== null && template !== undefined && title.trim() === template.title;

  const submit = () => {
    const preset = prize.kind === 'preset' ? PRIZES.find((p) => p.id === prize.id) : undefined;
    const fields = {
      // pervadintas šablonas — nebe šablonas: balsas sakytų seną tekstą („dantukai“; auditas 2026-12-18)
      templateId: keepsTemplate ? template.id : null,
      title,
      icon,
      days,
      startDay,
      prize: preset
        ? { id: preset.id, icon: preset.icon, title: preset.title }
        : prize.kind === 'custom'
          ? { id: null, icon: prizeIcon, title: prizeTitle.trim() }
          : null,
    };
    goalActions.save(
      editing
        ? editGoal(editing, fields, Date.now())
        : createGoal({ id: newGoalId(), ...fields }, today(), Date.now()),
    );
    onDone();
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border-2 border-dashed border-muted-deep p-4">
      <label className="flex flex-col gap-1">
        <span className="font-bold">Tikslas</span>
        <input
          className="rounded-lg border-2 border-line bg-surface px-3 py-2 select-text"
          value={title}
          maxLength={60}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="pvz. Pasikabinti striukę"
        />
        {!keepsTemplate && (
          <span className="text-sm text-ink-soft">
            {template
              ? 'Pakeitus pavadinimą balsas sakys tik „Tavo tikslas“ (šablono balsas tinka tik jo tekstui).'
              : 'Savo tikslo balsas nepasakys (tik „Tavo tikslas“) — vaikas atpažins iš ikonos.'}
          </span>
        )}
      </label>

      <ChoiceRow label="Ikona">
        <EmojiPicker options={CUSTOM_ICONS} value={icon} onChange={setIcon} />
      </ChoiceRow>

      <ChoiceRow label="Kiek lipdukų iki tikslo">
        {DAY_OPTIONS.filter((n) => n >= placed || n === days).map((n) => (
          <Chip key={n} active={days === n} onClick={() => setDays(n)}>
            {n}
          </Chip>
        ))}
        {/* founderis 2026-12-21: „reikia savo skaičių įrašyti“ */}
        <DaysInput value={days} min={Math.max(1, placed)} onChange={setDays} />
      </ChoiceRow>

      <label className="flex flex-col gap-1">
        <span className="font-bold">Pradėta</span>
        <input
          type="date"
          max={todayKey}
          aria-label="Pradžios diena"
          className="self-start rounded-lg border-2 border-line bg-surface px-3 py-2 select-text"
          value={startDay}
          onChange={(e) => {
            const v = e.target.value;
            if (/^\d{4}-\d{2}-\d{2}$/.test(v)) {
              setStartDay(v > todayKey ? todayKey : v);
            }
          }}
        />
        <span className="text-sm text-ink-soft">
          Jei tikslas prasidėjo anksčiau — pasirinkite dieną; tada lentoje galėsite priklijuoti
          lipdukus ar pažymėti ✕ už praėjusias dienas.
        </span>
      </label>

      <ChoiceRow label="Prizas (nebūtina)">
        <Chip active={prize.kind === 'none'} onClick={() => setPrize({ kind: 'none' })}>
          Be prizo 🏆
        </Chip>
        {PRIZES.map((p) => (
          <Chip
            key={p.id}
            active={prize.kind === 'preset' && prize.id === p.id}
            onClick={() => setPrize({ kind: 'preset', id: p.id })}
          >
            {p.icon} {p.title}
          </Chip>
        ))}
        <Chip active={prize.kind === 'custom'} onClick={() => setPrize({ kind: 'custom' })}>
          ✏️ Savas…
        </Chip>
      </ChoiceRow>

      {prize.kind === 'custom' && (
        <div className="flex flex-col gap-2">
          <input
            className="rounded-lg border-2 border-line bg-surface px-3 py-2 select-text"
            value={prizeTitle}
            maxLength={40}
            onChange={(e) => setPrizeTitle(e.target.value)}
            placeholder="pvz. Važiuojam pas močiutę"
          />
          <div className="flex flex-wrap gap-1">
            <EmojiPicker options={CUSTOM_PRIZE_ICONS} value={prizeIcon} onChange={setPrizeIcon} />
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <Pressable size="adult" tone="primary" tapSound={false} disabled={!valid} onClick={submit}>
          {editing ? 'Išsaugoti' : 'Sukurti tikslą'}
        </Pressable>
        {!editing && (
          <Pressable size="adult" tapSound={false} onClick={() => setTemplate(undefined)}>
            ← Kitas tikslas
          </Pressable>
        )}
        <Pressable size="adult" tapSound={false} onClick={onDone}>
          Atšaukti
        </Pressable>
      </div>
    </div>
  );
}

const isPreset = (n: number) => (DAY_OPTIONS as readonly number[]).includes(n);
/** Laukelyje — tik ne mygtukų skaičius (mygtuko skaičius matosi paryškintas mygtukas). */
const shownDays = (n: number) => (isPreset(n) ? '' : String(n));
const parseDays = (text: string) => (/^\d+$/.test(text.trim()) ? Number(text) : NaN);

/**
 * Savas lipdukų skaičius. Laukelis turi savo tekstą (`draft`): kol renkama („1“ pakeliui į „12“) ar ↑/↓ pereina
 * per mygtukų skaičių (7, 10…), jis nedingsta (founderis 2026-12-21: „spaudžiu aukštyn — nunulina“). Tinkamas
 * skaičius iškart perduodamas; netinkamas pataisomas palikus laukelį. Paspaudus mygtuką (3, 5…) — laukelis tuščias.
 */
function DaysInput({
  value,
  min,
  onChange,
}: {
  value: number;
  min: number;
  onChange: (n: number) => void;
}) {
  const [draft, setDraft] = useState(() => shownDays(value));
  // kokią reikšmę laukelis paskutinę matė; kitokia — pakeista mygtuku → laukelis atnaujinamas
  const [seen, setSeen] = useState(value);
  if (value !== seen) {
    setSeen(value);
    setDraft(shownDays(value));
  }
  const commit = (n: number) => {
    setSeen(n);
    onChange(n);
  };

  return (
    <label className="flex items-center gap-2 rounded-lg border-2 border-dashed border-muted-deep px-2">
      <span className="text-sm text-ink-soft">savas:</span>
      <input
        type="number"
        inputMode="numeric"
        step={1}
        min={min}
        max={MAX_DAYS}
        aria-label="Savas lipdukų skaičius"
        className="w-20 rounded-lg border-2 border-line bg-surface px-2 py-1 text-center text-lg select-text"
        value={draft}
        placeholder="12"
        onChange={(e) => {
          const text = e.target.value;
          setDraft(text);
          const n = parseDays(text);
          if (n >= min && n <= MAX_DAYS) {
            commit(n);
          }
        }}
        onBlur={() => {
          const n = parseDays(draft);
          if (Number.isNaN(n)) {
            setDraft(shownDays(value));
            return;
          }
          const fixed = Math.max(min, clampDays(n));
          setDraft(String(fixed));
          commit(fixed);
        }}
      />
      <span className="text-sm text-ink-soft">
        {min > 1 ? `${min}–${MAX_DAYS}` : `iki ${MAX_DAYS}`}
      </span>
    </label>
  );
}

function ChoiceRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-bold">{label}</span>
      <div className="flex flex-wrap gap-1">{children}</div>
    </div>
  );
}

function Chip({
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

/** Pirmas „simbolis“ (emoji su modifikatoriais — vienas grafemas). */
const firstGrapheme = (s: string) =>
  [...new Intl.Segmenter('lt', { granularity: 'grapheme' }).segment(s.trim())][0]?.segment ?? '';

/**
 * Ikonų pasirinkimas: paruoštas sąrašas + laukelis „savas“ — tėvai įveda bet kurį emoji
 * (telefone/planšetėje — emoji klaviatūra, Mac — Ctrl+Cmd+Tarpas).
 */
function EmojiPicker({
  options,
  value,
  onChange,
}: {
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const own = options.includes(value) ? '' : value;
  return (
    <>
      {options.map((i) => (
        <Chip key={i} active={value === i} onClick={() => onChange(i)}>
          <span className="text-2xl">{i}</span>
        </Chip>
      ))}
      <label className="flex items-center gap-2 rounded-lg border-2 border-dashed border-muted-deep px-2">
        <span className="text-sm text-ink-soft">savas:</span>
        <input
          className="w-16 rounded-lg border-2 border-line bg-surface px-2 py-1 text-center text-2xl select-text"
          value={own}
          aria-label="Savas emoji"
          placeholder="😀"
          onChange={(e) => {
            const g = firstGrapheme(e.target.value);
            if (g) {
              onChange(g);
            }
          }}
        />
      </label>
    </>
  );
}
