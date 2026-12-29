import { heartbeatPath } from '@/lib/ecg';
import type { ResearchPublication } from '@/data/research';

type Category = ResearchPublication['category'];

const pulse = heartbeatPath(2, 120, 66, 44);

/** Each research area has its own colour and default drawing, so related papers are easy to spot. */
const covers: Record<Category, { colours: string; art: React.ReactNode }> = {
  'Computer Vision & Medical Imaging': {
    colours: 'bg-surf text-ink-primary',
    art: (
      <>
        <ellipse cx="60" cy="50" rx="50" ry="37" fill="#FDF0D5" />
        <ellipse cx="60" cy="50" rx="44" ry="31" fill="#B5CEDD" />
        <path d="M52 25c-17-3-33 7-35 24-2 15 7 25 18 26 10 1 17-5 19-16 1-10 2-29-2-34Z" fill="#003049" />
        <path d="M70 25c16-3 31 7 33 24 2 15-6 25-17 26-9 1-14-5-15-13-1-8-6-9-6-18-1-9 0-15 5-19Z" fill="#003049" />
        <circle cx="63" cy="43" r="11" fill="#C1121F" />
        <circle cx="60" cy="71" r="7" fill="#FFFFFF" />
      </>
    ),
  },
  'NLP & Speech Processing': {
    colours: 'bg-accent-soft text-ink-primary',
    art: (
      <>
        <path d="M14 14h74a8 8 0 0 1 8 8v38a8 8 0 0 1-8 8H42L26 82V68H14a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8Z" fill="#FFFFFF" />
        <text x="51" y="54" textAnchor="middle" fontSize="40" fontWeight="700" fill="#003049" className="font-bangla">
          অ
        </text>
        <g stroke="#C1121F" strokeWidth="5" strokeLinecap="round">
          <path d="M104 34v14M113 26v30" />
        </g>
      </>
    ),
  },
  'Biomedical Signal Processing': {
    colours: 'bg-ink-primary text-white',
    art: (
      <path d={pulse} fill="none" stroke="#FDF0D5" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
    ),
  },
  'Clinical AI & Healthcare': {
    colours: 'bg-accent-softLight text-ink-primary',
    art: (
      <>
        <path
          d="M60 88C28 66 16 50 18 34c2-13 13-21 25-19 8 1 14 6 17 13 3-7 9-12 17-13 12-2 23 6 25 19 2 16-10 32-42 54Z"
          fill="#C1121F"
        />
        <path d="M54 34h12v11h11v12H66v11H54V57H43V45h11Z" fill="#FFFFFF" />
      </>
    ),
  },
  'Agriculture & Environmental AI': {
    colours: 'bg-white text-ink-primary ring-2 ring-inset ring-surf',
    art: (
      <>
        <path d="M22 78C14 40 44 12 100 14c4 50-22 82-62 76-6-1-12-5-16-12Z" fill="#C1121F" />
        <path
          d="M14 92c16-28 38-46 66-58M44 62l-3-22M58 50l0-20M50 57l26 5M64 46l22 3"
          fill="none"
          stroke="#FDF0D5"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </>
    ),
  },
  'Applied Machine Learning & Analytics': {
    colours: 'bg-accent-primaryDark text-white',
    art: (
      <>
        <g fill="#FDF0D5">
          <rect x="14" y="56" width="18" height="30" rx="3" />
          <rect x="39" y="40" width="18" height="46" rx="3" />
          <rect x="64" y="48" width="18" height="38" rx="3" />
        </g>
        <rect x="89" y="16" width="18" height="70" rx="3" fill="#669BBC" />
      </>
    ),
  },
};

