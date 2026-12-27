'use client';

import React, { useEffect, useRef } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { usePathname } from 'next/navigation';

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Featherweight route crossfade without vertical jumping or subpixel text blurring.
 * The first page is shown at once, so it never depends on the animation to appear.
 */
export default function PageTransition({ children, className = '' }: PageTransitionProps) {
  const pathname = usePathname();
  const routeKey = pathname.replace(/\/$/, '') || '/';
  const hasMounted = useRef(false);

  useEffect(() => {
    hasMounted.current = true;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        key={routeKey}
        initial={hasMounted.current ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
        className={`w-full min-h-[calc(100vh-140px)] ${className}`}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
