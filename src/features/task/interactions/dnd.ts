import { MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';

/**
 * Pelė + touch. Aktyvuojama tik pajudinus ≥ 8 px — trumpas paspaudimas lieka „paspaudimu“
 * (paspausk-paspausk alternatyva tempimui, kids-ux.md 7).
 */
export function useKidSensors() {
  return useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { distance: 8 } }),
  );
}
