'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/canvas';

const DURATION = 1300;

/** Counts up to the first number in the text, such as "27 Papers" or "3.89 / 4.00", when it comes into view. */
export default function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const match = text.match(/\d+(\.\d+)?/);
    if (!match || prefersReducedMotion()) return;
    const decimals = match[1] ? match[1].length - 1 : 0;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, Math.max(0, now - start) / DURATION);
          const value = Number(match[0]) * (1 - (1 - progress) ** 4);
          setShown(progress === 1 ? text : text.replace(match[0], value.toFixed(decimals)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
