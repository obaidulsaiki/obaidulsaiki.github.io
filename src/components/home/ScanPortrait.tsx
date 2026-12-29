'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import PixelSprite from '@/components/common/PixelBunny';
import { clamp, prefersReducedMotion, prepareCanvas, useFrameWhileVisible } from '@/lib/canvas';

const SRC = '/images/portrait.webp';
/** Where the photo is anchored, as in object-position. */
const FOCUS = { x: 0.5, y: 0.14 };
const DOT = 6;
const SCAN_MS = 2600;
const LENS = 105;
const GREETING_MS = 5000;
const BACKDROP = '0, 36, 56';

interface Dot {
  x: number;
  y: number;
  /** 0 is black, 1 is white. */
  light: number;
  colour: string;
  noise: string;
  /** Where the dot drifts to while it is noise. */
  driftX: number;
  driftY: number;
}

/** Reads the photo as a grid of dots, cropped exactly like the picture on the page. */
function readDots(photo: HTMLImageElement, width: number, height: number): Dot[] {
  const columns = Math.ceil(width / DOT);
  const rows = Math.ceil(height / DOT);
  const canvas = document.createElement('canvas');
  canvas.width = columns;
  canvas.height = rows;
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  const scale = Math.max(columns / photo.naturalWidth, rows / photo.naturalHeight);
  const w = photo.naturalWidth * scale;
  const h = photo.naturalHeight * scale;
  context.drawImage(photo, (columns - w) * FOCUS.x, (rows - h) * FOCUS.y, w, h);
  const { data } = context.getImageData(0, 0, columns, rows);
  return Array.from({ length: columns * rows }, (_, index) => {
    const [r, g, b] = [data[index * 4], data[index * 4 + 1], data[index * 4 + 2]];
    const grey = Math.round(70 + Math.random() * 150);
    return {
      x: ((index % columns) + 0.5) * DOT,
      y: (Math.floor(index / columns) + 0.5) * DOT,
      light: (r * 0.3 + g * 0.59 + b * 0.11) / 255,
      colour: `rgb(${r},${g},${b})`,
      noise: `rgb(${Math.round(grey * 0.62)},${Math.round(grey * 0.85)},${grey})`,
      driftX: (Math.random() - 0.5) * 90,
      driftY: (Math.random() - 0.5) * 90,
    };
  });
}

/**
 * The portrait, rebuilt from noise like a low-dose scan. Afterwards the pointer
 * works as a lens that shows the photo as the dots a model would read.
 */
