import Link from 'next/link';
import { ArrowRight, Briefcase, Compass, FolderKanban, GraduationCap, Mail, Microscope, Users } from 'lucide-react';
import { publicationOverviewStats } from '@/data/research';

const pages = [
  {
    title: 'Projects',
    desc: 'Extract me, EduMaster and Research Tracker, plus systems built for clients, with pictures, diagrams and code.',
    href: '/projects/',
    icon: FolderKanban,
    // Seven cards: the first takes a whole row, so the rest fill theirs.
    isWide: true,
  },
  {
    title: 'Education & Curriculum',
    desc: 'IUBAT B.Sc. in CSE with CGPA 3.89 / 4.00, 144 credit hours completed, and verified transcript grades.',
    href: '/education/',
    icon: GraduationCap,
  },
  {
    title: 'Work Experience',
    desc: 'Full Stack AI Developer at Saask Task (Canada Remote) and Frontend Intern at AKS Global IT Services.',
    href: '/experience/',
    icon: Briefcase,
  },
  {
    title: 'Research & Publications',
    desc: `${publicationOverviewStats.totalPapers} published, presented, and under-review papers across ACM, IEEE, and Springer Nature in Medical Imaging, NLP, and Bio-Signals.`,
    href: '/research/',
    icon: Microscope,
  },
  {
    title: 'Competitive Programming & Leadership',
    desc: '550+ problems solved across Codeforces and LeetCode, ICPC Preliminary, and BASIS IUBAT Executive Member.',
    href: '/extracurricular/',
    icon: Users,
  },
  {
    title: 'Hobbies & Interests',
    desc: 'An interactive map of my travels around Bangladesh, plus my favourite anime, manga, manhwa and films.',
    href: '/hobby/',
    icon: Compass,
  },
  {
    title: 'Contact & Collaboration',
    desc: 'Direct email dispatch, one-click copy, verified WhatsApp line, and professional social networks.',
    href: '/contact/',
    icon: Mail,
  },
];

export default function ExploreMore() {
  return (
    <section className="wrap py-20 sm:py-28">
      <h2 className="title-lg">Explore More Sections</h2>
      <p className="mt-3 text-lg text-ink-muted">
        Deep dive into specific milestones, publications, and background details.
      </p>
      <div className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {pages.map(({ title, desc, href, icon: Icon, isWide }) => (
          <Link key={href} href={href} className={`card card-link rise group flex flex-col p-6 sm:p-7 ${isWide ? 'sm:col-span-2 lg:col-span-3' : ''}`}>
            <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-ink-primary transition-colors group-hover:bg-accent-primary group-hover:text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="title-md group-hover:text-accent-primary">
              {title}{' '}
              <ArrowRight
                className="inline h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </h3>
            <p className="mt-2 text-ink-muted">{desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