/** Papers on a specific subject show that subject. The first match on the title wins. */
const subjects: [RegExp, React.ReactNode][] = [
  [
    /brain/i,
    <>
      <path
        d="M57 14c-6-7-19-6-23 3-9 0-16 8-14 17-8 5-9 17-2 23-2 10 6 18 15 17 4 9 18 11 24 3Z"
        fill="#B5CEDD"
      />
      <path
        d="M63 14c6-7 19-6 23 3 9 0 16 8 14 17 8 5 9 17 2 23 2 10-6 18-15 17-4 9-18 11-24 3Z"
        fill="#FDF0D5"
      />
      <path
        d="M34 30c7 0 11 4 11 10M22 53c8-3 15 0 17 7M46 60c-1-6 3-10 9-10M86 30c-7 0-11 4-11 10M98 53c-8-3-15 0-17 7M74 60c1-6-3-10-9-10"
        fill="none"
        stroke="#003049"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </>,
  ],
  [
    /malaria|cervical cell/i,
    <>
      <circle cx="42" cy="40" r="30" fill="#B5CEDD" />
      <circle cx="42" cy="40" r="13" fill="#FDF0D5" />
      <circle cx="88" cy="64" r="25" fill="#C1121F" />
      <circle cx="83" cy="60" r="9" fill="#780000" />
      <circle cx="96" cy="71" r="4.5" fill="#780000" />
      <circle cx="92" cy="20" r="13" fill="#B5CEDD" />
      <circle cx="92" cy="20" r="5" fill="#FDF0D5" />
    </>,
  ],
  [
    /retinopathy/i,
    <>
      <path d="M6 50c17-26 36-38 54-38s37 12 54 38c-17 26-36 38-54 38S23 76 6 50Z" fill="#FFFFFF" />
      <circle cx="60" cy="50" r="25" fill="#669BBC" />
      <circle cx="60" cy="50" r="11" fill="#003049" />
      <path
        d="M60 25v12M60 63v12M35 50h12M73 50h12M43 33l8 8M69 59l8 8"
        stroke="#FDF0D5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="66" cy="44" r="4" fill="#FFFFFF" />
    </>,
  ],
  [
    /color vision/i,
    <>
      <circle cx="45" cy="37" r="27" fill="#C1121F" />
      <circle cx="76" cy="37" r="27" fill="#FDF0D5" fillOpacity="0.88" />
      <circle cx="60" cy="64" r="27" fill="#B5CEDD" fillOpacity="0.88" />
    </>,
  ],
  [
    /bone|fracture/i,
    <>
      <g transform="rotate(-32 60 50)" fill="#FFFFFF">
        <circle cx="16" cy="42" r="11" />
        <circle cx="16" cy="58" r="11" />
        <circle cx="104" cy="42" r="11" />
        <circle cx="104" cy="58" r="11" />
        <rect x="18" y="41" width="84" height="18" />
      </g>
      <path d="M52 34l9 11-9 5 14 17" fill="none" stroke="#C1121F" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    </>,
  ],
  [
    /marine/i,
    <>
      <path d="M12 50c16-27 52-31 76-4l20-19c3 15 3 31 0 46L88 54c-24 27-60 23-76-4Z" fill="#C1121F" />
      <path d="M50 30c8-10 18-13 28-12-2 7-5 13-9 18" fill="#669BBC" />
      <circle cx="33" cy="45" r="5" fill="#FFFFFF" />
      <path d="M50 38c6 8 6 17 0 25" fill="none" stroke="#FDF0D5" strokeWidth="4" strokeLinecap="round" />
    </>,
  ],
];

interface PaperCoverProps {
  paper: ResearchPublication;
  className?: string;
}

/** A small illustrated cover: publisher, a drawing of the subject, and the year. */
export default function PaperCover({ paper, className = '' }: PaperCoverProps) {
  const { colours, art: areaArt } = covers[paper.category];
  const art = subjects.find(([title]) => title.test(paper.title))?.[1] ?? areaArt;
  return (
    <div className={`theme-light flex overflow-hidden rounded-2xl ${colours} ${className}`}>
      <p className="font-display text-lg font-bold leading-tight">{paper.publisher}</p>
      <svg viewBox="0 0 120 100" className="h-full min-h-0 w-full max-w-[9.375rem] flex-1 self-center md:h-auto" aria-hidden="true">
        {art}
      </svg>
      <p className="font-display text-lg font-bold leading-none">{paper.year}</p>
    </div>
  );
}
