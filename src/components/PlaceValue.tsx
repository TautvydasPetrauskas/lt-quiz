import { cn } from '@/lib/cn';

/**
 * Skaičiaus sandara (1 klasė) — piešiama SVG, ne generuojama (assets.md: kiekiai turi būti tikslūs).
 * Pagaliukas / ryšulys (10 pagaliukų su gumyte) — „Surišk dešimtį“;
 * strypelis (10 sujungtų kubelių) ir kubelis — „Dešimtys ir vienetai“.
 */

const LINE = 'var(--color-line)';

/** Vienas skaičiavimo pagaliukas (stačias). */
export function Stick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 100" aria-hidden className={cn('h-20 w-auto', className)}>
      <rect
        x="2"
        y="2"
        width="8"
        height="96"
        rx="4"
        fill="var(--color-stick)"
        stroke={LINE}
        strokeWidth="2.5"
      />
    </svg>
  );
}

/** Dešimties ryšulys: 10 pagaliukų, suveržtų raudona gumyte per vidurį. */
export function StickBundle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 100" aria-hidden className={cn('h-20 w-auto', className)}>
      {Array.from({ length: 10 }, (_, i) => {
        // dvi eilės (priekinė ir galinė), kad atrodytų kaip pluoštas
        const back = i % 2 === 1;
        const x = 2 + Math.floor(i / 2) * 8 + (back ? 4 : 0);
        return (
          <rect
            key={i}
            x={x}
            y={back ? 2 : 4}
            width="6"
            height="94"
            rx="3"
            fill="var(--color-stick)"
            stroke={LINE}
            strokeWidth="2"
            opacity={back ? 0.85 : 1}
          />
        );
      })}
      <rect
        x="0.5"
        y="44"
        width="43"
        height="10"
        rx="5"
        fill="var(--color-band)"
        stroke={LINE}
        strokeWidth="2"
      />
    </svg>
  );
}

const U = 10; // kubelio kraštinė
const ROD_GAP = 4;
const PAD = 2;

/** Strypelis (10 kubelių vienas ant kito) viewBox'e nuo (x, y). */
function RodShape({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={U}
        height={U * 10}
        rx="2"
        fill="var(--color-rod)"
        stroke={LINE}
        strokeWidth="1.6"
      />
      {Array.from({ length: 9 }, (_, i) => (
        <line
          key={i}
          x1={x}
          x2={x + U}
          y1={y + U * (i + 1)}
          y2={y + U * (i + 1)}
          stroke={LINE}
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

function CubeShape({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x}
      y={y}
      width={U}
      height={U}
      rx="2"
      fill="var(--color-cube)"
      stroke={LINE}
      strokeWidth="1.6"
    />
  );
}

/**
 * Skaičius iš strypelių ir kubelių: strypeliai kairėje, kubeliai dešinėje stulpeliais po 5 (iš apačios),
 * kaip pirmokų pratybose. Plotis — pagal kiekį (`aspect-ratio`), aukštis — iš `className`.
 */
export function Blocks({
  tens,
  ones,
  className,
}: {
  tens: number;
  ones: number;
  className?: string;
}) {
  const rodsW = tens > 0 ? tens * (U + ROD_GAP) - ROD_GAP : 0;
  const cubeCols = Math.ceil(ones / 5);
  const cubesW = cubeCols > 0 ? cubeCols * (U + 2) - 2 : 0;
  const gap = tens > 0 && ones > 0 ? 8 : 0;
  const w = rodsW + gap + cubesW + PAD * 2;
  const h = U * 10 + PAD * 2;
  const cubesX = PAD + rodsW + gap;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden
      className={cn('h-24 w-auto', className)}
      style={{ aspectRatio: `${w} / ${h}` }}
      data-tens={tens}
      data-ones={ones}
    >
      {Array.from({ length: tens }, (_, i) => (
        <RodShape key={`r${i}`} x={PAD + i * (U + ROD_GAP)} y={PAD} />
      ))}
      {Array.from({ length: ones }, (_, i) => (
        <CubeShape
          key={`c${i}`}
          x={cubesX + Math.floor(i / 5) * (U + 2)}
          y={PAD + U * 10 - (i % 5) * (U + 2) - U}
        />
      ))}
    </svg>
  );
}

/** Mygtukų ikonos: vienas strypelis / vienas kubelis. */
export function RodIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 104" aria-hidden className={cn('h-14 w-auto', className)}>
      <RodShape x={2} y={2} />
    </svg>
  );
}

export function CubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden className={cn('size-8', className)}>
      <CubeShape x={2} y={2} />
    </svg>
  );
}
