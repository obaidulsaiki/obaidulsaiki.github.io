'use client';

import { Moon, Sun } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/canvas';

const PAGE_COLOURS = { light: '#FFFBF4', dark: '#00141F' };

function applyTheme(isDark: boolean) {
  document.documentElement.classList.toggle('dark', isDark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PAGE_COLOURS[isDark ? 'dark' : 'light']);
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
}

/** Switches between light and dark. The new theme spreads out in a circle from the button. */
export default function ThemeToggle() {
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const isDark = !document.documentElement.classList.contains('dark');
    if (!document.startViewTransition || prefersReducedMotion()) {
      applyTheme(isDark);
      return;
    }
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document
      .startViewTransition(() => applyTheme(isDark))
      .ready.then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
        )
      )
      .catch(() => {}); // Interrupted by another click. The theme itself has already changed.
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark"
      title="Light or dark"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink-primary transition-colors hover:text-accent-primary max-[359px]:hidden"
    >
      <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
    </button>
  );
}
