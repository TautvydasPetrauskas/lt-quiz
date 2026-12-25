'use client';

import { useEffect, useRef } from 'react';

import { ALL_CATEGORIES, getTopic, GRADE1_CATEGORIES } from '@/content/catalog';

type CardId = (typeof ALL_CATEGORIES)[number]['cards'][number];

function Example({ card, children }: { card: CardId; children: React.ReactNode }) {
  const category = ALL_CATEGORIES.find((c) => c.cards.some((id) => id === card));
  return (
    <div className="rounded-xl bg-paper p-3">
      <p className="mb-1 font-extrabold">
        {GRADE1_CATEGORIES.some((c) => c.id === category?.id) && '1 klasė · '}
        {category?.title} → {getTopic(card)?.title}
      </p>
      {children}
    </div>
  );
}

function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details
      className="group border-t border-muted"
      onToggle={({ currentTarget }) => {
        if (currentTarget.open) {
          currentTarget.scrollIntoView({ block: 'nearest' });
        }
      }}
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-3 font-extrabold [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden
          className="grid size-7 shrink-0 place-items-center rounded-full bg-sky text-xl leading-none group-open:bg-hint"
        >
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:block">−</span>
        </span>
      </summary>
      <div className="flex flex-col gap-3 pb-5 leading-relaxed select-text">{children}</div>
    </details>
  );
}

