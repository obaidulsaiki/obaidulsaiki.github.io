import { useEffect, useRef, type RefObject } from 'react';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `draw` on every frame, but only while the element is on screen, so nothing runs in the background. */
export function useFrameWhileVisible(ref: RefObject<Element>, draw: (time: number) => void) {
  const latest = useRef(draw);
  latest.current = draw;
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const loop = (time: number) => {
      // On leaving a page, React clears the ref a moment before the cleanup below stops the loop.
      if (!ref.current) return;
      latest.current(time);
      frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

/** Matches the canvas to its size on the page and returns a context that is measured in CSS pixels. */
export function prepareCanvas(canvas: HTMLCanvasElement) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const context = canvas.getContext('2d')!;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  return { context, width, height };
}

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
