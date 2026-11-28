'use client';

import { useDraggable } from '@dnd-kit/core';
import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

/** Apgaubia mygtuką: tempiamas originalas lieka vietoje blankus, juda DragOverlay kopija. */
export function Draggable({
  id,
  disabled,
  children,
  className,
}: {
  id: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const { setNodeRef, listeners, isDragging } = useDraggable({ id, disabled });

  return (
    <span
      ref={setNodeRef}
      {...listeners}
      className={cn('inline-flex touch-none', isDragging && 'opacity-30', className)}
    >
      {children}
    </span>
  );
}
