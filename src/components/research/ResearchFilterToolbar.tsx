'use client';

import React, { useState } from 'react';
import { Search, X, RotateCcw, ArrowRight, ChevronDown, Layers, SlidersHorizontal } from 'lucide-react';
import { ResearchPublication } from '@/data/research';

export interface FilterState {
  searchQuery: string;
  status: string; // 'all' | 'working' | 'submitted' | 'under review' | 'accepted' | 'presented' | 'published'
  type: string; // 'all' | 'Journal' | 'Conference'
  domain: string; // 'all' | specific category
  publisher: string; // 'all' | 'IEEE' | 'ACM' | 'Springer Nature' | 'Elsevier'
  level: string; // 'all' | 'Q1' | 'Q2' | 'A' | 'B' | 'C'
  author: string | null;
  firstAuthorOnly: boolean;
  collaboratorRole: string; // 'all' | 'Sir' | "Ma'am" | 'Research Partner' | 'Senior Brother' | 'Small Brother' | 'Friends'
}

interface Props {
  filters: FilterState;
  onChange: (updater: (prev: FilterState) => FilterState) => void;
  onReset: () => void;
  totalCount: number;
  filteredCount: number;
  availableDomains: string[];
}

export default function ResearchFilterToolbar({
  filters,
  onChange,
  onReset,
  totalCount,
  filteredCount,
  availableDomains,
}: Props) {
  const statusPipeline = [
    { id: 'all', label: 'All Statuses' },
    { id: 'under review', label: 'Under Review' },
    { id: 'presented', label: 'Presented' },
    { id: 'published', label: 'Published' },
  ];

  const publishers = ['all', 'IEEE', 'ACM', 'Springer Nature', 'Elsevier', 'MDPI'];
  const levels = ['all', 'Q1', 'Q2', 'International'];

  // On phones the detailed filters stay folded, so the papers are close to the top.
  const [showFilters, setShowFilters] = useState(false);
  const activeCount = [filters.status, filters.type, filters.domain, filters.publisher, filters.level, filters.collaboratorRole].filter(
    (value) => value !== 'all'
  ).length;

  const isFiltered =
    filters.searchQuery.trim() !== '' ||
    filters.status !== 'all' ||
    filters.type !== 'all' ||
    filters.domain !== 'all' ||
    filters.publisher !== 'all' ||
    filters.level !== 'all' ||
    filters.collaboratorRole !== 'all' ||
    filters.firstAuthorOnly ||
    filters.author !== null;

  return (
    <div className="space-y-6 w-full">
      {/* 2. Interactive Filter Command Center */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white shadow-card space-y-4">
        {/* Row A: Smart Search Bar */}
        <div className="space-y-2">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-accent-primary" />
            <input
              type="text"
              aria-label="Search papers"
              value={filters.searchQuery}
              onChange={(e) => {
                const query = e.target.value;
                onChange((prev) => ({ ...prev, searchQuery: query }));
              }}
              placeholder="Search by title, author (e.g. Jibon, Rakib), keyword, venue, publisher, or year..."
              className="w-full pl-10 pr-24 py-2.5 rounded-2xl bg-canvas border border-surface-border focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 text-base text-ink-primary placeholder:text-ink-subtle outline-none transition-all"
            />
            {filters.searchQuery && (
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                <span className="text-sm px-2 py-0.5 rounded-full bg-accent-soft/40 text-ink-primary font-bold hidden sm:inline">
                  {filteredCount} {filteredCount === 1 ? 'match' : 'matches'}
                </span>
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, searchQuery: '' }))}
                  className="p-1 rounded-full hover:bg-surface text-ink-muted hover:text-ink-primary cursor-pointer transition-colors"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-sm text-ink-subtle scrollbar-none">
            <span className="shrink-0 font-bold text-ink-muted">Quick filters:</span>
            {['Mamba', 'ECG', 'Stroke', 'Ferdaus Jibon', 'Rakib', 'Q1', 'ICCIT', 'Bangla'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => onChange((prev) => ({ ...prev, searchQuery: quick }))}
                className={`px-2 py-0.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                  filters.searchQuery.toLowerCase() === quick.toLowerCase()
                    ? 'bg-accent-primary text-white border-accent-primary font-bold'
                    : 'bg-canvas hover:bg-surface text-ink-muted hover:text-ink-primary border-surface-border/80'
                }`}
              >
                {quick}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
          aria-controls="paper-filters"
          className="flex min-h-[2.75rem] w-full items-center gap-2 rounded-xl bg-surface px-4 text-[0.9375rem] font-semibold sm:hidden"
        >
          <SlidersHorizontal className="h-4 w-4 text-accent-primary" aria-hidden="true" />
          {showFilters ? 'Hide filters' : 'More filters'}
          {activeCount > 0 && ` (${activeCount} on)`}
          <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        <div id="paper-filters" className={`space-y-4 sm:block ${showFilters ? '' : 'hidden'}`}>
        {/* Row B: Paper Status Lifecycle Pipeline */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-sm font-bold text-ink-primary">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-accent-primary" />
              <span>Status Lifecycle Pipeline</span>
            </span>
            <span className="text-ink-subtle text-sm hidden sm:inline">
              Under Review → Presented → Published
            </span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
            {statusPipeline.map((st, idx) => {
              const isActive = filters.status === st.id;
              return (
                <React.Fragment key={st.id}>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        status: prev.status === st.id ? 'all' : st.id,
                      }))
                    }
                    className={`px-3 py-1.5 rounded-xl text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-accent-primary text-white border border-accent-primary scale-105'
                        : 'bg-canvas border border-surface-border text-ink-muted hover:border-accent-primary/50 hover:text-ink-primary'
                    }`}
                  >
                    {st.label}
                  </button>
                  {idx > 0 && idx < statusPipeline.length - 1 && (
                    <ArrowRight className="w-2.5 h-2.5 text-ink-subtle shrink-0 hidden md:block" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Row C: Multi-Dimensional Filter Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2 border-t border-surface-border/50 text-sm">
          {/* Venue Type Filter */}
          <div className="space-y-1">
            <label htmlFor="paper-filter-1" className="text-sm font-bold text-ink-subtle">
              Type
            </label>
            <select
              id="paper-filter-1"
              value={filters.type}
              onChange={(e) => onChange((prev) => ({ ...prev, type: e.target.value }))}
              className="w-full px-2.5 py-2.5 rounded-lg bg-canvas border border-surface-border text-ink-primary font-medium focus:border-accent-primary outline-none cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="Journal">Journals</option>
              <option value="Conference">Conferences</option>
            </select>
          </div>

          {/* Research Domain Filter */}
          <div className="space-y-1">
            <label htmlFor="paper-filter-2" className="text-sm font-bold text-ink-subtle">
              Domain
            </label>
            <select
              id="paper-filter-2"
              value={filters.domain}
              onChange={(e) => onChange((prev) => ({ ...prev, domain: e.target.value }))}
              className="w-full px-2.5 py-2.5 rounded-lg bg-canvas border border-surface-border text-ink-primary font-medium focus:border-accent-primary outline-none cursor-pointer truncate"
            >
              <option value="all">All Domains</option>
              {availableDomains.map((dom) => (
                <option key={dom} value={dom}>
                  {dom}
                </option>
              ))}
            </select>
          </div>

          {/* Publisher Filter */}
          <div className="space-y-1">
            <label htmlFor="paper-filter-3" className="text-sm font-bold text-ink-subtle">
              Publisher
            </label>
            <select
              id="paper-filter-3"
              value={filters.publisher}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, publisher: e.target.value }))
              }
              className="w-full px-2.5 py-2.5 rounded-lg bg-canvas border border-surface-border text-ink-primary font-medium focus:border-accent-primary outline-none cursor-pointer"
            >
              <option value="all">All Publishers</option>
              {publishers.slice(1).map((pub) => (
                <option key={pub} value={pub}>
                  {pub}
                </option>
              ))}
            </select>
          </div>

          {/* Ranking / Level Filter */}
          <div className="space-y-1">
            <label htmlFor="paper-filter-4" className="text-sm font-bold text-ink-subtle">
              Level / Rank
            </label>
            <select
              id="paper-filter-4"
              value={filters.level}
              onChange={(e) => onChange((prev) => ({ ...prev, level: e.target.value }))}
              className="w-full px-2.5 py-2.5 rounded-lg bg-canvas border border-surface-border text-ink-primary font-medium focus:border-accent-primary outline-none cursor-pointer"
            >
              <option value="all">All Ranks</option>
              {levels.slice(1).map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl.startsWith('Q') ? `${lvl} journal` : `${lvl} conference`}
                </option>
              ))}
            </select>
          </div>

          {/* Collaborator Role Filter */}
          <div className="space-y-1 col-span-2 sm:col-span-1">
            <label htmlFor="paper-filter-5" className="text-sm font-bold text-ink-subtle">
              Collaborator Role
            </label>
            <select
              id="paper-filter-5"
              value={filters.collaboratorRole}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, collaboratorRole: e.target.value }))
              }
              className="w-full px-2.5 py-2.5 rounded-lg bg-canvas border border-surface-border text-ink-primary font-medium focus:border-accent-primary outline-none cursor-pointer truncate"
            >
              <option value="all">All Roles</option>
              <option value="Sir">Sir (Faculty)</option>
              <option value="Ma'am">Ma&apos;am (Faculty)</option>
              <option value="Research Partner">Research Partner (Mariha Tabassum)</option>
              <option value="Senior Brother">Senior Brother</option>
              <option value="Small Brother">Small Brother</option>
              <option value="Friends">Friends</option>
            </select>
          </div>
        </div>

        </div>

        {/* Row D: Filter Status & Active Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-surface-border/50 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink-primary">
              Showing <span className="text-accent-primary font-bold">{filteredCount}</span> of{' '}
              {totalCount} publications
            </span>

            <label className="flex min-h-[2.75rem] cursor-pointer items-center gap-2 font-semibold">
              <input
                type="checkbox"
                checked={filters.firstAuthorOnly}
                onChange={(e) => onChange((prev) => ({ ...prev, firstAuthorOnly: e.target.checked }))}
                className="h-5 w-5 accent-accent-primary"
              />
              First author only
            </label>

            {/* Active Author Filter Tag */}
            {filters.author && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-soft/40 border border-accent-soft text-sm font-semibold text-ink-primary">
                <span>Co-Author: {filters.author}</span>
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, author: null }))}
                  className="hover:text-ink-primary"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {/* Active Role Filter Tag */}
            {filters.collaboratorRole !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-softLight border border-accent-soft text-sm font-semibold text-ink-primary">
                <span>Role: {filters.collaboratorRole}</span>
                <button
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, collaboratorRole: 'all' }))}
                  className="hover:text-ink-primary"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          {/* Reset Filters Action */}
          {isFiltered && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary hover:text-accent-primaryDark transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
