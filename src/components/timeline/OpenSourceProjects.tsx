import { ArrowUpRight } from 'lucide-react';
import ScreenshotGallery from '@/components/ui/ScreenshotGallery';
import SystemMap from '@/components/ui/SystemMap';
import { openSourceProjects } from '@/data/experience';

export default function OpenSourceProjects() {
  return (
    <section id="open-source" className="panel on-deep mb-16 bg-deep text-deep-text">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <h2 className="title-lg text-white">Open-source projects</h2>
        <div className="mt-9 grid gap-12 lg:grid-cols-2">
          {openSourceProjects.map((project) => (
            <article
              key={project.id}
              className={project.screenshots ? 'grid gap-x-12 gap-y-6 lg:col-span-2 lg:grid-cols-2' : undefined}
            >
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-white">{project.title}</h3>
                <p className="mt-1 font-semibold text-accent-soft">{project.subtitle}</p>
                <p className="mt-3 max-w-[60ch]">{project.description}</p>
                <div className="mt-6">
                  <SystemMap projectId={project.id} />
                </div>
              </div>
              <div>
                {project.screenshots && <ScreenshotGallery title={project.title} screenshots={project.screenshots} />}
                <p className="mt-6">{project.tech.join(', ')}</p>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-deep mt-4 inline-flex items-center gap-1 py-1"
                >
                  View the code <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