export function ProgramFaq({ sources = false }: { sources?: boolean }) {
  return (
    <section
      aria-labelledby="programa"
      className="mx-auto w-full max-w-2xl rounded-tile bg-surface px-4 py-4 text-left shadow-lift md:px-7"
    >
      <h2 id="programa" className="mb-1 text-xl font-black md:text-2xl">
        Ko vaikas mokosi žaisdamas?
      </h2>
      <p className="mb-4 text-ink-soft">Klausimai tėvams apie 5–7 metų vaikų užduotis</p>
      <Question title="Kaip užduotys susijusios su mokyklos programa?">
        <p>
          „Užduotėlėse“ vaikas renkasi temą ir lavina konkretų įgūdį. Pavyzdžiui, ieškodamas
          skaičiaus tiesėje jis mokosi suprasti skaičių tvarką ir atstumus tarp jų.
        </p>
        <p>
          Pavyzdžius palyginome su 1 klasės matematikos ir 1–2 klasių lietuvių kalbos ir literatūros
          bendrosiomis programomis. Lietuvių kalbos programa abiem klasėms bendra. Vaikas gali
          pradėti nuo jam pažįstamų raidžių dar prieš mokyklą.
        </p>
        <p>
          Žaidimas apima dalį programos. Pavyzdžiui, sudėti ir atimti čia galima iki 20, o pirmoje
          klasėje vaikai dirba ir su didesniais skaičiais. Rašymą ranka ir pokalbį apie knygą verta
          praktikuoti atskirai.
        </p>
      </Question>
      <Question title="Kurios užduotys padeda suprasti matematiką?">
        <p>
          1 klasės programoje vaikai tyrinėja skaičius iki 100, mokosi skaičiuoti pinigus ir matuoti
          laiką.
        </p>
        <Example card="kur-tieseje">
          Kur tarp 30 ir 40 yra 34? Paprašykite vaiko parodyti, nuo kurio skaičiaus pradėjo
          skaičiuoti ir kiek žingsnių nuėjo.
        </Example>
        <Example card="parduotuve">
          Vaikas renka monetas pirkiniui. Namuose pasiūlykite tą pačią sumą sudėti dviem būdais.
          Pavyzdžiui, 4 centus galima sudėti iš dviejų monetų po 2 centus arba keturių po 1 centą.
        </Example>
        <Example card="laikrodis">
          Pradėkite nuo pilnų valandų. Paklauskite, kuri rodyklė padėjo atpažinti trečią valandą.
          Tada suraskite tokį pat laiką namų laikrodyje.
        </Example>
      </Question>
      <Question title="Kaip nuo raidžių pereiti prie skaitymo?">
        <p>
          1–2 klasėse vaikai mokosi susieti garsą su raide, perskaityti žodžius ir suprasti sakinio
          mintį. Pradėkite ten, kur vaikui dar smagu bandyti pačiam.
        </p>
        <Example card="pirmoji-raide">
          Vaikas susieja žodžio pradžią su raide. Paprašykite sugalvoti kitą žodį, kuris prasideda
          tuo pačiu garsu.
        </Example>
        <Example card="sudek-zodi">
          Vaikas sudeda žodį iš skiemenų. Pasiūlykite ištarti kiekvieną skiemenį atskirai, o paskui
          visą žodį kartu.
        </Example>
        <Example card="trumpi-sakiniai">
          Vaikas skaito pats ir parenka paveikslėlį. Perskaičius „Katė po lova“, paklauskite, kas
          pasikeistų, jei parašytume „Katė ant lovos“.
        </Example>
      </Question>
      <Question title="Ką vaikas sužino apie gamtą ir pasaulį?">
        <p>
          Skirtukai „Pasaulis“ ir „Gyvūnai“ remiasi priešmokyklinio ugdymo programa. Joje vaikas
          atpažįsta naminius ir laukinius gyvūnus, keletą medžių ir krūmų, pastebi metų laikų
          požymius. Sunkesniuose lygiuose atsiranda 1–2 klasių gamtos mokslų ir visuomeninio ugdymo
          turinys: kaip žiemoja gyvūnai, kitų šalių gyvūnai, medžiai pagal lapus ir vaisius.
        </p>
        <Example card="kur-gyvena">
          Vaikas rūšiuoja gyvūnus į ūkį ir mišką, vėliau – į šaltus ir karštus kraštus.
          Pasivaikščiojant paklauskite, kuriuos gyvūnus galima sutikti netoli namų, o kurių – tik
          zoologijos sode.
        </Example>
        <Example card="kaip-ziemoja">
          Vieni gyvūnai žiemą miega, kiti išskrenda į šiltus kraštus, treti lieka ir ieško maisto.
          Žiemą kartu pastebėkite, kokie paukščiai atskrenda prie lesyklėlės.
        </Example>
        <Example card="koks-medis">
          Iš pradžių vaikas atpažįsta medį iš paveikslėlio, vėliau – iš lapo, gilės ar kankorėžio.
          Parke parinkite kelis lapus ir paklauskite, nuo kurio medžio jie nukrito.
        </Example>
        <Example card="metu-laikai">
          Vaikas susieja požymį su metų laiku: žibuoklė – pavasaris, gilė – ruduo. Paklauskite, ką
          šiandien mato pro langą ir koks dabar metų laikas.
        </Example>
      </Question>
      <Question title="Ką reiškia žvaigždutės ir lygiai?">
        <p>
          Prie įgūdžio rodoma nuo vienos iki penkių žvaigždučių. Jos žymi užduoties sunkumą. Net
          penkios žvaigždutės neparodo, ar vaikas jau išmoko visą klasės kursą.
        </p>
        <p>
          Kiekvieno įgūdžio lygis keičiasi atskirai. Vaikas gali spręsti sudėtingesnę sudėtį ir dar
          tik pradėti skaityti. Viršuje sukauptos žvaigždutės rodo žaidžiant pelnytus apdovanojimus.
        </p>
      </Question>
      <Question title="Ką daryti, kai vaikui nepavyksta?">
        <p>
          Paspauskite garsiakalbį ir kartu išklausykite klausimą dar kartą. Po kelių bandymų
          žaidimas padeda pastebėti atsakymą. Kai kuriose sudėties ir atimties užduotyse atsiranda
          langelių, kuriuos galima suskaičiuoti.
        </p>
        <p>
          Duokite laiko pabandyti pačiam. Užuot pasakę atsakymą į 8 + 5, paklauskite „Kiek trūksta
          iki dešimties?“ Pasiūlykite iš penkių kaladėlių dvi pristumti prie aštuonių. Kiek dar liko
          pridėti?
        </p>
      </Question>
      <Question title="Kaip pastebėti pažangą?">
        <p>
          Pradžios ekrane 3 sekundes palaikykite „Tėvams“. Skiltyje „Progresas“ matysite kiekvieno
          įgūdžio lygį, bandymų skaičių ir kokią dalį užduočių vaikas įveikė iš pirmo karto.
        </p>
        <p>
          Po kelių dienų pasiūlykite panašią užduotį be ekrano. Pavyzdžiui, padėkite žaislą po kėde
          ir paprašykite pasakyti, kur jis yra. Stebėkite, ar vaikas gali paaiškinti savo atsakymą
          be užuominos.
        </p>
      </Question>
      <Question title="Kur rasti bendrąsias programas?">
        {sources ? (
          <div className="flex flex-col gap-3 font-bold underline underline-offset-4">
            <a
              href="https://emokykla.lt/bendrosios-programos/pradinis-ugdymas/5"
              target="_blank"
              rel="noreferrer"
            >
              „Emokykla“ · Matematika ↗
            </a>
            <a
              href="https://emokykla.lt/bendrosios-programos/pradinis-ugdymas/22"
              target="_blank"
              rel="noreferrer"
            >
              „Emokykla“ · Lietuvių kalba ir literatūra ↗
            </a>
            <a
              href="https://emokykla.lt/bendrosios-programos/pradinis-ugdymas/8"
              target="_blank"
              rel="noreferrer"
            >
              „Emokykla“ · Priešmokyklinis ugdymas ↗
            </a>
            <a
              href="https://emokykla.lt/bendrosios-programos/pradinis-ugdymas/38"
              target="_blank"
              rel="noreferrer"
            >
              „Emokykla“ · Gamtos mokslai ↗
            </a>
            <a
              href="https://emokykla.lt/bendrosios-programos/pradinis-ugdymas/50"
              target="_blank"
              rel="noreferrer"
            >
              „Emokykla“ · Visuomeninis ugdymas ↗
            </a>
          </div>
        ) : (
          <p>
            Oficialias „Emokyklos“ nuorodas rasite tėvų zonos apačioje. Pradžios ekrane 3 sekundes
            palaikykite „Tėvams“ ir atverkite ten šį klausimą.
          </p>
        )}
        <p>
          Skiltyje „Mokymo(si) turinys“ pasirinkite matematikos 1 klasę arba lietuvių kalbos ir
          literatūros, gamtos mokslų ar visuomeninio ugdymo 1–2 klasių koncentrą. Skiltyje
          „Pasiekimų raida“ aprašyta, kaip gebėjimai auga per kelerius metus.
        </p>
      </Question>
    </section>
  );
}

export function HomeProgramFaq() {
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const reveal = () => {
      if (location.hash === '#programa' && panel.current) {
        panel.current.open = true;
        panel.current.scrollIntoView();
      }
    };
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);

  return (
    <details
      ref={panel}
      className="group/faq w-full"
      onToggle={(event) => {
        if (event.currentTarget.open) {
          event.currentTarget.scrollIntoView();
        }
      }}
    >
      <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-full bg-surface/90 px-4 text-sm font-extrabold shadow-sm md:text-base [&::-webkit-details-marker]:hidden">
        Apie programą ir užduotis
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 group-open/faq:rotate-180">
          <path
            d="m3 6 5 5 5-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>
      <div className="pt-4">
        <ProgramFaq />
      </div>
    </details>
  );
}
