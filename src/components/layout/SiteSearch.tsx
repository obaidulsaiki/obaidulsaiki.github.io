'use client';

import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import type { SearchItem } from '@/lib/searchIndex';

type SearchFn = (query: string) => SearchItem[];

const optionId = (index: number) => `site-search-${index}`;

/** Search button and dialog. Opens with a click, Ctrl+K, Cmd+K or "/". */
export default function SiteSearch() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState<{ run: SearchFn } | null>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const open = () => {
    if (dialogRef.current?.open) return;
    setQuery('');
    setActive(0);
    dialogRef.current?.showModal();
    // The index holds every paper, so it is only downloaded when someone searches.
    import('@/lib/searchIndex').then(({ searchSite }) => setSearch({ run: searchSite }));
  };
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = (event.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]');
      const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      if (!isShortcut && (event.key !== '/' || typing)) return;
      event.preventDefault();
      open();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const results = search?.run(query) ?? [];

  const onInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      document.getElementById(optionId(active))?.click();
      return;
    }
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!step || results.length === 0) return;
    event.preventDefault();
    const next = (active + step + results.length) % results.length;
    setActive(next);
    document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search the site"
        title="Search (Ctrl+K)"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink-primary transition-colors hover:text-accent-primary"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search the site"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="mx-auto mt-[10vh] w-[min(640px,calc(100vw-1.5rem))] overflow-hidden rounded-2xl bg-white p-0 text-ink-primary shadow-card-hover backdrop:bg-deep/50"
      >
        <div className="flex items-center gap-3 border-b border-surface-border px-5">
          <Search className="h-5 w-5 shrink-0 text-accent-primary" aria-hidden="true" />
          <input
            type="text"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="site-search-results"
            aria-activedescendant={results.length > 0 ? optionId(active) : undefined}
            aria-label="Search pages, papers, projects, skills and courses"
            placeholder="Search papers, projects, skills…"
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            className="h-16 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-subtle"
          />
          <button
            type="button"
            onClick={close}
            className="min-h-[2.25rem] shrink-0 rounded-full bg-surface px-3.5 text-sm font-semibold transition-colors hover:bg-surface-hover"
          >
            Close
          </button>
        </div>

        <ul id="site-search-results" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto overscroll-contain p-2">
          {results.map((item, index) => (
            <li key={`${item.href}-${item.title}`} role="presentation">
              <a
                id={optionId(index)}
                role="option"
                aria-selected={index === active}
                tabIndex={-1}
                href={item.href}
                onClick={close}
                onMouseMove={() => setActive(index)}
                className={`flex items-center justify-between gap-4 rounded-xl px-4 py-2.5 ${index === active ? 'bg-surface' : ''}`}
              >
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug">{item.title}</span>
                  <span className="block truncate text-sm text-ink-muted">{item.detail}</span>
                </span>
                <span className="shrink-0 text-sm text-ink-subtle">{item.group}</span>
              </a>
            </li>
          ))}
        </ul>
        {search && results.length === 0 && (
          <p role="status" className="px-6 pb-7 pt-3 text-ink-muted">
            Nothing found for “{query}”. Try a paper topic, a co-author or a tool.
          </p>
        )}
      </dialog>
    </>
  );
}
