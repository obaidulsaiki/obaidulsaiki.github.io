'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Microscope,
} from 'lucide-react';
import { MagneticPull } from '@/components/animations/MotionPrimitives';
import CvLink from '@/components/ui/CvLink';
import { profileData, type HeroStatItem } from '@/data/profile';

const statStyles: Record<
  HeroStatItem['id'],
  { icon: React.ComponentType<{ className?: string }>; tile: string; badge: string }
> = {
  papers: { icon: BookOpen, tile: 'bg-surf text-ink-primary lg:col-span-4', badge: 'bg-white/90 text-ink-primary' },
  experience: { icon: Briefcase, tile: 'bg-accent-soft text-ink-primary lg:col-span-4', badge: 'bg-white/90 text-ink-primary' },
  cgpa: { icon: GraduationCap, tile: 'on-deep bg-deep text-white lg:col-span-4', badge: 'bg-white/15 text-white' },
};

const profiles = [
  { name: 'GitHub', href: profileData.socials.github, icon: Github },
  { name: 'LinkedIn', href: profileData.socials.linkedin, icon: Linkedin },
  { name: 'Email', href: `mailto:${profileData.socials.email}`, icon: Mail },
  { name: 'Google Scholar', href: profileData.socials.scholar, icon: GraduationCap },
];

export default function Hero() {
  return (
    <section className="wrap pt-6 sm:pt-10">
      <div className="grid items-center gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-x-16">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-card sm:text-[15px]">
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00B4D8] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00B4D8]" />
            </span>
            {profileData.status}
          </p>
          <h1 className="mt-6 text-ink-primary">
            <span className="block font-display text-2xl font-medium sm:text-[1.75rem]">Hello, I&apos;m</span>
            <span
              className="mt-1 block font-display font-bold"
              style={{ fontSize: 'clamp(3.5rem, 8.4vw, 7.25rem)', lineHeight: 0.88, letterSpacing: '-0.035em', fontStretch: '108%' }}
            >
              Obaidul <br />
              Haque
            </span>
          </h1>
          <p className="mt-6 font-display text-2xl font-semibold text-accent-primary sm:text-[1.75rem]">
            {profileData.title}
          </p>
          <p className="mt-2 max-w-[54ch] text-lg text-ink-muted">{profileData.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticPull strength={0.2}>
              <Link href="/contact/" className="btn btn-primary">
                Get in Touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticPull>
            <MagneticPull strength={0.2}>
              <Link href="/research/" className="btn btn-outline">
                <Microscope className="h-4 w-4" aria-hidden="true" /> Explore Research
              </Link>
            </MagneticPull>
            <MagneticPull strength={0.2}>
              <CvLink className="btn btn-outline" />
            </MagneticPull>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Profiles">
            {profiles.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-surface px-4 font-semibold transition-colors hover:bg-ink-primary hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" /> {name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* The portrait looks to the left, so it sits on the right and faces the text. */}
        <div className="relative order-first w-full pr-3 sm:pr-5 md:order-none md:ml-auto md:max-w-[500px]">
          <div aria-hidden="true" className="absolute bottom-0 left-3 right-0 top-3 translate-y-3 rounded-3xl bg-surf sm:left-5 sm:top-5 sm:translate-y-5" />
          <div className="group relative aspect-[8/7] overflow-hidden sm:aspect-[3/2] md:aspect-[4/5] rounded-3xl bg-[#90E0EF] lg:aspect-[5/6]">
            <Image
              src="/images/portrait.webp"
              alt="Portrait of Obaidul Haque in glasses and a light blue shirt"
              fill
              priority
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover object-[50%_14%] transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-white/90 py-2.5 pl-4 pr-2.5 backdrop-blur-md">
              <p className="flex items-center gap-1.5 text-[15px] font-semibold leading-tight">
                <MapPin className="h-4 w-4 shrink-0 text-accent-primary" aria-hidden="true" />
                {profileData.location}
              </p>
              <p className="rounded-xl bg-deep px-3 py-1.5 text-[15px] font-semibold text-white">
                {profileData.universityShort}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ul className="mt-14 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
        {profileData.stats.map((stat) => {
          const { icon: Icon, tile, badge } = statStyles[stat.id];
          return (
            <li key={stat.id} className={`rounded-2xl ${tile} ${stat.id === 'papers' ? 'sm:col-span-2' : ''}`}>
              <Link href={stat.href} className="group flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
                <span className="flex items-start justify-between gap-4">
                  <span className="whitespace-nowrap font-display text-[2.75rem] font-bold leading-none tracking-tight xl:text-5xl">{stat.value}</span>
                  <ArrowUpRight
                    className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
                <span>
                  <span className="flex items-center gap-2 text-lg font-semibold">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" /> {stat.label}
                  </span>
                  <span className="mt-3 flex flex-wrap gap-2">
                    {stat.badges.map((item) => (
                      <span key={item.text} className={`rounded-full px-3 py-1 text-sm font-semibold ${badge}`}>
                        {item.text}
                      </span>
                    ))}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
