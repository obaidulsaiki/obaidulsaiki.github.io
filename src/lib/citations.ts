import type { ResearchPublication } from '@/data/research';

/** A citation as styled pieces, so titles can be shown in italics and still copied as plain text. */
export type CitationPart = { text: string; italic?: boolean };

const plain = (text: string): CitationPart => ({ text });
const italic = (text: string): CitationPart => ({ text, italic: true });

/** "Haque, Obaidul" becomes ["Haque", "O."] */
function splitName(author: string): [family: string, initials: string] {
  const [family, given = ''] = author.split(', ');
  const initials = given
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((name) => `${name[0].toUpperCase()}.`)
    .join(' ');
  return [family, initials];
}

function apaAuthors(authors: string[]) {
  const names = authors.map(splitName).map(([family, initials]) => `${family}, ${initials}`);
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')}, & ${names[names.length - 1]}`;
}

/** IEEE style lists up to six authors, then the first author and "et al." */
function ieeeAuthors(authors: string[]) {
  const names = authors.map(splitName).map(([family, initials]) => `${initials} ${family}`);
  if (names.length > 6) return `${names[0]} et al.`;
  if (names.length < 3) return names.join(' and ');
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

const endSentence = (text: string) => (/[?!.]$/.test(text) ? text : `${text}.`);
const endQuote = (text: string) => (/[?!]$/.test(text) ? text : `${text},`);

const manuscriptNote = (paper: ResearchPublication) =>
  paper.status === 'working' ? 'Manuscript in preparation' : 'Manuscript submitted for publication';

export function apaCitation(paper: ResearchPublication): CitationPart[] {
  const { authors, title, source, pages, place } = paper.cite;
  const start = `${apaAuthors(authors)} (${paper.year}). `;
  const link = paper.doi ? ` https://doi.org/${paper.doi}` : '';

  if (paper.status !== 'published') {
    return paper.type === 'Journal'
      ? [plain(start), italic(title), plain(` [${manuscriptNote(paper)}].`)]
      : [plain(start), italic(title), plain(` [Paper presentation]. ${source}${place ? `, ${place}` : ''}.`)];
  }
  if (paper.type === 'Journal') {
    return [plain(`${start}${endSentence(title)} `), italic(source), plain(`.${link}`)];
  }
  return [
    plain(`${start}${endSentence(title)} In `),
    italic(source),
    plain(`${pages ? ` (pp. ${pages.replace('-', '–')})` : ''}. ${paper.publisher}.${link}`),
  ];
}

export function ieeeCitation(paper: ResearchPublication): CitationPart[] {
  const { authors, title, source, pages, place } = paper.cite;
  const start = `${ieeeAuthors(authors)}, “`;
  const doi = paper.doi ? `, doi: ${paper.doi}` : '';

  if (paper.status !== 'published') {
    return [
      plain(
        paper.type === 'Journal'
          ? `${start}${endQuote(title)}” ${paper.status === 'working' ? 'manuscript in preparation' : 'submitted for publication'}.`
          : `${start}${endQuote(title)}” presented at the ${source}${place ? `, ${place}` : ''}, ${paper.year}.`
      ),
    ];
  }
  if (paper.type === 'Journal') {
    return [plain(`${start}${endQuote(title)}” `), italic(source), plain(`, ${paper.year}${doi}.`)];
  }
  return [
    plain(`${start}${endQuote(title)}” in `),
    italic(source),
    plain(`${place ? `, ${place}` : ''}, ${paper.year}${pages ? `, pp. ${pages.replace('-', '–')}` : ''}${doi}.`),
  ];
}

export function bibtexCitation(paper: ResearchPublication): string {
  const { authors, source, pages, place } = paper.cite;
  const escape = (text: string) => text.replace(/&/g, '\\&');
  // Two title words keep the keys different, even for the same author and year.
  const words = paper.title.split(/[\s:]+/).filter((word) => !/^(a|an|the|how|from|of|for)$/i.test(word));
  const key = `${splitName(authors[0])[0]}${paper.year}${words.slice(0, 2).join('')}`.toLowerCase().replace(/[^a-z0-9]/g, '');

  const published = paper.status === 'published';
  const journal = paper.type === 'Journal';
  const entry = published ? (journal ? 'article' : 'inproceedings') : journal ? 'unpublished' : 'misc';
  const fields: [name: string, value: string | null | undefined][] = [
    ['author', authors.join(' and ')],
    ['title', `{${escape(paper.title)}}`],
    [journal ? 'journal' : 'booktitle', published ? escape(source) : null],
    ['year', String(paper.year)],
    ['pages', published ? pages?.replace('-', '--') : null],
    ['address', published ? place : null],
    ['publisher', published ? paper.publisher : null],
    ['doi', published ? paper.doi : null],
    [
      'note',
      published
        ? null
        : journal
          ? manuscriptNote(paper)
          : escape(`Presented at the ${source}${place ? `, ${place}` : ''}`),
    ],
  ];
  const lines = fields.filter(([, value]) => value).map(([name, value]) => `  ${name.padEnd(9)} = {${value}}`);
  return `@${entry}{${key},\n${lines.join(',\n')}\n}`;
}

export const citationText = (parts: CitationPart[]) => parts.map((part) => part.text).join('');
