import Link from 'next/link';
import DatePanel from '@/components/experience/DatePanel';
import LanguageTrace from '@/components/experience/LanguageTrace';
import ScanTrace from '@/components/experience/ScanTrace';
import SignalTrace from '@/components/experience/SignalTrace';
import { countPapersWith, researchCollaborations, type ResearchTopic, type TopicGroup } from '@/data/researchExperience';

const chip = 'inline-flex min-h-[2.75rem] items-center px-3 py-1 text-[0.9375rem] leading-snug md:min-h-[2.25rem]';

/** Outlined topics open their paper. Plain ones have no paper on the site yet. */
function Topics({ topics }: { topics: ResearchTopic[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {topics.map((topic) => (
        <li key={topic.label}>
          {topic.paperId ? (
            <Link href={`/research/?paper=${topic.paperId}`} prefetch={false} className={`${chip} cyber-chip-link`}>
              {topic.label}
            </Link>
          ) : (
            <span className={`${chip} cyber-chip`}>{topic.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

function Group({ group }: { group: TopicGroup }) {
  return (
    <div>
      <dt className="font-bold">{group.label}</dt>
      <dd className="mt-2">
        <Topics topics={group.topics} />
      </dd>
    </div>
  );
}

/** One group per row, with its drawing on the left and its topics on the right. */
function Rows({ groups }: { groups: TopicGroup[] }) {
  return (
    <dl className="mt-3 border-t border-surface-border">
      {groups.map((group) => (
        <div
          key={group.label}
          className="grid items-center gap-x-8 gap-y-3 border-b border-surface-border py-3 last:border-b-0 lg:grid-cols-[17rem_minmax(0,1fr)]"
        >
          <dt className="font-bold">
            {group.label}
            {group.drawing === 'scan' ? <ScanTrace /> : group.drawing && <SignalTrace kind={group.drawing} />}
          </dt>
          <dd>
            <Topics topics={group.topics} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Who I do research with, since when, the field, and what we have worked on. */
export default function ResearchExperience() {
  return (
    <div className="wrap pb-20 pt-8">
      <h2 className="title-lg">Research experience</h2>
      <p className="mt-2 max-w-[62ch] text-ink-muted">
        My research advisors and what we work on. The pink topics open their paper.
      </p>

      <ul className="mt-6 space-y-7">
        {researchCollaborations.map((person) => {
          const papers = person.author ? countPapersWith(person.author) : 0;
          return (
            <li key={person.id} className="cyber-glow">
              <div className="cyber-card grid md:grid-cols-[13rem_minmax(0,1fr)]">
                <DatePanel period={person.period} note={person.periodNote} />

                <div className="min-w-0 p-4 sm:p-6">
                  <div className="grid gap-x-10 gap-y-4 lg:grid-cols-2">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 pr-6">
                        <h3 className="text-[1.75rem] leading-[1.2]">{person.name}</h3>
                        <span className="cyber-role">[Advisor]</span>
                      </div>
                      {person.position && <p className="mt-1 text-ink-muted">{person.position}</p>}
                      <p className="mt-1 font-bold text-accent-primary">{person.field}</p>
                      {!person.mainFocus && <p className="mt-2 leading-snug text-ink-muted">{person.overview}</p>}
                    </div>
                    {person.mainFocus ? (
                      <div className="lg:pr-8">
                        {person.relation && <p className="font-bold">{person.relation}</p>}
                        <p className="mt-1 leading-snug text-ink-muted">{person.overview}</p>
                      </div>
                    ) : person.showsLanguage ? (
                      <LanguageTrace />
                    ) : (
                      person.topicGroups.length > 0 && (
                        <dl className="space-y-4 lg:pr-8">
                          {person.topicGroups.map((group) => (
                            <Group key={group.label} group={group} />
                          ))}
                        </dl>
                      )
                    )}
                  </div>

                  {person.mainFocus && (
                    <>
                      <section className="mt-6">
                        <h4 className="text-xl">
                          <span className="text-accent-primary">Main focus:</span> {person.mainFocus.label}
                        </h4>
                        <p className="mt-1 max-w-[75ch] leading-snug text-ink-muted">{person.mainFocus.text}</p>
                        <Rows groups={person.mainFocus.groups} />
                      </section>
                      <section className="mt-7">
                        <h4 className="text-xl">Also working on</h4>
                        <Rows groups={person.topicGroups} />
                      </section>
                    </>
                  )}

                  {person.author && papers > 1 && (
                    <Link
                      href={`/research/?author=${encodeURIComponent(person.author)}`}
                      prefetch={false}
                      className="mt-4 inline-flex min-h-[2.75rem] items-center font-bold text-accent-primary underline decoration-2 underline-offset-4 hover:text-ink-primary md:min-h-[2rem]"
                    >
                      See all {papers} papers together
                    </Link>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
