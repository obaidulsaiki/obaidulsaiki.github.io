'use client';

import { useEffect, useRef, useState } from 'react';

const tabs = [
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
] as const;

type TabId = (typeof tabs)[number]['id'];

/** Links such as /experience/#roles point at something inside a tab, so that tab has to open first. */
const tabOfHash: Record<string, TabId> = {
  '#research': 'research',
  '#projects': 'projects',
  '#roles': 'projects',
  '#client-projects': 'projects',
};

interface Props {
  research: React.ReactNode;
  projects: React.ReactNode;
}

/** Both tabs stay in the page, so search engines and links can reach everything. */
export default function ExperienceTabs({ research, projects }: Props) {
  const [active, setActive] = useState<TabId>('research');
  const [target, setTarget] = useState<{ hash: string } | null>(null);
  const buttons = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const followHash = () => {
      const { hash } = window.location;
      if (!tabOfHash[hash]) return;
      setActive(tabOfHash[hash]);
      setTarget({ hash });
    };
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  // The timeline measures itself on resize, and it has no size while its tab is closed.
  useEffect(() => {
    window.dispatchEvent(new Event('resize'));
  }, [active]);

  useEffect(() => {
    if (target) document.querySelector(target.hash)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [target]);

  const open = (id: TabId) => {
    setActive(id);
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = active === 'research' ? 'projects' : 'research';
    open(next);
    buttons.current[next]?.focus();
  };

  return (
    <>
      <div className="wrap pt-4">
        <div
          role="tablist"
          aria-label="Type of experience"
          onKeyDown={onKeyDown}
          className="inline-flex gap-1 rounded-full bg-surface p-1"
        >
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              ref={(element) => {
                buttons.current[id] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls={id}
              tabIndex={active === id ? 0 : -1}
              onClick={() => open(id)}
              className={`min-h-[2.75rem] rounded-full px-6 font-bold transition-colors ${
                active === id ? 'bg-accent-primary text-[#FFFFFF]' : 'text-ink-primary hover:bg-surface-hover'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div role="tabpanel" id="research" aria-labelledby="tab-research" className="!scroll-mt-40" hidden={active !== 'research'}>
        {research}
      </div>
      <div role="tabpanel" id="projects" aria-labelledby="tab-projects" className="!scroll-mt-40" hidden={active !== 'projects'}>
        {projects}
      </div>
    </>
  );
}
