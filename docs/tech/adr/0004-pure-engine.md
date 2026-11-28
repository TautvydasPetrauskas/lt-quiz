# ADR 0004 — Engine kaip grynas TypeScript

**Statusas:** priimta (2026-11-26)

**Sprendimas:** `src/engine` ir `src/content` neimportuoja React, Next, naršyklės API (išskyrus `browserStore`, kuris naudoja `window` tik iškviestas). UI gauna serializuojamą `Task` ir siunčia `Answer`.

**Kodėl:** greiti unit testai be DOM; tą patį engine naudos būsimas native app; UI keitimas nepalies logikos; AI agentams aiški riba „logika vs vaizdas“.
