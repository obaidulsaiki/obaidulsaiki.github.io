interface PageHeaderProps {
  title: string;
  intro: string;
  /** Sections further down the page, as [label, element id]. */
  sections?: [label: string, id: string][];
  /** Extra buttons, shown before the section links. */
  children?: React.ReactNode;
}

/** The opening of every inner page: what it is, in one line, and quick jumps to its sections. */
export default function PageHeader({ title, intro, sections = [], children }: PageHeaderProps) {
  return (
    <header className="wrap pb-4 pt-10 sm:pb-6 sm:pt-16">
      <h1 className="title-xl">{title}</h1>
      <p className="mt-4 max-w-[58ch] text-lg text-ink-muted sm:text-xl">{intro}</p>
      {(children || sections.length > 0) && (
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {children}
          {sections.length > 0 && (
            <nav aria-label="On this page" className="contents">
              {sections.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="inline-flex min-h-[2.75rem] items-center rounded-full bg-surface px-4 text-[0.9375rem] font-semibold transition-colors hover:bg-ink-primary hover:text-white"
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
        </div>
      )}
    </header>
  );
}
