'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Award,
  Sparkles,
  Layers,
  ArrowRight,
  ArrowUpRight,
  FileQuestion,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { describeRank, researchPublications, publicationOverviewStats } from '@/data/research';
import PublicationCard from '@/components/research/PublicationCard';
import AuthorLeaderboard, { getAuthorRelationship } from '@/components/research/AuthorLeaderboard';
import PageHeader from '@/components/ui/PageHeader';
import { bibtexCitation } from '@/lib/citations';
import { defaultFilters, readFilters, sortOptions, sortPapers, writeFilters, type SortId } from '@/lib/researchFilters';
import ResearchFilterToolbar, { FilterState } from '@/components/research/ResearchFilterToolbar';

export default function ResearchPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sort, setSort] = useState<SortId>('default');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [linkedPaper, setLinkedPaper] = useState<string | null>(null);
  const [hasReadLink, setHasReadLink] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const PAGE_SIZE = 10;

  // Links such as /research/?area=signals open a filtered list, and /research/?paper=... opens one paper.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paperIndex = researchPublications.findIndex((paper) => paper.id === params.get('paper'));
    if (paperIndex >= 0) {
      setLinkedPaper(researchPublications[paperIndex].id);
      setCurrentPage(Math.floor(paperIndex / PAGE_SIZE) + 1);
    } else {
      const link = readFilters(params);
      setFilters(link.filters);
      setSort(link.sort);
    }
    setHasReadLink(true);
  }, []);

  // Keep the address in step with the list, so it can be copied and shared.
  useEffect(() => {
    if (!hasReadLink) return;
    const params = writeFilters(filters, sort);
    if (linkedPaper) params.set('paper', linkedPaper);
    const query = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
  }, [filters, sort, linkedPaper, hasReadLink]);

  useEffect(() => {
    if (linkedPaper) document.getElementById(linkedPaper)?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [linkedPaper]);

  const availableDomains = useMemo(() => {
    const set = new Set<string>();
    researchPublications.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, []);

  // Smart multi-field filter
  const filteredPapers = useMemo(() => {
    const matches = researchPublications.filter((paper) => {
      // 1. Multi-term Smart Search Query filter (matches title, authors, authorList, abstract, keywords, tags, venue, publisher, category, level, year, PID)
      if (filters.searchQuery.trim() !== '') {
        const query = filters.searchQuery.toLowerCase().trim();
        const terms = query.split(/\s+/).filter(Boolean);

        const searchableText = [
          paper.title,
          paper.authors,
          paper.authorList.join(' '),
          paper.abstract,
          paper.keywords.join(' '),
          paper.tags.join(' '),
          paper.venue,
          paper.publisher,
          paper.category,
          paper.level,
          describeRank(paper),
          ...(paper.metrics ?? []).map((metric) => `${metric.label} ${metric.value}`),
          paper.status,
          paper.year.toString(),
          paper.pid || '',
          paper.contributionShare === '60%+' ? '60%+ core lead primary contributor' : '',
        ]
          .join(' ')
          .toLowerCase();

        const matchesAllTerms = terms.every((term) => searchableText.includes(term));
        if (!matchesAllTerms) {
          return false;
        }
      }

      // 2. Status Lifecycle filter
      if (filters.status !== 'all') {
        if (paper.status.toLowerCase() !== filters.status.toLowerCase()) {
          return false;
        }
      }

      // 3. Venue Type filter (Journal vs Conference)
      if (filters.type !== 'all') {
        if (paper.type.toLowerCase() !== filters.type.toLowerCase()) {
          return false;
        }
      }

      // 4. Research Domain filter
      if (filters.domain !== 'all') {
        if (paper.category !== filters.domain) {
          return false;
        }
      }

      // 5. Publisher filter
      if (filters.publisher !== 'all') {
        if (paper.publisher.toLowerCase() !== filters.publisher.toLowerCase()) {
          return false;
        }
      }

      // 6. Level / Ranking filter
      if (filters.level !== 'all') {
        if (paper.level.toLowerCase() !== filters.level.toLowerCase()) {
          return false;
        }
      }

      // 7. Author filter
      if (filters.author !== null) {
        const authorMatch = paper.authorList.some((a) =>
          a.toLowerCase().includes(filters.author!.toLowerCase())
        );
        if (!authorMatch) return false;
      }

      if (filters.firstAuthorOnly && paper.authorPosition !== '1st Author') {
        return false;
      }

      // 8. Collaborator Relationship Role filter
      if (filters.collaboratorRole !== 'all') {
        const matchesRole = paper.authorList.some((author) => {
          if (author.toLowerCase().includes('obaidul')) return false;
          return getAuthorRelationship(author) === filters.collaboratorRole;
        });
        if (!matchesRole) return false;
      }

      return true;
    });
    return sortPapers(matches, sort);
  }, [filters, sort]);

  const handleFilterChange = (updater: (prev: FilterState) => FilterState) => {
    setFilters(updater);
    setCurrentPage(1);
    setLinkedPaper(null);
  };

  const handleResetFilters = () => handleFilterChange(() => defaultFilters);

  const handleAuthorClick = (authorName: string) => {
    handleFilterChange((prev) => ({
      ...prev,
      author: prev.author === authorName ? null : authorName,
    }));
    toolbarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Strictly 10 papers per pagination page
  const totalPages = Math.max(1, Math.ceil(filteredPapers.length / PAGE_SIZE));
  const paginatedPapers = filteredPapers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const downloadBibtex = () => {
    const file = new Blob([`${filteredPapers.map(bibtexCitation).join('\n\n')}\n`], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'obaidul-haque-papers.bib';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
    const ledgerEl = document.getElementById('papers-ledger');
    if (ledgerEl) {
      ledgerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 480, behavior: 'smooth' });
    }
  };

  return (
    <>
      <PageHeader
        title="Research Publications"
        intro={`${publicationOverviewStats.totalPapers} papers on medical imaging, biomedical signals and Bangla language, with ACM, IEEE and Springer Nature.`}
        sections={[
          ['Papers', 'papers-ledger'],
          ['Co-authors', 'co-authors'],
        ]}
      >
        {[
          { label: 'Google Scholar', href: profileData.socials.scholar },
          { label: 'ORCID', href: profileData.socials.orcid },
        ].map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary !min-h-[2.75rem]">
            {label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        ))}
      </PageHeader>
      <div className="wrap space-y-10 pb-20 pt-4 sm:space-y-12">
      {/* 1. Publication Metrics Overview Banner */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white shadow-card grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-accent-primary">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-bold">Total Papers</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-ink-primary">
            {publicationOverviewStats.totalPapers}
          </p>
          <p className="text-sm text-ink-muted">ACM · IEEE · Springer Nature</p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-accent-primary">
            <Award className="w-4 h-4" />
            <span className="text-sm font-bold">Lead &amp; Core Authorship</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-ink-primary">
            {publicationOverviewStats.primaryContributorCount}/{publicationOverviewStats.totalPapers}
          </p>
          <p className="text-sm text-ink-muted">
            {publicationOverviewStats.firstAuthorCount} 1st Author · {publicationOverviewStats.primaryContributorCount} Core Lead (60%+)
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-accent-primary">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-bold">Published &amp; Presented</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-ink-primary">
            {parseInt(publicationOverviewStats.publishedCount) +
              parseInt(publicationOverviewStats.presentedCount)}
          </p>
          <p className="text-sm text-ink-muted">
            {publicationOverviewStats.publishedCount} Published · {publicationOverviewStats.presentedCount} Presented
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2 text-accent-primary">
            <Layers className="w-4 h-4" />
            <span className="text-sm font-bold">Under Review</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-ink-primary">
            {publicationOverviewStats.underReviewCount}
          </p>
          <p className="text-sm text-ink-muted">Discover Neuroscience (Q2 journal)</p>
        </div>
      </div>

      {/* 2. Command Filter Toolbar */}
      <div ref={toolbarRef}>
      <ResearchFilterToolbar
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
        totalCount={researchPublications.length}
        filteredCount={filteredPapers.length}
        availableDomains={availableDomains}
      />
      </div>

      {/* 3. Flattened & Compacted Publication Cards List with Strict 10-per-Page Pagination */}
      <section id="papers-ledger" className="mx-auto max-w-[58.75rem] space-y-4 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-border/60 pb-3">
          <div className="flex items-center gap-2">
            <h2 className="title-lg">
              Research Publication Ledger
            </h2>
            <span className="text-sm font-normal text-ink-subtle">
              ({filteredPapers.length} results)
            </span>
          </div>

          <div className="text-sm text-ink-muted">
            Showing{' '}
            <span className="text-accent-primary font-bold">
              {filteredPapers.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}
            </span>
            –
            <span className="text-accent-primary font-bold">
              {Math.min(currentPage * PAGE_SIZE, filteredPapers.length)}
            </span>{' '}
            of {filteredPapers.length} papers · Page {currentPage} of {totalPages}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-[0.9375rem] font-semibold">
            Sort by
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortId);
                setCurrentPage(1);
                setLinkedPaper(null);
              }}
              className="min-h-[2.75rem] cursor-pointer rounded-full border border-surface-border bg-white px-4 font-medium outline-none focus:border-accent-primary"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          {filteredPapers.length > 0 && (
            <button
              type="button"
              onClick={downloadBibtex}
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full bg-surface px-4 text-[0.9375rem] font-semibold transition-colors hover:bg-surface-hover"
            >
              <Download className="h-4 w-4 text-accent-primary" aria-hidden="true" />
              Download BibTeX ({filteredPapers.length})
            </button>
          )}
        </div>

        {filteredPapers.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white shadow-card text-center space-y-3">
            <FileQuestion className="w-8 h-8 text-accent-primary mx-auto" />
            <h3 className="text-base font-bold text-ink-primary">No matching publications found</h3>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              No papers matched your current filter criteria. Try clearing some filters or searching for broader terms.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-full bg-accent-primary hover:bg-accent-primaryDark text-white text-sm font-semibold transition-all cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {paginatedPapers.map((paper, index) => (
              <PublicationCard
                key={paper.id}
                paper={paper}
                index={index}
                isLinked={paper.id === linkedPaper}
                onAuthorClick={handleAuthorClick}
              />
            ))}
          </div>
        )}

        {/* Strict 10-per-Page Numbered Pagination Navigation */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-surface-border/60">
            <span className="text-sm text-ink-muted text-center sm:text-left">
              Page <span className="font-bold text-ink-primary">{currentPage}</span> of{' '}
              <span className="font-bold text-ink-primary">{totalPages}</span> (10 papers / page)
            </span>

            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              {/* Previous Button */}
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-surface-border bg-canvas text-sm font-semibold text-ink-primary hover:border-accent-primary hover:text-accent-primary disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>

              {/* Numbered Page Buttons */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isActive = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    className={`w-8 h-8 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-accent-primary text-white border border-accent-primary scale-105'
                        : 'bg-canvas border border-surface-border text-ink-muted hover:border-accent-primary hover:text-ink-primary'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {/* Next Button */}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-surface-border bg-canvas text-sm font-semibold text-ink-primary hover:border-accent-primary hover:text-accent-primary disabled:opacity-35 disabled:pointer-events-none transition-all cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 4. Co-Author Leaderboard & Contribution Network with Relationship Boxes */}
      <AuthorLeaderboard
        papers={researchPublications}
        selectedAuthor={filters.author}
        searchQuery={filters.searchQuery}
        onSelectAuthor={(author) => {
          handleFilterChange((prev) => ({ ...prev, author }));
          toolbarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      {/* 5. Navigation Footer Card */}
      <div className="pt-8 border-t border-surface-border/80 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-white shadow-card">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-sm font-semibold text-accent-primary">
            Next Section
          </span>
          <h4 className="text-base font-bold text-ink-primary">
            Explore Extracurricular &amp; Leadership
          </h4>
          <p className="text-sm text-ink-muted sm:text-left">
            Discover competitive programming contest records, student leadership, and community organizing initiatives.
          </p>
        </div>
        <Link
          href="/extracurricular/"
          prefetch={true}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-primary hover:bg-accent-primaryDark text-white font-medium text-sm transition-all duration-200 active:scale-95 shrink-0"
        >
          <span>View Extracurricular</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      </div>
    </>
  );
}
