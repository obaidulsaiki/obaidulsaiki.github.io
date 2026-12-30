import { featuredProjects, openSourceProjects } from '@/data/experience';
import { researchPublications } from '@/data/research';
import { skillsData } from '@/data/skills';
import { allCourses, courseSlug } from '@/lib/creditDots';

export interface SearchItem {
  group: 'Pages' | 'Papers' | 'Projects' | 'Skills' | 'Courses';
  title: string;
  detail: string;
  href: string;
  /** Extra words that should find this item. */
  words?: string;
}

const pages: SearchItem[] = [
  ['Home', 'Introduction and highlights', '/', 'about hello'],
  ['Education', 'Degrees, thesis and notes', '/education/', 'iubat cgpa bsc hsc ssc university practicum'],
  ['Research experience', 'My advisors, and our topics', '/experience/#research', 'advisor supervisor professor jibon awal mamoon talukder tanjin taharat arupa orupa biomedical signal processing eeg nlp'],
  ['Experience', 'Roles and client projects', '/experience/#roles', 'job work saask aks intern developer'],
  ['Projects', 'Open-source apps and client systems', '/projects/', 'portfolio work code github software'],
  ['Research', 'All papers, with filters and citations', '/research/', 'publications papers journal conference'],
  ['Extracurricular', 'Teaching, leadership and contests', '/extracurricular/', 'mentor basis icpc codeforces leetcode certificate training'],
  ['Hobby', 'Travel map, anime, manga and films', '/hobby/', 'movies manhwa districts bangladesh'],
  ['Neural network lab', 'Train a small model in your browser', '/#lab', 'demo playground ai live interactive'],
  ['Co-author map', 'Everyone I have written papers with', '/research/#co-authors', 'network collaborators graph'],
  ['Contact', 'Send me a message', '/contact/', 'email phone whatsapp hire collaborate'],
  ['CV', 'Opens as a PDF', '/Obaidul-Haque-CV.pdf', 'resume pdf download'],
].map(([title, detail, href, words]) => ({ group: 'Pages', title, detail, href, words }));

const items: SearchItem[] = [
  ...pages,
  ...researchPublications.map((paper): SearchItem => ({
    group: 'Papers',
    title: paper.title,
    detail: `${paper.venue}, ${paper.year}`,
    href: `/research/?paper=${paper.id}`,
    words: [paper.authors, paper.category, ...paper.keywords].join(' '),
  })),
  ...openSourceProjects.map((project): SearchItem => ({
    group: 'Projects',
    title: project.title,
    detail: project.subtitle,
    href: `/projects/#${project.id}`,
    words: project.tech.join(' '),
  })),
  ...featuredProjects.map((project): SearchItem => ({
    group: 'Projects',
    title: project.title,
    detail: project.subtitle,
    href: `/projects/#${project.id}`,
    words: project.tech.join(' '),
  })),
  ...skillsData.map((skill): SearchItem => ({
    group: 'Skills',
    title: skill.name,
    detail: skill.categoryLabel,
    href: `/?tools=${skill.category}#tools`,
  })),
  ...allCourses.map(({ course }): SearchItem => ({
    group: 'Courses',
    title: course.name,
    detail: course.code,
    href: `/education/?course=${courseSlug(course)}#credits`,
  })),
];

const MAX_RESULTS = 14;

/** Items that contain every word typed. Matches in the title come first; with nothing typed, the pages. */
export function searchSite(query: string): SearchItem[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return pages;
  return items
    .map((item) => {
      const title = item.title.toLowerCase();
      const all = `${title} ${item.detail} ${item.words ?? ''}`.toLowerCase();
      if (!terms.every((term) => all.includes(term))) return null;
      const score = title.startsWith(terms[0]) ? 0 : terms.every((term) => title.includes(term)) ? 1 : 2;
      return { item, score };
    })
    .filter((match) => match !== null)
    .sort((a, b) => a.score - b.score)
    .slice(0, MAX_RESULTS)
    .map(({ item }) => item);
}
