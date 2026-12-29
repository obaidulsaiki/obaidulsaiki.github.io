'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Link2,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react';
import PaperCover from '@/components/research/PaperCover';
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

const statusStyles: Record<ResearchPublication['status'], { label: string; classes: string }> = {
  published: { label: 'Published', classes: 'bg-deep text-white' },
  presented: { label: 'Presented', classes: 'bg-accent-soft text-ink-primary' },
  accepted: { label: 'Accepted', classes: 'bg-accent-soft text-ink-primary' },
  'under review': { label: 'Under Review', classes: 'bg-surface text-ink-primary' },
  submitted: { label: 'Submitted / Running', classes: 'bg-surface text-ink-primary' },
  working: { label: 'Working Draft', classes: 'bg-surface-muted text-ink-primary' },
};

const action =
  'inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full bg-surface px-3 text-[0.9375rem] font-semibold text-ink-primary transition-colors hover:bg-surface-hover sm:px-4 md:min-h-[2.25rem]';

/** Where the paper, or its journal, can be found, plus the journal's own figures. */
function IndexedBox({ paper }: { paper: ResearchPublication }) {
  const isPublished = paper.status === 'published';
  return (
    <aside className="flex flex-col gap-2.5 rounded-2xl bg-canvas p-3.5 text-sm lg:w-[13.5rem] lg:shrink-0">
      <div>
        <h4 className="flex items-center gap-2 text-[0.9375rem] font-bold">
          <Database className="h-4 w-4 text-accent-primary" aria-hidden="true" />
          {!isPublished && paper.indexedIn.length > 0 ? 'Journal indexed in' : 'Indexed in'}
        </h4>
        {paper.indexedIn.length > 0 ? (
          <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 lg:block lg:space-y-0.5">
            {paper.indexedIn.map((service) => (
              <li key={service} className="flex items-start gap-1.5 leading-snug">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-primary" strokeWidth={3} aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 leading-snug text-ink-muted">Not yet. Listed once the proceedings are published.</p>
        )}
      </div>
      {paper.pid && <p className="mt-auto text-ink-subtle">PID: {paper.pid}</p>}
      {paper.metrics && (
        <dl className="flex flex-wrap gap-x-6 gap-y-1.5 border-t border-surface-border pt-2.5 lg:block lg:space-y-1">
          {paper.metrics.map((metric) => (
            <div key={metric.label} className="flex items-baseline gap-2 leading-snug">
              <dd className="font-display text-lg font-bold leading-none">{metric.value}</dd>
              <dt className="order-last text-ink-muted">{metric.label}</dt>
            </div>
          ))}
        </dl>
      )}
    </aside>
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

  const status = statusStyles[paper.status];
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
      className={`group rounded-3xl bg-white p-2.5 shadow-card transition-shadow duration-300 hover:shadow-card-hover ${
        isLinked ? 'outline outline-[3px] outline-accent-primary' : ''
      }`}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:gap-5">
        <div className="flex min-w-0 flex-1 flex-col gap-4 md:flex-row md:gap-5">
          <PaperCover
            paper={paper}
            className="h-20 shrink-0 items-center justify-between gap-4 px-5 py-3 md:h-auto md:w-[7.25rem] md:flex-col md:items-start md:px-3.5 md:py-3.5 md:[&>p]:text-[0.9375rem]"
          />

          <div className="flex min-w-0 flex-1 flex-col px-2 pb-1 md:px-0 md:py-1.5">
            <div className="flex items-start justify-between gap-2">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.9375rem] font-semibold">
              <span className={`rounded-full px-3 py-0.5 ${status.classes}`}>{status.label}</span>
              {describeRank(paper)}
              <span className="font-normal text-ink-muted">
                {paper.authorPosition.replace('Author', 'author')}
                {paper.contributionShare === '60%+' && ', 60%+ core contribution'}
              </span>
            </p>
            <button
              type="button"
              onClick={copyLink}
              aria-label="Copy a link to this paper"
              title={copiedLink ? 'Link copied' : 'Copy a link to this paper'}
              className="-my-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-surface hover:text-ink-primary"
            >
              {copiedLink ? (
                <Check className="h-[18px] w-[18px] text-accent-primary" strokeWidth={3} aria-hidden="true" />
              ) : (
                <Link2 className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
              <span className="sr-only" aria-live="polite">{copiedLink && 'Link copied'}</span>
            </button>
            </div>

            <h3 className="mt-2 font-display text-xl font-bold leading-[1.2] tracking-tight">{paper.title}</h3>

            <p className="mt-1.5 text-[0.9375rem] leading-snug text-ink-muted">
              <span className="sr-only">Authors:</span>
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

            <p className="mt-1.5 text-[0.9375rem] leading-snug">
              <BookOpen className="mr-1.5 inline h-4 w-4 align-[-2px] text-accent-primary" aria-hidden="true" />
              <span className="font-semibold">{paper.venue}</span>
              {paper.location && (
                <span className="whitespace-nowrap text-ink-muted">
                  {' '}
                  <MapPin className="ml-1.5 mr-1 inline h-4 w-4 align-[-2px] text-accent-primary" aria-hidden="true" />
                  {paper.location}
                </span>
              )}
            </p>

            <ul className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-ink-muted">
              {paper.keywords.map((keyword) => (
                <li key={keyword}>#{keyword}</li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-2 pt-2.5">
              {paper.url && (
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isPublished
                      ? 'inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full bg-accent-primary px-3 text-[0.9375rem] sm:px-4 font-semibold text-white transition-colors hover:bg-accent-primaryDark md:min-h-[2.25rem]'
                      : action
                  }
                >
                  {isPublished ? 'Read paper' : 'Submission link'}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {paper.codeUrl && (
                <a href={paper.codeUrl} target="_blank" rel="noopener noreferrer" className={action}>
                  <Code2 className="h-4 w-4" aria-hidden="true" /> Code
                </a>
              )}
              {paper.datasetUrl && (
                <a href={paper.datasetUrl} target="_blank" rel="noopener noreferrer" className={action}>
                  <Database className="h-4 w-4" aria-hidden="true" /> Dataset
                </a>
              )}
              <button type="button" onClick={() => toggle('cite')} aria-expanded={openPanel === 'cite'} className={action}>
                <Quote className="h-4 w-4" aria-hidden="true" /> Cite
              </button>
              <button
                type="button"
                onClick={() => toggle('abstract')}
                aria-expanded={openPanel === 'abstract'}
                className={action}
              >
                {openPanel === 'abstract' ? 'Hide' : 'Abstract'}
                {openPanel === 'abstract' ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        <IndexedBox paper={paper} />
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
              <div className="px-2 pb-2 pt-5 sm:px-3">
                <h4 className="text-base font-bold">1-Click Citation Copy</h4>
                <ul className="mt-3 space-y-2">
                  {citations.map(({ format, label, text, shown }) => (
                    <li
                      key={format}
                      className="grid gap-x-4 gap-y-2 rounded-2xl bg-canvas p-4 sm:grid-cols-[4rem_minmax(0,1fr)_auto]"
                    >
                      <span className="font-bold text-accent-primary">{label}</span>
                      <span className="min-w-0 break-words text-[0.9375rem] leading-relaxed">{shown}</span>
                      <button
                        type="button"
                        onClick={() => copyCitation(format, text)}
                        aria-label={`Copy ${label} citation`}
                        className="inline-flex min-h-[2.5rem] items-center gap-1.5 self-start justify-self-start rounded-full bg-surface px-4 text-[0.9375rem] font-semibold hover:bg-surface-hover"
                      >
                        {copiedFormat === format ? (
                          <Check className="h-4 w-4 text-accent-primary" strokeWidth={3} aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span aria-live="polite">{copiedFormat === format ? 'Copied' : 'Copy'}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="space-y-5 px-3 pb-3 pt-5 sm:px-4">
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
              <div className="p-5 rounded-2xl bg-canvas space-y-2">
                <span className="text-base font-bold text-ink-primary flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-accent-primary" />
                  <span>Key Architecture &amp; Empirical Findings</span>
                </span>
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
                  <pre className="mt-2 overflow-x-auto rounded-2xl bg-canvas p-4 text-sm leading-relaxed text-ink-muted">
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
