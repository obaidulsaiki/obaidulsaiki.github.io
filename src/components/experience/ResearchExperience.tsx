import Link from 'next/link';
import { countPapersWith, researchCollaborations, type TopicGroup } from '@/data/researchExperience';

const chip = 'inline-flex min-h-[2.75rem] items-center rounded-lg px-3 py-1 text-[0.9375rem] leading-snug md:min-h-[2.25rem]';

/** Outlined topics open their paper. Plain ones have no paper on the site yet. */
function Topics({ group }: { group: TopicGroup }) {
  return (
    <div>
      <dt className="text-[0.9375rem] font-bold">{group.label}</dt>
      <dd>
        <ul className="mt-2 flex flex-wrap gap-2">
          {group.topics.map((topic) => (
            <li key={topic.label}>
              {topic.paperId ? (
                <Link
                  href={`/research/?paper=${topic.paperId}`}
                  prefetch={false}
                  className={`${chip} border border-accent-primary/50 font-semibold text-accent-primary transition-colors hover:border-accent-primary hover:underline`}
                >
                  {topic.label}
                </Link>
              ) : (
                <span className={`${chip} border border-surface-border text-ink-muted`}>{topic.label}</span>
              )}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

/** Who I do research with, since when, the field, and what we have worked on. */
export default function ResearchExperience() {
  return (
    <div className="wrap pb-20 pt-8">
      <h2 className="title-lg">Research experience</h2>
      <p className="mt-2 max-w-[62ch] text-ink-muted">
        The teachers I do research with and what we work on. The coloured topics open their paper.
      </p>

      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {researchCollaborations.map((person) => {
          const papers = person.author ? countPapersWith(person.author) : 0;
          return (
            <li
              key={person.id}
              className={`flex flex-col rounded-xl border border-surface-border bg-white p-4 transition-shadow duration-300 hover:shadow-card sm:p-6 ${
                person.mainFocus ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <h3 className="font-display text-xl font-bold leading-[1.25] tracking-tight">{person.name}</h3>
                <span
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-sm font-bold ${
                    person.isCurrent ? 'bg-[#15803D] text-[#FFFFFF]' : 'border border-surface-border text-ink-muted'
                  }`}
                >
                  {person.period}
                </span>
              </div>
              {person.position && <p className="mt-1 font-semibold text-ink-muted">{person.position}</p>}
              {person.relation && <p className="mt-1 font-semibold">{person.relation}</p>}
              <p className="mt-1 font-bold text-accent-primary">{person.field}</p>
              <p className="mt-2 max-w-[75ch] leading-snug text-ink-muted">{person.overview}</p>

              {person.mainFocus && (
                <section className="mt-4 border-t border-surface-border pt-4">
                  <p className="text-sm font-bold text-accent-primary">Main focus</p>
                  <h4 className="font-display text-lg font-bold leading-[1.25] tracking-tight">{person.mainFocus.label}</h4>
                  <p className="mt-1 max-w-[75ch] leading-snug text-ink-muted">{person.mainFocus.text}</p>
                  <dl className="mt-4 grid gap-x-8 gap-y-4 lg:grid-cols-2">
                    {person.mainFocus.groups.map((group) => (
                      <Topics key={group.label} group={group} />
                    ))}
                  </dl>
                </section>
              )}

              {person.topicGroups.length > 0 && (
                <dl
                  className={`mt-4 grid gap-x-8 gap-y-4 border-t border-surface-border pt-4 ${
                    person.topicGroups.length > 1 ? 'lg:grid-cols-2' : ''
                  }`}
                >
                  {person.topicGroups.map((group) => (
                    <Topics key={group.label} group={group} />
                  ))}
                </dl>
              )}

              {person.author && papers > 1 && (
                <Link
                  href={`/research/?author=${encodeURIComponent(person.author)}`}
                  prefetch={false}
                  className="mt-3 inline-flex min-h-[2.75rem] items-center self-start font-bold text-accent-primary underline-offset-4 hover:underline md:min-h-[2rem]"
                >
                  See all {papers} papers together
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
