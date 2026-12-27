import { getAuthorRelationship } from '@/components/research/AuthorLeaderboard';
import type { FilterState } from '@/components/research/ResearchFilterToolbar';
import { researchPublications, type ResearchPublication } from '@/data/research';
import { researchAreas } from '@/data/researchAreas';

export const defaultFilters: FilterState = {
  searchQuery: '',
  status: 'all',
  type: 'all',
  domain: 'all',
  publisher: 'all',
  level: 'all',
  author: null,
  firstAuthorOnly: false,
  collaboratorRole: 'all',
};

export const sortOptions = [
  { id: 'default', label: 'Default order' },
  { id: 'newest', label: 'Newest first' },
  { id: 'published', label: 'Published first' },
  { id: 'lead', label: 'First-author papers first' },
] as const;

export type SortId = (typeof sortOptions)[number]['id'];

const statusOrder: ResearchPublication['status'][] = ['published', 'accepted', 'presented', 'under review', 'submitted', 'working'];
const positionOrder: ResearchPublication['authorPosition'][] = ['1st Author', '2nd Author', '3rd Author', 'Co-Author'];

const compare: Record<SortId, (a: ResearchPublication, b: ResearchPublication) => number> = {
  default: () => 0,
  newest: (a, b) => b.year - a.year,
  published: (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status),
  lead: (a, b) => positionOrder.indexOf(a.authorPosition) - positionOrder.indexOf(b.authorPosition),
};

export const sortPapers = (papers: ResearchPublication[], sort: SortId) => [...papers].sort(compare[sort]);

/** Reads a link such as /research/?area=signals&status=published. Unknown values are ignored. */
export function readFilters(params: URLSearchParams): { filters: FilterState; sort: SortId } {
  const pick = (name: string, known: string[]) => known.find((value) => value === params.get(name)) ?? 'all';
  const authors = researchPublications.flatMap((paper) => paper.authorList);
  return {
    filters: {
      searchQuery: params.get('q') ?? '',
      status: pick('status', statusOrder),
      type: pick('type', ['Journal', 'Conference']),
      domain: researchAreas.find((area) => area.id === params.get('area'))?.category ?? 'all',
      publisher: pick('publisher', researchPublications.map((paper) => paper.publisher)),
      level: pick('level', researchPublications.map((paper) => paper.level)),
      author: authors.find((name) => name === params.get('author')) ?? null,
      firstAuthorOnly: params.get('first') === '1',
      collaboratorRole: pick('role', authors.map(getAuthorRelationship)),
    },
    sort: sortOptions.find((option) => option.id === params.get('sort'))?.id ?? 'default',
  };
}

/** The reverse of readFilters. Only filters that are in use appear in the link. */
export function writeFilters(filters: FilterState, sort: SortId): URLSearchParams {
  const values: Record<string, string | null | undefined> = {
    q: filters.searchQuery.trim(),
    status: filters.status,
    type: filters.type,
    area: researchAreas.find((area) => area.category === filters.domain)?.id,
    publisher: filters.publisher,
    level: filters.level,
    author: filters.author,
    first: filters.firstAuthorOnly ? '1' : null,
    role: filters.collaboratorRole,
    sort: sort === 'default' ? null : sort,
  };
  const params = new URLSearchParams();
  Object.entries(values).forEach(([name, value]) => {
    if (value && value !== 'all') params.set(name, value);
  });
  return params;
}
