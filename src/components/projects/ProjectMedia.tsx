'use client';

import { useState } from 'react';
import ScreenshotGallery from '@/components/ui/ScreenshotGallery';
import SystemMap from '@/components/ui/SystemMap';
import type { OpenSourceProject } from '@/data/experience';

const views = ['Pictures', 'How it works'] as const;

/** What a project looks like and how it works. Without pictures, only the diagram is shown. */
export default function ProjectMedia({ project }: { project: Pick<OpenSourceProject, 'id' | 'title' | 'screenshots'> }) {
  const [view, setView] = useState<(typeof views)[number]>('Pictures');
  const diagram = (
    <div className="mx-auto w-full max-w-[36rem]">
      <SystemMap projectId={project.id} />
    </div>
  );
  if (!project.screenshots) return diagram;

  // On wide screens both views keep their place, so the card does not change height.
  const show = (name: string) => `col-start-1 row-start-1 min-w-0 ${view === name ? '' : 'hidden lg:invisible lg:block'}`;

  return (
    <div>
      <div className="mb-4 inline-flex rounded-full bg-surface p-1" role="group" aria-label={`What to see of ${project.title}`}>
        {views.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={view === name}
            onClick={() => setView(name)}
            className={`min-h-[2.25rem] rounded-full px-4 text-sm font-semibold transition-colors ${
              view === name ? 'bg-ink-primary text-white' : 'hover:text-accent-primary'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid">
        <div className={show('Pictures')}>
          <ScreenshotGallery title={project.title} screenshots={project.screenshots} />
        </div>
        <div className={show('How it works')}>{diagram}</div>
      </div>
    </div>
  );
}
