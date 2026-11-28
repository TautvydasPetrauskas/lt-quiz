# ADR 0001 — Vienas Next.js app, be atskiro backend'o

**Statusas:** priimta (2026-11-26)

**Kontekstas:** svarstyta Next.js + Express + Drizzle monorepo. v1 neturi serverio logikos (generavimas ir tikrinimas — kliente, progresas — localStorage). MVP reikės login ir progreso — tai keli CRUD.

**Sprendimas:** vienas Next.js app. Serverio poreikiai (MVP) — Route Handlers / Server Actions + Postgres (Neon) + Drizzle `src/db/`.

**Pasekmės:** vienas deploy, nėra CORS/auth tarp servisų, bendri tipai be packages. Atskiras API atsirastų tik dėl native app su tuo pačiu backend'u ar ilgų background job'ų — tada `apps/api` + `packages/engine`; `src/engine` jau paruoštas iškėlimui.
