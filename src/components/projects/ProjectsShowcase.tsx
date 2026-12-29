import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Bot, Check, Lock } from 'lucide-react';
import ScreenshotGallery from '@/components/ui/ScreenshotGallery';
import SystemMap from '@/components/ui/SystemMap';
import { featuredProjects, openSourceProjects } from '@/data/experience';

/** Every project: open source first, then the client systems. */
export default function ProjectsShowcase() {
  return (
    <section className="wrap pb-16 pt-10 sm:pb-20 sm:pt-14">
      <h2 id="open-source" className="title-lg">Open-source projects</h2>
      <div className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-2">
        {openSourceProjects.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className={`rise flex flex-col rounded-3xl p-6 sm:p-9 ${index % 2 === 0 ? 'bg-surface' : 'bg-accent-softLight'} ${
              project.screenshots ? 'gap-x-10 md:col-span-2 lg:grid lg:grid-cols-2' : ''
            }`}
          >
            <div>
              <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h3>
              <p className="mt-1 text-lg font-semibold">{project.subtitle}</p>
              <p className="mt-4 text-ink-secondary">{project.description}</p>
              <div className="mt-6">
                <SystemMap projectId={project.id} />
              </div>
            </div>
            <div className="flex grow flex-col">
              {project.screenshots && (
                <div className="mt-6 lg:mt-0">
                  <ScreenshotGallery title={project.title} screenshots={project.screenshots} />
                </div>
              )}
              <ul className="mt-5 space-y-2">
                {project.facts.map((fact) => (
                  <li key={fact} className="flex gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent-primary" strokeWidth={3} aria-hidden="true" />
                    {fact}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-ink-secondary">{project.tech.join(', ')}</p>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link !text-accent-primaryDark mt-auto inline-flex items-center gap-1 self-start pt-6"
              >
                View the code <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <h2 id="client-systems" className="title-lg mt-16">Client systems</h2>
      <div className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="card card-link rise flex flex-col p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-accent-primary">
                <Bot className="h-4 w-4" aria-hidden="true" /> {project.stats}
              </span>
              <span className="text-ink-muted">{project.period}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">{project.title}</h3>
            <p className="font-semibold">{project.subtitle}</p>
            <p className="mt-3 text-ink-secondary">{project.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="rounded-full bg-surface px-3 py-1 text-sm font-medium">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
              <span className="inline-flex items-center gap-1.5 text-ink-muted">
                <Lock className="h-4 w-4" aria-hidden="true" /> Private client code
              </span>
              <Link href="/experience/#client-projects" className="link inline-flex items-center gap-1.5 py-1">
                Full Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
