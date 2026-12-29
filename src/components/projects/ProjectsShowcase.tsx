import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Bot, Check, Lock } from 'lucide-react';
import ProjectMedia from '@/components/projects/ProjectMedia';
import TechList from '@/components/ui/TechList';
import { featuredProjects, openSourceProjects } from '@/data/experience';

/** Every project: open source first, then the client systems. */
export default function ProjectsShowcase() {
  return (
    <section className="wrap pb-16 pt-10 sm:pb-20 sm:pt-14">
      <h2 id="open-source" className="title-lg">Open-source projects</h2>
      <div className="mt-8 space-y-4 sm:space-y-6">
        {openSourceProjects.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="card grid items-center gap-x-12 gap-y-8 p-5 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
          >
            <div>
              <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h3>
              <p className="mt-1 text-lg font-semibold text-accent-primary">{project.subtitle}</p>
              <p className="mt-4 text-ink-secondary">{project.description}</p>
              <ul className="mt-5 space-y-2">
                {project.facts.map((fact) => (
                  <li key={fact} className="flex gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent-primary" strokeWidth={3} aria-hidden="true" />
                    {fact}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <TechList tech={project.tech} />
              </div>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">
                View the code <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <ProjectMedia project={project} />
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
            <div className="mt-4">
              <TechList tech={project.tech} />
            </div>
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
