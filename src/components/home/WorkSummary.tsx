import Link from 'next/link';
import { experienceData } from '@/data/experience';

const summaries: Record<string, string> = {
  'full-stack-ai-developer-saask-task':
    'Built SaaS features and a real-time AI voice assistant, tuned language models for the product, and designed its APIs and live streaming.',
  'frontend-developer-intern-aks-global':
    'Built responsive, accessible React components and connected them to backend services.',
};

export default function WorkSummary() {
  return (
    <section className="panel bg-surface">
      <div className="mx-auto grid w-full max-w-[90rem] gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:px-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 className="title-lg max-w-[12ch]">Where I have worked</h2>
          <Link href="/experience/#roles" className="link mt-5 inline-block py-1">
            Full experience
          </Link>
        </div>
        <ul>
          {experienceData.map((job) => (
            <li key={job.id} className="mb-4 rounded-2xl bg-white p-6 shadow-card last:mb-0 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="title-md">{job.role}</h3>
                <p className="font-medium text-ink-muted">{job.period}</p>
              </div>
              <p className="font-semibold text-accent-primary">
                {job.organization}, {job.location}
              </p>
              <p className="mt-2 max-w-[62ch] text-ink-secondary">{summaries[job.id] ?? job.overview}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
