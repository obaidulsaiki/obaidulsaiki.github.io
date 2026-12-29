'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { Screenshot } from '@/data/experience';

const roundButton =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface transition-colors hover:text-accent-primary';

/** Pictures of a project. The buttons change the picture, and a click on it opens it large. */
export default function ScreenshotGallery({ title, screenshots }: { title: string; screenshots: Screenshot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const shot = screenshots[index];
  const isWide = shot.width > shot.height;

  const move = (step: number) => setIndex((index + step + screenshots.length) % screenshots.length);
  const close = () => dialogRef.current?.close();

  return (
    <div className="rounded-2xl bg-white p-3 text-ink-primary sm:p-5">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Choose a picture of ${title}`}>
        {screenshots.map(({ label }, position) => (
          <button
            key={label}
            type="button"
            aria-pressed={position === index}
            onClick={() => setIndex(position)}
            className={`min-h-[2.5rem] rounded-full px-3.5 text-sm font-semibold transition-colors ${
              position === index ? 'bg-ink-primary text-white' : 'bg-surface hover:bg-surface-hover'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Open larger: ${shot.alt}`}
        className="group relative mt-4 block aspect-[32/19] w-full overflow-hidden rounded-xl border border-surface-border bg-surface"
      >
        <img
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
        <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-ink-primary text-white transition-colors group-hover:bg-accent-primary">
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>
      <p className="mt-3 min-h-[2.75rem] text-[0.9375rem] leading-snug" aria-live="polite">
        {shot.caption}
      </p>

      <dialog
        ref={dialogRef}
        aria-label={`Pictures of ${title}`}
        onClick={(event) => event.target === event.currentTarget && close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
        className="m-auto w-[min(1200px,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-2xl bg-white p-0 text-ink-primary shadow-card-hover backdrop:bg-deep/70"
      >
        <div className="flex items-center gap-2 px-3 py-2.5 sm:px-5">
          <p className="mr-auto font-semibold">
            {title}: {shot.label}
          </p>
          <button type="button" onClick={() => move(-1)} aria-label="Previous picture" className={roundButton}>
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next picture" className={roundButton}>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={close} aria-label="Close" className={roundButton}>
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {/* On a phone a wide picture keeps a readable size and scrolls sideways. */}
        <div className="overflow-auto bg-surface">
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
            className={`mx-auto h-auto object-contain sm:max-h-[74vh] ${
              isWide ? 'w-full min-w-[760px] max-w-none sm:min-w-0' : 'max-h-[74vh] w-auto max-w-full'
            }`}
          />
        </div>
        <p className="px-3 py-3 text-[0.9375rem] leading-snug sm:px-5">{shot.caption}</p>
      </dialog>
    </div>
  );
}
