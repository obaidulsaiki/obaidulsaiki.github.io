import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PaperCover from '@/components/research/PaperCover';
import { describeRank, publicationOverviewStats } from '@/data/research';
import { selectedPapers } from '@/data/researchAreas';

const sentenceCase = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export default function FeaturedResearch() {
  return (
    <section className="panel on-deep bg-deep py-16 text-deep-text sm:py-24">
      <div className="mx-auto w-full max-w-[62.5rem] px-4 sm:px-8">
        <h2 className="title-lg text-white">Selected papers</h2>

        <ol className="mt-10 space-y-3 sm:space-y-4">
          {selectedPapers.map(({ paper, summary }) => (
            <li
              key={paper.id}
              className="rise grid gap-5 rounded-3xl bg-deep-raised p-3 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-7 lg:grid-cols-[9rem_minmax(0,1fr)_13rem]"
            >
              <PaperCover
                paper={paper}
                className="h-28 items-center justify-between gap-4 p-5 md:h-full md:min-h-[11.875rem] md:flex-col md:items-start md:p-4 md:row-span-2 lg:row-span-1"
              />
              <div className="px-2 sm:px-4 md:px-0 md:pt-3">
                <h3 className="font-display text-[1.375rem] font-bold leading-[1.2] tracking-tight text-white sm:text-2xl">
                  {paper.status === 'published' && paper.url ? (
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-accent-soft/50 decoration-2 underline-offset-4 hover:decoration-accent-soft"
                    >
                      {paper.title}
                      <ArrowUpRight className="ml-1 inline h-6 w-6 text-accent-soft" aria-label="(opens the paper)" />
                    </a>
                  ) : (
                    paper.title
                  )}
                </h3>
                <p className="mt-3">{summary}</p>
              </div>
              <div className="px-2 pb-2 sm:px-4 md:px-0 lg:pr-3 lg:pt-3">
                <p className="font-display text-xl font-bold text-accent-soft">
                  {paper.authorPosition.replace('Author', 'author')}
                </p>
                <p className="mt-1 font-semibold text-white">
                  {sentenceCase(paper.status)}, {paper.year}
                </p>
                <p className="mt-1">
                  {describeRank(paper)}
                  {paper.metrics?.[0] && `, ${paper.metrics[0].label} ${paper.metrics[0].value}`}
                </p>
                <p className="mt-1">{paper.venue}</p>
              </div>
            </li>
          ))}
        </ol>

        <Link href="/research/" className="btn mt-8 bg-white text-ink-primary hover:bg-accent-soft">
          See all {publicationOverviewStats.totalPapers} papers <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
