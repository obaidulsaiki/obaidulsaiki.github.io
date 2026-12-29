'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, LayoutGroup, MotionConfig } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import ThemeToggle from '@/components/layout/ThemeToggle';
import SiteSearch from '@/components/layout/SiteSearch';
import { MagneticPull } from '@/components/animations/MotionPrimitives';
import { openContactWithBunny, triggerBunnyHello } from '@/components/common/BunnyPageFlip';

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'Education', href: '/education/' },
  { name: 'Experience', href: '/experience/' },
  { name: 'Projects', href: '/projects/' },
  { name: 'Research', href: '/research/' },
  { name: 'Extracurricular', href: '/extracurricular/' },
  { name: 'Hobby', href: '/hobby/' },
  { name: 'Contact', href: '/contact/' },
];

/**
 * Organic liquid spring for fluid capsule sliding between tabs.
 */
const LIQUID_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 28,
  mass: 0.55,
};

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [optimisticHref, setOptimisticHref] = useState<string | null>(null);

  // Sync optimistic state when route transition completes
  useEffect(() => {
    setOptimisticHref(null);
  }, [pathname]);

  // Normalize pathname to handle trailing slash and immediate optimistic clicks
  const isActive = (href: string) => {
    const current = optimisticHref ?? pathname;
    if (href === '/') {
      return current === '/' || current === '';
    }
    const cleanHref = href.replace(/\/$/, '');
    const cleanCurrent = current.replace(/\/$/, '');
    return cleanCurrent === cleanHref;
  };

  return (
    <MotionConfig reducedMotion="user">
    <header className="pointer-events-none sticky top-0 z-50 w-full px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="pointer-events-auto mx-auto flex h-[4.25rem] max-w-[82.5rem] items-center justify-between gap-2 rounded-full sm:gap-3 bg-white/85 pl-3 pr-3 shadow-bar backdrop-blur-xl sm:pl-4">
        {/* Brand / Logo */}
        <MagneticPull strength={0.18}>
          <Link
            href="/"
            prefetch={true}
            className="group flex items-center gap-2.5 text-ink-primary transition-colors"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-deep text-white font-bold group-hover:bg-accent-primary transition-colors duration-200">
              OH
            </span>
            <div className="flex flex-col">
              <span className="font-display font-bold leading-tight tracking-tight text-ink-primary group-hover:text-accent-primary transition-colors text-xl whitespace-nowrap">
                Obaidul Haque
              </span>
              <span className="text-[13px] font-medium text-ink-muted hidden sm:inline-block min-[1100px]:hidden xl:inline-block whitespace-nowrap">
                AI Engineer and Researcher
              </span>
            </div>
          </Link>
        </MagneticPull>

        {/* Desktop Navigation */}
        <LayoutGroup id="desktop-navbar">
          <nav
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden min-[1100px]:flex items-center p-1 rounded-full"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              const hovered = !active && hoveredHref === item.href;
              return (
                <div key={item.href} className="relative">
                  <Link
                    href={item.href}
                    prefetch={true}
                    onClick={(e) => {
                      setOptimisticHref(item.href);
                      if (item.href === '/contact/') openContactWithBunny(e);
                    }}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    onBlur={() => setHoveredHref(null)}
                    className={`relative block whitespace-nowrap px-1.5 xl:px-3.5 py-2 text-[0.90625rem] xl:text-[0.9375rem] font-medium rounded-full transition-colors duration-150 select-none ${
                      active
                        ? 'text-ink-primary font-semibold'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    {/* Ghost Spotlight hover layer */}
                    <AnimatePresence>
                      {hovered && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.94 }}
                          transition={{ duration: 0.12 }}
                          className="absolute inset-0 z-0 rounded-full bg-surface"
                        />
                      )}
                    </AnimatePresence>

                    {/* Organic Liquid Sliding Capsule */}
                    {active && (
                      <motion.span
                        layoutId="activeLiquidCapsule"
                        transition={LIQUID_SPRING}
                        className="absolute inset-0 z-0 rounded-full bg-accent-soft/60"
                      />
                    )}

                    <span className="relative z-10">{item.name}</span>
                  </Link>
                </div>
              );
            })}
          </nav>
        </LayoutGroup>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-1 sm:gap-2">
          <SiteSearch />
          <ThemeToggle />
          <MagneticPull strength={0.24} className="hidden sm:inline-flex">
            <Link
              href="/contact/"
              prefetch={true}
              onClick={(e) => {
                e.preventDefault();
                triggerBunnyHello();
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap min-h-[2.75rem] px-4 text-[0.9375rem] font-semibold text-white bg-accent-primary hover:bg-accent-primaryDark rounded-full transition-colors duration-200 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Say Hello</span>
            </Link>
          </MagneticPull>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="min-[1100px]:hidden flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink-primary hover:text-accent-primary transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="pointer-events-auto mx-auto mt-2 max-w-[82.5rem] overflow-hidden rounded-2xl bg-white p-3 shadow-bar min-[1100px]:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    onClick={(e) => {
                      setOptimisticHref(item.href);
                      setMobileMenuOpen(false);
                      if (item.href === '/contact/') openContactWithBunny(e);
                    }}
                    className={`flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      active
                        ? 'bg-accent-soft/35 text-accent-primaryDark font-semibold border border-accent-soft/70'
                        : 'text-ink-muted hover:text-ink-primary hover:bg-white'
                    }`}
                  >
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className="pt-2 border-t border-surface-border/60">
                <Link
                  href="/contact/"
                  prefetch={true}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    triggerBunnyHello();
                  }}
                  className="flex w-full items-center justify-center gap-2 py-2.5 text-sm font-medium text-canvas bg-accent-primary rounded-xl cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Say Hello</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </MotionConfig>
  );
}
