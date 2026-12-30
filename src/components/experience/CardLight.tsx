'use client';

import { useEffect } from 'react';

/** Tells the card under the mouse where the mouse is, so its light can follow. */
export default function CardLight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    let frame = 0;
    const follow = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>('.cyber-card');
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--x', `${Math.round(event.clientX - box.left)}px`);
        card.style.setProperty('--y', `${Math.round(event.clientY - box.top)}px`);
      });
    };
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', follow);
    };
  }, []);

  return null;
}
