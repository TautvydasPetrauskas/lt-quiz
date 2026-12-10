'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import { cardImageSrc } from '@/content/card-images';
import { cn } from '@/lib/cn';

/** Kurių kortelių paveikslėlių nėra — kad 404 nekartotume kiekvieną kartą atidarius temas. */
const missing = new Set<string>();

/**
 * Kortelės paveikslėlis `public/sprites/card-<id>.webp`; kol failo nėra — `fallback` (emoji / SVG ikona).
 * Taip founderis įdeda failą ir jis iškart matosi, kodo keisti nereikia.
 */
export function CardImage({
  id,
  fallback,
  className,
}: {
  id: string;
  fallback: ReactNode;
  className?: string;
}) {
  const [failed, setFailed] = useState(() => missing.has(id));
  const imgRef = useRef<HTMLImageElement>(null);

  // SSR: 404 gali įvykti dar prieš hidrataciją — tada onError nesuveikia
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) {
      missing.add(id);
      setFailed(true);
    }
  }, [id]);

  if (failed) {
    return fallback;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- statiniai webp, next/image čia nereikalingas
    <img
      src={cardImageSrc(id)}
      alt=""
      draggable={false}
      decoding="async"
      className={cn('size-20 object-contain md:size-28', className)}
      ref={imgRef}
      onError={() => {
        missing.add(id);
        setFailed(true);
      }}
    />
  );
}
