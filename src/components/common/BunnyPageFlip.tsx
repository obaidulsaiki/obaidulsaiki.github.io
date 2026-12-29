'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from 'next/navigation';
import PixelSprite from '@/components/common/PixelBunny';

export const TRIGGER_BUNNY_EVENT = 'trigger-bunny-hello';

export function triggerBunnyHello() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(TRIGGER_BUNNY_EVENT));
  }
}

/**
 * Click handler for Contact links: the bunny brings the page in.
 * Ctrl, Shift or Cmd clicks still open the link in a new tab or window.
 */
export function openContactWithBunny(e: React.MouseEvent) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  triggerBunnyHello();
}

export default function BunnyPageFlip() {
  const router = useRouter();
  const pathname = usePathname();

  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'peek' | 'flip' | 'reveal' | 'retreat'>('idle');
  const [isAlreadyOnContact, setIsAlreadyOnContact] = useState(false);

  // Eagerly prefetch /contact/ on mount so route swapping takes 0ms latency
  useEffect(() => {
    router.prefetch('/contact/');
  }, [router]);

  const startAnimation = useCallback(() => {
    if (isActive) return;

    const onContact = pathname === '/contact/' || pathname === '/contact';
    setIsAlreadyOnContact(onContact);
    setIsActive(true);
    setPhase('peek');

    if (onContact) {
      // Just peek, wave, show "You're already here!", then retreat smoothly to the right
      setTimeout(() => {
        setPhase('retreat');
      }, 2500);

      setTimeout(() => {
        setIsActive(false);
        setPhase('idle');
      }, 3000);
      return;
    }

    // 1. Peek in from the right, wave, and show the speech bubble
    // 2. Pull the page sheet across until it covers the screen
    // 3. Change the route while it is fully covered
    // 4. Let the sheet slide off to the left, revealing the Contact Hub
    const WAVE_MS = 1500;

    setTimeout(() => {
      setPhase('flip');
    }, WAVE_MS);

    setTimeout(() => {
      router.push('/contact/');
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }, WAVE_MS + 550);

    setTimeout(() => {
      setPhase('reveal');
    }, WAVE_MS + 900);

    setTimeout(() => {
      setIsActive(false);
      setPhase('idle');
    }, WAVE_MS + 1500);
  }, [isActive, pathname, router]);

  useEffect(() => {
    const handleTrigger = () => {
      startAnimation();
    };

    window.addEventListener(TRIGGER_BUNNY_EVENT, handleTrigger);
    return () => {
      window.removeEventListener(TRIGGER_BUNNY_EVENT, handleTrigger);
    };
  }, [startAnimation]);

  const isPulling = phase === 'flip' || phase === 'reveal';

  return (
    <div className="theme-light fixed inset-0 pointer-events-none z-[99999] overflow-hidden select-none">
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div
            key="bunny-page-carrier"
            initial={{ x: 'calc(100% + 220px)' }}
            animate={{
              x:
                phase === 'peek'
                  ? '100%'
                  : phase === 'flip'
                  ? '0%'
                  : phase === 'reveal'
                  ? '-100%'
                  : 'calc(100% + 220px)',
            }}
            // Instant silent unmount with zero backwards motion
            exit={{ opacity: 0, transition: { duration: 0 } }}
            transition={
              phase === 'peek'
                ? { type: 'spring', stiffness: 360, damping: 26 }
                : phase === 'flip'
                ? { duration: 0.52, ease: [0.32, 0.72, 0, 1] }
                : phase === 'reveal'
                ? { duration: 0.55, ease: [0.32, 0.72, 0, 1] }
                : { duration: 0.45, ease: 'easeInOut' }
            }
            className="absolute inset-y-0 right-0 w-full flex items-center justify-start overflow-visible"
          >
            {/* 1. Pixel bunny, holding on to the leading left edge of the page */}
            <div className="absolute left-0 top-[70%] z-30 origin-right -translate-x-[calc(100%-16px)] -translate-y-1/2 max-sm:scale-75">
              <AnimatePresence>
                {phase === 'peek' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.35, x: 15 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.3, x: 10 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25, delay: 0.12 }}
                    className="absolute right-full top-12 z-40 mr-5 origin-right"
                  >
                    <div className="pixel-box flex w-max max-w-[14.375rem] items-center gap-3 bg-white px-4 py-2.5 sm:max-w-none">
                      <span className="font-pixel text-xl leading-tight text-ink-primary">
                        {isAlreadyOnContact ? "You're already here! Hop around!" : 'Saying hello? Hop in!'}
                      </span>
                      <PixelSprite action="carrot" scale={4} className="shrink-0" />
                    </div>
                    {/* Stepped tail pointing at the bunny */}
                    <svg
                      viewBox="0 0 4 5"
                      shapeRendering="crispEdges"
                      className="absolute left-full top-1/2 -ml-1 h-5 w-4 -translate-y-1/2"
                      aria-hidden="true"
                    >
                      <path d="M0 0h2v1h1v1h1v1h-1v1h-1v1h-2z" fill="#003049" />
                      <path d="M0 1h2v1h1v1h-1v1h-2z" fill="#FFFFFF" />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>

              <PixelSprite action={isPulling ? 'pull' : 'wave'} frameMs={isPulling ? 110 : 140} />
            </div>

            {/* 2. The page sheet: covers the screen, then slides away to show the Contact Hub */}
            <div className="relative flex h-full w-full items-center justify-center bg-deep shadow-[-25px_0_45px_rgba(0,48,73,0.35)]">
              {/* Blocky edges, like a torn strip of pixels */}
              <div className="absolute inset-y-0 -left-4 w-4 bg-[repeating-linear-gradient(to_bottom,#003049_0_16px,transparent_16px_32px)]" />
              <div className="absolute inset-y-0 left-0 w-2 bg-surf" />
              <div className="absolute inset-y-0 -right-4 w-4 bg-[repeating-linear-gradient(to_bottom,transparent_0_16px,#003049_16px_32px)]" />
              <div className="absolute inset-y-0 right-0 w-2 bg-surf" />

              <div className="flex flex-col items-center px-4 text-center">
                <PixelSprite action="hop" frameMs={110} className="-translate-x-5" />
                {/* Pixel grass for it to hop on */}
                <div className="h-2 w-56 bg-[repeating-linear-gradient(to_right,#C1121F_0_8px,#B5CEDD_8px_16px)]" />
                <div className="mt-7 flex items-center gap-3">
                  <PixelSprite action="carrot" />
                  <span className="font-pixel text-2xl text-white sm:text-3xl">Hopping to Contact Hub...</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
