'use client';

import { useEffect } from 'react';

/** Slides the colours of the foil sideways as the mouse moves, as if the page were tilted in the hand. */
export default function FoilTilt() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const page = document.querySelector<HTMLElement>('.cyber');
    let frame = 0;
    const follow = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => page?.style.setProperty('--tilt', (event.clientX / window.innerWidth).toFixed(3)));
    };
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', follow);
    };
  }, []);

  return null;
}
