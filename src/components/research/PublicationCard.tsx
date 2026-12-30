'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RankBadge from '@/components/research/RankBadge';
import { upcomingIndexes, type ResearchPublication } from '@/data/research';
import { apaCitation, bibtexCitation, citationText, ieeeCitation } from '@/lib/citations';

interface Props {
  paper: ResearchPublication;
  index: number;
  /** True when the visitor followed a link to this paper. */
  isLinked?: boolean;
  onAuthorClick?: (author: string) => void;
}

type CitationFormat = 'apa' | 'ieee' | 'bibtex';

const statusLabels: Record<ResearchPublication['status'], string> = {
  published: 'Published',
  presented: 'Presented',
  accepted: 'Accepted',
  'under review': 'Under review',
  submitted: 'Submitted',
  working: 'Working draft',
};

const action =
  'inline-flex min-h-[2.75rem] items-center font-bold text-accent-primary underline-offset-4 hover:underline md:min-h-[2rem]';

/** One labelled line in the facts under a paper. */
function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="sm:grid sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-4 lg:block xl:grid xl:grid-cols-[8.25rem_minmax(0,1fr)] xl:gap-3">
      <dt className="font-bold text-ink-primary">{label}</dt>
      <dd className="text-ink-muted">{children}</dd>
    </div>
  );
}

export default function PublicationCard({ paper, index, isLinked, onAuthorClick }: Props) {
  const [isCiteOpen, setIsCiteOpen] = useState(false);
  const [copiedFormat, setCopiedFormat] = useState<CitationFormat | null>(null);

  const isPublished = paper.status === 'published';
  const isIndexed = paper.indexedIn.length > 0;
  const indexes = isIndexed ? paper.indexedIn : upcomingIndexes[paper.publisher];

  const apa = apaCitation(paper);
  const ieee = ieeeCitation(paper);
  const bibtex = bibtexCitation(paper);
  const citations: { format: CitationFormat; label: string; text: string; shown: React.ReactNode }[] = [
    { format: 'apa', label: 'APA', text: citationText(apa), shown: apa },
    { format: 'ieee', label: 'IEEE', text: citationText(ieee), shown: ieee },
  ].map((item) => ({
    ...item,
    format: item.format as CitationFormat,
    shown: item.shown.map((part, i) => (part.italic ? <em key={i}>{part.text}</em> : part.text)),
  }));
  citations.push({
    format: 'bibtex',
    label: 'BibTeX',
    text: bibtex,
    shown: <span className="block overflow-x-auto whitespace-pre font-mono text-sm">{bibtex}</span>,
  });

  const copyCitation = (format: CitationFormat, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(null), 1800);
  };

  return (
    <motion.article
      id={paper.id}
      initial={{ y: 14 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
      className={`rounded-xl border border-surface-border bg-white p-4 transition-shadow duration-300 hover:shadow-card sm:p-6 ${
        isLinked ? 'outline outline-[3px] outline-accent-primary' : ''
      }`}
    >
      {/* Main contents on the left, facts on the right of a divider. Stacked on small screens. */}
      <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-4">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.9375rem] text-ink-muted">
              <span className="rounded-lg border border-surface-border px-2.5 py-1 text-sm font-bold">
                {paper.type} | {paper.year}
              </span>
              <span className="font-bold text-ink-primary">{statusLabels[paper.status]}</span>
            </p>
            <p className="pt-1 font-bold leading-normal text-accent-primary">{paper.year}</p>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-bold leading-[1.25] tracking-tight">{paper.title}</h3>

          <p className="mt-2 text-[0.9375rem] font-semibold leading-snug text-ink-muted">
            <span className="sr-only">Authors: </span>
            {paper.authorList.map((author, authorIndex) => {
              const isMe = author.toLowerCase().includes('obaidul');
              return (
                <React.Fragment key={authorIndex}>
                  <span className="inline-block">
                    <button
                      type="button"
                      onClick={() => onAuthorClick && onAuthorClick(author)}
                      title={isMe ? 'Author' : `Filter by ${author}`}
                      className={`text-left hover:underline ${
                        isMe
                          ? 'font-bold text-ink-primary underline decoration-surf decoration-[3px] underline-offset-4'
                          : 'hover:text-accent-primary'
                      }`}
                    >
                      {author}
                    </button>
                    {authorIndex < paper.authorList.length - 1 && ','}
                  </span>{' '}
                </React.Fragment>
              );
            })}
          </p>

          <p className="mt-2.5 leading-normal text-ink-muted">
            <RankBadge paper={paper} />{' '}
            {[paper.venue, !paper.venue.includes(paper.publisher) && paper.publisher, paper.location]
              .filter(Boolean)
              .join(', ')}
          </p>

          <p className="mt-2 leading-snug text-ink-muted">{paper.summary}</p>

          <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-3">
            {isPublished && paper.url && (
              <a href={paper.url} target="_blank" rel="noopener noreferrer" className={action}>
                View paper
              </a>
            )}
            <button
              type="button"
              onClick={() => setIsCiteOpen(!isCiteOpen)}
              aria-expanded={isCiteOpen}
              className={action}
            >
              Cite
            </button>
          </div>
        </div>

        <dl className="content-center space-y-2 border-t border-surface-border pt-4 text-[0.9375rem] leading-snug lg:w-[30%] lg:shrink-0 lg:self-stretch lg:border-l lg:border-t-0 lg:py-1 lg:pl-6">
          {indexes && (
            <Fact label={!isIndexed ? 'To be indexed in' : isPublished ? 'Indexed in' : 'Journal indexed in'}>
              {indexes.join(', ')}
            </Fact>
          )}
          {paper.metrics && (
            <Fact label="Journal metrics">
              {paper.metrics.map((metric) => (
                <span key={metric.label} className="mr-6 inline-block">
                  <span className="font-bold text-ink-primary">{metric.value}</span> {metric.label}
                </span>
              ))}
            </Fact>
          )}
          <Fact label="Keywords">{paper.keywords.join(', ')}</Fact>
          {paper.pid && <Fact label="Paper ID">{paper.pid}</Fact>}
        </dl>
      </div>

      {/* Citations, opened inside the card so nothing is cut off */}
      <AnimatePresence initial={false}>
        {isCiteOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-4">
              <h4 className="text-base font-bold">1-Click Citation Copy</h4>
              <ul className="mt-3 space-y-2">
                {citations.map(({ format, label, text, shown }) => (
                  <li
                    key={format}
                    className="grid gap-x-4 gap-y-2 rounded-xl bg-canvas p-4 sm:grid-cols-[4rem_minmax(0,1fr)_auto]"
                  >
                    <span className="font-bold text-accent-primary">{label}</span>
                    <span className="min-w-0 break-words text-[0.9375rem] leading-relaxed">{shown}</span>
                    <button
                      type="button"
                      onClick={() => copyCitation(format, text)}
                      aria-label={`Copy ${label} citation`}
                      className="inline-flex min-h-[2.5rem] items-center gap-1.5 self-start justify-self-start rounded-full bg-surface px-4 text-[0.9375rem] font-semibold hover:bg-surface-hover"
                    >
                      <span aria-live="polite">{copiedFormat === format ? 'Copied' : 'Copy'}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
