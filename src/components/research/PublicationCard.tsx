'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { describeRank, type ResearchPublication } from '@/data/research';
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
  submitted: 'Submitted / Running',
  working: 'Working draft',
};

const action =
  'inline-flex min-h-[2.75rem] items-center font-bold text-accent-primary underline-offset-4 hover:underline md:min-h-[2rem]';

const scholarSearch = (title: string) => `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${title}"`)}`;

/** One labelled line in the facts under a paper. */
function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="sm:grid sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-4">
      <dt className="font-bold text-ink-primary">{label}</dt>
      <dd className="text-ink-muted">{children}</dd>
    </div>
  );
}

export default function PublicationCard({ paper, index, isLinked, onAuthorClick }: Props) {
  const [openPanel, setOpenPanel] = useState<'cite' | 'abstract' | null>(null);
  const [copiedFormat, setCopiedFormat] = useState<CitationFormat | null>(null);

  const [copiedLink, setCopiedLink] = useState(false);
  const copyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/research/?paper=${paper.id}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const isPublished = paper.status === 'published';
  const toggle = (panel: 'cite' | 'abstract') => setOpenPanel(openPanel === panel ? null : panel);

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
      <div className="flex items-start justify-between gap-4">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.9375rem] text-ink-muted">
          <span className="rounded-lg border border-surface-border px-2.5 py-1 text-sm font-bold">
            {paper.type} | {paper.year}
          </span>
          <span>
            <span className="font-bold text-ink-primary">{statusLabels[paper.status]}</span>, {describeRank(paper)}
          </span>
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

      <p className="mt-2.5 leading-snug text-ink-muted">
        {[paper.venue, !paper.venue.includes(paper.publisher) && paper.publisher, paper.location]
          .filter(Boolean)
          .join(', ')}
      </p>

      <p className="mt-2 leading-snug text-ink-muted">{paper.summary}</p>

      <dl className="mt-3.5 grid gap-x-10 gap-y-1.5 border-t border-surface-border pt-3.5 text-[0.9375rem] leading-snug lg:grid-cols-2">
        <Fact label={!isPublished && paper.indexedIn.length > 0 ? 'Journal indexed in' : 'Indexed in'}>
          {paper.indexedIn.length > 0
            ? paper.indexedIn.join(', ')
            : 'Not yet. Listed once the proceedings are published.'}
        </Fact>
        {paper.metrics && (
          <Fact label="Journal metrics">
            {paper.metrics.map((metric) => (
              <span key={metric.label} className="mr-6 inline-block">
                <span className="font-bold text-ink-primary">{metric.value}</span> {metric.label}
              </span>
            ))}
          </Fact>
        )}
        <Fact label="My role">
          {paper.authorPosition.replace('Author', 'author')}
          {paper.contributionShare === '60%+' && ', 60%+ core contribution'}
        </Fact>
        <Fact label="Keywords">{paper.keywords.join(', ')}</Fact>
        {paper.pid && <Fact label="Paper ID">{paper.pid}</Fact>}
      </dl>

      <div className="mt-3 flex flex-wrap items-center gap-x-6">
        {paper.url && (
          <a href={paper.url} target="_blank" rel="noopener noreferrer" className={action}>
            {isPublished ? 'View paper' : 'Submission link'}
          </a>
        )}
        {isPublished && (
          <a href={scholarSearch(paper.title)} target="_blank" rel="noopener noreferrer" className={action}>
            Google Scholar
          </a>
        )}
        {paper.codeUrl && (
          <a href={paper.codeUrl} target="_blank" rel="noopener noreferrer" className={action}>
            Code
          </a>
        )}
        {paper.datasetUrl && (
          <a href={paper.datasetUrl} target="_blank" rel="noopener noreferrer" className={action}>
            Dataset
          </a>
        )}
        <button type="button" onClick={() => toggle('cite')} aria-expanded={openPanel === 'cite'} className={action}>
          Cite
        </button>
        <button
          type="button"
          onClick={() => toggle('abstract')}
          aria-expanded={openPanel === 'abstract'}
          className={action}
        >
          {openPanel === 'abstract' ? 'Hide abstract' : 'Abstract'}
        </button>
        <button type="button" onClick={copyLink} className={action}>
          <span aria-live="polite">{copiedLink ? 'Link copied' : 'Copy link'}</span>
        </button>
      </div>

      {/* Citations or abstract, opened inside the card so nothing is cut off */}
      <AnimatePresence initial={false} mode="wait">
        {openPanel && (
          <motion.div
            key={openPanel}
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {openPanel === 'cite' ? (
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
            ) : (
              <div className="space-y-5 pt-4">
            {/* Abstract Text */}
            <div className="space-y-1">
              <span className="text-base font-bold text-accent-primary">
                Abstract Summary
              </span>
              <p className="text-base text-ink-secondary leading-relaxed">
                {paper.abstract}
              </p>
            </div>

            {/* Core Technical Contributions */}
            {paper.contributions && paper.contributions.length > 0 && (
              <div className="p-5 rounded-xl bg-canvas space-y-2">
                <span className="text-base font-bold text-ink-primary">Key Architecture &amp; Empirical Findings</span>
                <ul className="space-y-1">
                  {paper.contributions.map((c, cIdx) => (
                    <li
                      key={cIdx}
                      className="text-base text-ink-secondary leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-accent-primary font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

                <div>
                  <h4 className="text-base font-bold text-ink-subtle">BibTeX Entry</h4>
                  <pre className="mt-2 overflow-x-auto rounded-xl bg-canvas p-4 text-sm leading-relaxed text-ink-muted">
                    <code>{bibtex}</code>
                  </pre>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