export default function ScanPortrait({ children }: { children: React.ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dots = useRef<{ list: Dot[]; width: number; height: number }>({ list: [], width: 0, height: 0 });
  const scanStart = useRef<number | null>(null);
  const lens = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, radius: 0, isOn: false });
  const [isReady, setIsReady] = useState(false);
  const [isRecognised, setIsRecognised] = useState(false);

  const startScan = useCallback(() => {
    lens.current.isOn = false;
    setIsRecognised(false);
    scanStart.current = performance.now();
  }, []);

  // The greeting after a scan leaves by itself.
  useEffect(() => {
    if (!isRecognised) return;
    const timer = setTimeout(() => setIsRecognised(false), GREETING_MS);
    return () => clearTimeout(timer);
  }, [isRecognised]);

  useEffect(() => {
    const photo = photoRef.current;
    if (!photo || prefersReducedMotion()) return;
    let isMounted = true;
    photo.decode().then(
      () => {
        if (!isMounted) return;
        setIsReady(true);
        startScan();
      },
      () => {} // The photo itself is still shown.
    );
    return () => {
      isMounted = false;
    };
  }, [startScan]);

  useFrameWhileVisible(boxRef, (time) => {
    const canvas = canvasRef.current;
    const photo = photoRef.current;
    if (!canvas || !photo || !isReady) return;
    const view = lens.current;
    view.radius += ((view.isOn ? LENS : 0) - view.radius) * 0.14;
    const isScanning = scanStart.current !== null;
    if (!isScanning && view.radius < 0.5) {
      if (view.radius > 0) prepareCanvas(canvas);
      view.radius = 0;
      return;
    }

    const { context, width, height } = prepareCanvas(canvas);
    if (dots.current.width !== width || dots.current.height !== height) {
      dots.current = { list: readDots(photo, width, height), width, height };
    }
    const { list } = dots.current;

    if (isScanning) {
      const elapsed = Math.max(0, time - scanStart.current!);
      const progress = clamp(elapsed / SCAN_MS);
      const eased = progress * progress * (3 - 2 * progress);
      const line = eased * (height + 90) - 10;
      const appear = clamp(elapsed / 260);

      // Above the line the real photo shows through; below it there is only noise.
      const shade = context.createLinearGradient(0, line - 70, 0, line);
      shade.addColorStop(0, `rgba(${BACKDROP}, 0)`);
      shade.addColorStop(1, `rgba(${BACKDROP}, ${appear})`);
      context.fillStyle = shade;
      context.fillRect(0, line - 70, width, height - line + 70);

      for (const dot of list) {
        const below = dot.y - line;
        if (below < -70) continue;
        const chaos = clamp(below / (height * 0.42));
        const spread = chaos * chaos;
        const size = DOT * (0.45 + 0.5 * dot.light) * (1 - chaos * 0.35);
        context.globalAlpha = appear * (below < 0 ? 1 + below / 70 : 1);
        context.fillStyle = chaos > 0.32 ? dot.noise : dot.colour;
        const flicker = chaos * 3;
        context.fillRect(
          dot.x + dot.driftX * spread + (Math.random() - 0.5) * flicker - size / 2,
          dot.y + dot.driftY * spread + (Math.random() - 0.5) * flicker - size / 2,
          size,
          size
        );
      }
      context.globalAlpha = appear;
      const glow = context.createLinearGradient(0, line - 26, 0, line + 26);
      glow.addColorStop(0, 'rgba(193, 18, 31, 0)');
      glow.addColorStop(0.5, 'rgba(193, 18, 31, 0.55)');
      glow.addColorStop(1, 'rgba(193, 18, 31, 0)');
      context.fillStyle = glow;
      context.fillRect(0, line - 26, width, 52);
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, line - 1, width, 2);
      context.globalAlpha = 1;
      if (progress === 1) {
        scanStart.current = null;
        setIsRecognised(true);
      }
      return;
    }

    view.x += (view.targetX - view.x) * 0.2;
    view.y += (view.targetY - view.y) * 0.2;
    const { x, y, radius } = view;
    const shade = context.createRadialGradient(x, y, radius * 0.7, x, y, radius);
    shade.addColorStop(0, `rgba(${BACKDROP}, 0.96)`);
    shade.addColorStop(1, `rgba(${BACKDROP}, 0)`);
    context.fillStyle = shade;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    for (const dot of list) {
      const dx = dot.x - x;
      const dy = dot.y - y;
      const distance = Math.hypot(dx, dy) / radius;
      if (distance >= 1) continue;
      const bulge = 1 + 0.22 * (1 - distance) ** 2;
      const wave = Math.sin(time / 420 + dot.x * 0.06 + dot.y * 0.04) * 0.8;
      const size = DOT * (0.3 + 0.85 * dot.light);
      context.globalAlpha = clamp((1 - distance) * 3.5);
      context.fillStyle = dot.colour;
      context.beginPath();
      context.arc(x + dx * bulge, y + dy * bulge + wave, size / 2, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
    context.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(x, y, radius * 0.9, 0, Math.PI * 2);
    context.stroke();
  });

  const moveLens = (event: React.PointerEvent) => {
    if (!isReady || scanStart.current !== null) return;
    const box = boxRef.current!.getBoundingClientRect();
    const view = lens.current;
    view.targetX = event.clientX - box.left;
    view.targetY = event.clientY - box.top;
    if (!view.isOn && view.radius < 1) {
      view.x = view.targetX;
      view.y = view.targetY;
    }
    view.isOn = true;
  };
  const hideLens = () => {
    lens.current.isOn = false;
  };

  return (
    <div
      ref={boxRef}
      onPointerMove={moveLens}
      onPointerDown={moveLens}
      onPointerLeave={hideLens}
      onPointerCancel={hideLens}
      className="group relative aspect-[8/7] overflow-hidden rounded-3xl bg-[#B5CEDD] sm:aspect-[3/2] md:aspect-[4/5] lg:aspect-[5/6]"
    >
      <Image
        ref={photoRef}
        src={SRC}
        alt="Portrait of Obaidul Haque in glasses and a light blue shirt"
        fill
        priority
        sizes="(min-width: 768px) 480px, 100vw"
        className="object-cover"
        style={{ objectPosition: `${FOCUS.x * 100}% ${FOCUS.y * 100}%` }}
      />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      {isReady && (
        <button
          type="button"
          onClick={startScan}
          className="absolute right-3 top-3 inline-flex min-h-[2.5rem] items-center gap-2 rounded-full bg-white/90 px-4 text-sm font-semibold backdrop-blur-md transition-colors hover:bg-white"
        >
          <RotateCcw className="h-4 w-4 text-accent-primary" aria-hidden="true" /> Scan again
        </button>
      )}
      {children}
      <div role="status" className="pointer-events-none absolute inset-x-3 bottom-[4.75rem] flex justify-center sm:bottom-[5.5rem]">
        <AnimatePresence>
          {isRecognised && (
            <motion.div
              initial={{ opacity: 0, scale: 0.4, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 10 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className="pixel-box theme-light flex items-center gap-2 bg-white px-2.5 py-1 sm:gap-3 sm:px-4 sm:py-2"
            >
              {/* Small on phones, where the photo is low and the face must stay visible. */}
              <span className="shrink-0 sm:hidden">
                <PixelSprite action="wave" scale={1} />
              </span>
              <span className="hidden shrink-0 sm:block">
                <PixelSprite action="wave" scale={2} />
              </span>
              <span className="whitespace-nowrap font-pixel text-lg leading-tight sm:text-2xl">Oh, this is Obaidul!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
