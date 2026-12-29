'use client';

import { useEffect, useRef, useState } from 'react';
import { HeartPulse } from 'lucide-react';
import { prefersReducedMotion, prepareCanvas, useFrameWhileVisible } from '@/lib/canvas';
import { BeatDetector, HeartSimulator, SAMPLE_RATE, type DetectedBeat } from '@/lib/heartRhythm';

/** Screen pixels for one second of signal. */
const SPEED = 105;

/** A simulated heartbeat with a detector that watches it live. `children` is the still drawing shown without motion. */
export default function EcgMonitor({ children }: { children: React.ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heart = useRef(new HeartSimulator());
  const detector = useRef(new BeatDetector());
  const signal = useRef<number[]>([]);
  const found = useRef<DetectedBeat[]>([]);
  const lastFrame = useRef<number | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [rate, setRate] = useState<number | null>(null);
  const [caught, setCaught] = useState(0);
  const [isAlert, setIsAlert] = useState(false);

  useEffect(() => setIsLive(!prefersReducedMotion()), []);

  useEffect(() => {
    if (!caught) return;
    setIsAlert(true);
    const timer = setTimeout(() => setIsAlert(false), 3200);
    return () => clearTimeout(timer);
  }, [caught]);

  useFrameWhileVisible(boxRef, (now) => {
    if (!isLive || !canvasRef.current) return;
    // After a pause off screen, carry on from here instead of catching up.
    const seconds = Math.min(0.05, (now - (lastFrame.current ?? now)) / 1000);
    lastFrame.current = now;
    const { context, width, height } = prepareCanvas(canvasRef.current);
    const keep = Math.ceil((width / SPEED + 1) * SAMPLE_RATE);
    const read = () => {
      const value = heart.current.next();
      signal.current.push(value);
      const beat = detector.current.read(value, heart.current.time);
      if (!beat) return;
      found.current.push(beat);
      if (beat.isEarly) setCaught((count) => count + 1);
      const gap = detector.current.usualGap;
      if (gap) setRate(Math.round(60 / gap));
    };
    // Fill the screen on the first frame.
    if (signal.current.length === 0) for (let i = 0; i < keep; i++) read();
    for (let i = Math.round(seconds * SAMPLE_RATE); i > 0; i--) read();
    signal.current = signal.current.slice(-keep);
    found.current = found.current.slice(-20);

    const end = heart.current.time;
    const head = width - 26;
    const toX = (time: number) => head - (end - time) * SPEED;
    const toY = (value: number) => height * 0.68 - value * height * 0.46;

    context.strokeStyle = '#0B4263';
    context.lineWidth = 1;
    context.beginPath();
    const shift = (end * SPEED) % 20;
    for (let x = -shift; x < width; x += 20) {
      context.moveTo(x, 0);
      context.lineTo(x, height);
    }
    for (let y = 20; y < height; y += 20) {
      context.moveTo(0, y);
      context.lineTo(width, y);
    }
    context.stroke();

    context.font = `600 13px ${getComputedStyle(canvasRef.current).fontFamily}`;
    found.current.forEach((beat) => {
      const x = toX(beat.time);
      context.fillStyle = beat.isEarly ? 'rgba(193, 18, 31, 0.75)' : 'rgba(102, 155, 188, 0.28)';
      context.beginPath();
      context.roundRect(x - (beat.isEarly ? 22 : 11), 12, beat.isEarly ? 44 : 22, height - 24, 6);
      context.fill();
      if (beat.isEarly) {
        context.fillStyle = '#FFFFFF';
        context.fillText('early', x + 28, 27);
      }
    });

    context.strokeStyle = '#FDF0D5';
    context.lineWidth = 2.5;
    context.lineJoin = 'round';
    context.beginPath();
    signal.current.forEach((value, index) => {
      const x = toX(end - (signal.current.length - 1 - index) / SAMPLE_RATE);
      if (index) context.lineTo(x, toY(value));
      else context.moveTo(x, toY(value));
    });
    context.stroke();

    const y = toY(signal.current[signal.current.length - 1]);
    context.fillStyle = 'rgba(253, 240, 213, 0.25)';
    context.beginPath();
    context.arc(head, y, 9, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#FFFFFF';
    context.beginPath();
    context.arc(head, y, 4, 0, Math.PI * 2);
    context.fill();
  });

  // The box is always there, because the frame loop starts watching it before the monitor goes live.
  if (!isLive) return <div ref={boxRef}>{children}</div>;
  return (
    <div ref={boxRef}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Simulated heartbeat, scrolling past. Each beat the detector finds is highlighted, and early beats turn red."
        className="block aspect-[3/1] w-full"
      />
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-deep-line px-5 py-3 sm:px-7">
        <p className="text-[0.9375rem]" role="status">
          {isAlert ? (
            <strong className="text-white">Early beat caught</strong>
          ) : (
            <>
              Steady, <span className="tabular-nums">{rate ?? '--'}</span> beats a minute
            </>
          )}
          {caught > 0 && <span className="tabular-nums"> ({caught} caught)</span>}
        </p>
        <button
          type="button"
          onClick={() => heart.current.addEarlyBeat()}
          className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full bg-white px-4 text-[0.9375rem] font-semibold text-ink-primary transition-colors hover:bg-accent-soft"
        >
          <HeartPulse className="h-4 w-4 text-accent-primary" aria-hidden="true" /> Add an early beat
        </button>
      </div>
    </div>
  );
}
