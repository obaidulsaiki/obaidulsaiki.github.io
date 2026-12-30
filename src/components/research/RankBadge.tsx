import { describeRank, type ResearchPublication } from '@/data/research';

/** The colour code for paper tags: solid fills, so they look the same in light and dark mode. */
const rankColours: Record<ResearchPublication['level'], string> = {
  // Journals
  Q1: 'border-[#15803D] bg-[#15803D] text-[#FFFFFF]', // green
  Q2: 'border-[#86EFAC] bg-[#BBF7D0] text-[#14532D]', // light green
  Q3: 'border-[#FACC15] bg-[#FACC15] text-[#422006]', // yellow
  Q4: 'border-[#F97316] bg-[#F97316] text-[#431407]', // orange
  // Every conference
  International: 'border-[#1D4ED8] bg-[#1D4ED8] text-[#FFFFFF]', // blue
  // Any paper
  Unranked: 'border-[#DC2626] bg-[#DC2626] text-[#FFFFFF]', // red
  Predatory: 'border-[#6B7280] bg-[#000000] text-[#FFFFFF]', // black
};

export default function RankBadge({ paper }: { paper: ResearchPublication }) {
  return (
    <span
      title={describeRank(paper)}
      className={`mr-1 inline-block whitespace-nowrap rounded-lg border px-2 py-0.5 text-sm font-bold ${rankColours[paper.level]}`}
    >
      <span aria-hidden="true">{paper.level}</span>
      <span className="sr-only">{describeRank(paper)}</span>
    </span>
  );
}
