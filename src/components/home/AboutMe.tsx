import Link from 'next/link';
import { Activity, ArrowRight, ArrowUpRight, Eye, GraduationCap, MessageSquareCode, Sparkles, User } from 'lucide-react';
import { profileData } from '@/data/profile';

const pillars = [
  {
    id: 'vision',
    icon: Eye,
    badge: 'Focus 01',
    title: 'Medical Imaging & Vision',
    summary: 'Low-dose CT Mamba & MRI staging',
    href: '/research/?area=vision',
  },
  {
    id: 'nlp',
    icon: MessageSquareCode,
    badge: 'Focus 02',
    title: 'Natural Language Processing',
    summary: 'BanglaBERT & Transformers',
    href: '/research/?area=nlp',
  },
  {
    id: 'signals',
    icon: Activity,
    badge: 'Focus 03',
    title: 'Biomedical Signals',
    summary: 'ECG & EEG Neural Models',
    href: '/research/?area=signals',
  },
  {
    id: 'iubat',
    icon: GraduationCap,
    badge: `CGPA ${profileData.cgpa}`,
    title: `${profileData.universityShort} · B.Sc. in CSE`,
    summary: '144 Credits · Computer Science',
    href: '/education/',
  },
];

export default function AboutMe() {
  return (
    <section className="wrap pb-4 pt-20 sm:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <p className="mb-2 flex items-center gap-2 font-semibold text-accent-primary">
            <User className="h-[18px] w-[18px]" aria-hidden="true" /> About Me
          </p>
          <h2 className="title-lg">Background &amp; Core Pillars</h2>
        </div>
        <Link href="/experience/" className="link inline-flex items-center gap-1.5 py-1">
          View Career History <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-9 grid gap-3 sm:gap-4 lg:grid-cols-12">
        <div className="rise flex flex-col justify-between gap-8 rounded-3xl bg-surface p-7 sm:p-10 lg:col-span-6">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.9375rem] font-semibold">
              <Sparkles className="h-4 w-4 text-accent-primary" aria-hidden="true" /> {profileData.title}
            </p>
            <p className="mt-6 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{profileData.bioParagraphs[0]}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-ink-muted">{profileData.location}</span>
            <Link href="/research/" className="link inline-flex items-center gap-1.5 py-1">
              Research Portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-6">
          {pillars.map(({ id, icon: Icon, badge, title, summary, href }) => (
            <Link key={id} href={href} className="card card-link rise group flex flex-col justify-between gap-5 p-6 sm:gap-10 sm:p-7">
              <span className="flex items-start justify-between gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-softLight text-ink-primary transition-colors group-hover:bg-accent-primary group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-canvas px-3 py-1 text-sm font-semibold text-ink-muted">{badge}</span>
              </span>
              <span>
                <span className="title-md block">
                  {title}{' '}
                  <ArrowUpRight
                    className="inline h-5 w-5 text-accent-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block text-ink-muted">{summary}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
