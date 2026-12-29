import {
  Award,
  BookOpen,
  Brain,
  Building2,
  Calculator,
  Code,
  ExternalLink,
  GitBranch,
  GraduationCap,
  HeartHandshake,
  Layers,
  MessageSquare,
  Palette,
  Plane,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  Users,
} from 'lucide-react';
import NextPage from '@/components/ui/NextPage';
import PageHeader from '@/components/ui/PageHeader';
import {
  basisExecutiveSpotlight,
  conferenceCertificateInfo,
  contestRankings,
  cpCommunityRoles,
  extracurricularActivities,
  otherCampusActivities,
  platformProfiles,
  topProblemTopics,
} from '@/data/extracurricular';

type Icon = React.ComponentType<{ className?: string }>;

const totalSolved = platformProfiles.reduce((sum, profile) => sum + profile.solvedCount, 0);
const topicTotal = topProblemTopics.reduce((sum, item) => sum + item.solvedCount, 0);
const topTopicCount = Math.max(...topProblemTopics.map((item) => item.solvedCount));

const mentorship: { title: string; icon: Icon; text: string }[] = [
  {
    title: 'English Teaching',
    icon: BookOpen,
    text: 'Helped students improve their English speaking, grammar, and writing so they felt confident in their university courses.',
  },
  {
    title: 'C++ Programming',
    icon: Code,
    text: 'Taught C++ coding basics, helped students debug errors, and guided them through lab exercises and homework.',
  },
  {
    title: 'Teaching & Leadership',
    icon: Users,
    text: 'Led classroom lessons, answered questions one-on-one, and helped students gain confidence in their learning.',
  },
];

const events: { title: string; icon: Icon; semester: string; note: string; text: React.ReactNode }[] = [
  {
    title: 'IQ & IT Competition',
    icon: Brain,
    semester: 'Fall 2024',
    note: 'Question Setter',
    text: (
      <>
        Arranged the IQ and IT competition for incoming freshers and served as the official <strong>Question Setter</strong>.
      </>
    ),
  },
  {
    title: 'Drone Tech Seminar',
    icon: Plane,
    semester: 'Summer 2025',
    note: 'Guest Speaker Seminar',
    text: (
      <>
        Arranged a seminar on drone technology featuring guest speaker <strong>Mr. Zubayer Al Billal Khan</strong>.
      </>
    ),
  },
  {
    title: 'Python Workshop',
    icon: Terminal,
    semester: 'Fall 2025',
    note: 'Hands-on Workshop',
    text: 'Arranged a practical Python programming workshop to help students learn hands-on coding from scratch.',
  },
];

const activityIcons: Record<string, Icon> = {
  'dfi-member': MessageSquare,
  'ims-member': Calculator,
  'cse-volunteer': HeartHandshake,
  'github-bootcamp': GitBranch,
  'canva-pro-session': Palette,
};

function SectionTitle({ icon: Icon, title, note }: { icon: Icon; title: string; note?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <h2 className="title-lg flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-softLight text-ink-primary">
          <Icon className="h-6 w-6" />
        </span>
        <span className="pt-1">{title}</span>
      </h2>
      {note && <p className="font-semibold text-ink-muted">{note}</p>}
    </div>
  );
}

function CertificateLink({ href, label, className = 'btn-outline' }: { href: string; label: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" /> {label}
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

export default function ExtracurricularPage() {
  return (
    <>
      <PageHeader
        title="Extracurricular & Leadership"
        intro="Teaching, student events and programming contests alongside my degree."
        sections={[
          ['Mentorship', 'mentorship'],
          ['Student forum', 'student-forum'],
          ['Competitive programming', 'competitive-programming'],
          ['Certificates', 'certificates'],
          ['Campus activities', 'campus'],
        ]}
      />

      <div className="wrap space-y-20 pb-20 pt-8 sm:space-y-24">
        {/* 1. Academic mentorship */}
        <section id="mentorship">
          <SectionTitle icon={GraduationCap} title="Academic Mentorship at IUBAT" note="Summer 2023" />
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
            <div className="rise flex flex-col justify-between gap-8 rounded-3xl bg-surface p-7 sm:p-10 lg:col-span-6">
              <div>
                <h3 className="font-display text-3xl font-bold leading-tight tracking-tight">
                  English &amp; C++ Academic Mentor
                </h3>
                <p className="mt-1 font-semibold">
                  IUBAT · Originally appointed as <strong>English Academic Mentor</strong>
                </p>
                <p className="mt-5 text-lg">
                  In Summer 2023, I was officially appointed as an English Academic Mentor at IUBAT. Along with English
                  lessons, I also helped students learn C++ programming. This gave me real experience teaching in front of a
                  class, guiding students one-on-one, and developing leadership skills.
                </p>
              </div>
              <div>
                <CertificateLink
                  href="https://drive.google.com/file/d/12eTe6GnbdcRekKIe9sfR47vanZGc6eQw/view?usp=sharing"
                  label="Verify Certificate"
                />
              </div>
            </div>
            <div className="grid gap-3 sm:gap-4 lg:col-span-6">
              {mentorship.map(({ title, icon: Icon, text }) => (
                <div key={title} className="card rise flex gap-5 p-6 sm:p-7">
                  <Icon className="mt-1 h-7 w-7 shrink-0 text-accent-primary" />
                  <div>
                    <h3 className="title-md">{title}</h3>
                    <p className="mt-1 text-ink-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. BASIS Student Forum */}
        <section id="student-forum">
          <SectionTitle icon={Building2} title={basisExecutiveSpotlight.title} note={basisExecutiveSpotlight.period} />
          <div className="rounded-3xl bg-surface p-5 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h3 className="font-display text-3xl font-bold tracking-tight">{basisExecutiveSpotlight.role}</h3>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-semibold">
                <span className="h-2 w-2 rounded-full bg-[#669BBC]" aria-hidden="true" /> Active Forum
              </span>
            </div>
            <p className="mt-1 font-semibold">
              {basisExecutiveSpotlight.organization} · Student Leadership &amp; Events
            </p>
            <p className="mt-4 max-w-[70ch] text-lg text-ink-secondary">
              During my tenure as Executive Member from April 2024 to December 2025, I organized key student technology
              events, competitions, and hands-on workshops at IUBAT.
            </p>
            <div className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-3">
              {events.map(({ title, icon: Icon, semester, note, text }) => (
                <article key={title} className="card rise flex flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Icon className="h-7 w-7 text-accent-primary" />
                    <span className="font-semibold text-ink-muted">{semester}</span>
                  </div>
                  <h4 className="title-md mt-6">{title}</h4>
                  <p className="mt-2 text-ink-muted">{text}</p>
                  <p className="mt-auto pt-5 font-semibold text-accent-primary">{note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 3. Competitive programming */}
      <section id="competitive-programming" className="panel on-deep bg-deep text-deep-text">
        <div className="mx-auto w-full max-w-[82.5rem] px-4 py-14 sm:px-8 sm:py-24 lg:px-10">
          <h2 className="title-lg flex items-start gap-4 text-white">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-deep-raised text-accent-soft">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="pt-1">Competitive Programming ({totalSolved}+ Problems Solved)</span>
          </h2>
          <p className="mt-4 text-lg">Codeforces · LeetCode · HackerRank · VJudge</p>

          <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {platformProfiles.map((profile) => (
              <li key={profile.platform}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-7 rounded-2xl bg-deep-raised p-5 text-white transition-colors hover:bg-deep-line sm:p-7"
                >
                  <span className="flex items-center justify-between gap-2 text-lg font-semibold">
                    {profile.platform}
                    <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-5xl font-bold leading-none tracking-tight sm:text-6xl">
                      {profile.solvedCount}
                    </span>
                    <span className="mt-2 block break-all">@{profile.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-2">
            <div className="rounded-2xl bg-deep-raised p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="title-md flex items-center gap-2.5 text-white">
                  <Code className="h-6 w-6 text-accent-soft" aria-hidden="true" /> Top Problems I Have Solved
                </h3>
                <span className="font-semibold">{topicTotal}+ Solved</span>
              </div>
              <ul className="mt-6 space-y-5">
                {topProblemTopics.map((item) => (
                  <li key={item.topic}>
                    <span className="flex items-baseline justify-between gap-4">
                      <span>
                        <span className="font-semibold text-white">{item.topic}</span>{' '}
                        <span className="text-sm">Category focus</span>
                      </span>
                      <span>
                        <span className="font-display text-xl font-bold text-white">{item.solvedCount}</span> solved
                      </span>
                    </span>
                    <span className="mt-2 block h-2.5 rounded-full bg-deep" aria-hidden="true">
                      <span
                        className="block h-full rounded-full bg-surf"
                        style={{ width: `${(item.solvedCount / topTopicCount) * 100}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-deep-raised p-6 sm:p-8">
              <h3 className="title-md flex items-center gap-2.5 text-white">
                <Award className="h-6 w-6 text-accent-soft" aria-hidden="true" /> Contest Results &amp; Rankings
              </h3>
              <ul className="mt-3 divide-y divide-deep-line">
                {contestRankings.map((contest) => (
                  <li key={contest.contest} className="flex items-center justify-between gap-5 py-3.5">
                    <span>
                      <span className="block font-semibold leading-snug text-white">{contest.contest}</span>
                      <span className="text-sm">
                        {contest.scope} · {contest.year}
                      </span>
                    </span>
                    <span className="shrink-0 font-display text-lg font-bold text-accent-soft">{contest.rank}</span>
                  </li>
                ))}
              </ul>
            </div>

            {cpCommunityRoles.map((item) => (
              <div key={item.role} className="rounded-2xl bg-deep-raised p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="title-md text-white">{item.role}</h3>
                  <span className="rounded-full bg-accent-soft px-3 py-0.5 text-sm font-semibold text-ink-primary">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-1 font-semibold">{item.organization}</p>
                <p className="mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap space-y-24 pb-20 pt-20">
        {/* 4. Training and 5. conference certificates */}
        <section id="certificates">
          <SectionTitle icon={Award} title="Professional Training & Certifications" />
          <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
            {extracurricularActivities.map((activity) => (
              <article key={activity.id} className="card rise flex flex-col p-7 sm:p-10 lg:col-span-7">
                <p className="font-semibold capitalize text-accent-primary">
                  {activity.category} · {activity.period}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight">{activity.title}</h3>
                <p className="mt-2 font-semibold">
                  {activity.role} · <span className="font-normal text-ink-muted">{activity.organization}</span>
                </p>
                <p className="mt-4 text-ink-secondary">{activity.description}</p>
                <ul className="mt-4 list-disc space-y-1.5 pl-5 marker:text-surf">
                  {activity.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {activity.certificateUrl && (
                  <div className="mt-auto pt-7">
                    <CertificateLink href={activity.certificateUrl} label="View Certificate" className="btn-primary" />
                  </div>
                )}
              </article>
            ))}

            <article className="rise flex flex-col rounded-3xl bg-surface p-7 sm:p-10 lg:col-span-5">
              <h3 className="font-display text-3xl font-bold leading-tight tracking-tight">
                {conferenceCertificateInfo.title}
              </h3>
              <p className="mt-1 text-lg font-semibold">{conferenceCertificateInfo.conferences.length} Conferences</p>
              <p className="mt-6 font-semibold">Conferences attended:</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {conferenceCertificateInfo.conferences.map((conference) => (
                  <li key={conference} className="rounded-full bg-white/90 px-3.5 py-1 font-semibold">
                    {conference}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <CertificateLink
                  href={conferenceCertificateInfo.certificateUrl}
                  label="View Certificates"
                  className="bg-ink-primary text-white hover:bg-deep-raised"
                />
              </div>
            </article>
          </div>
        </section>

        {/* 6. Other campus activities */}
        <section id="campus">
          <SectionTitle icon={Layers} title="Other Campus Activities & Involvements" />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
            {otherCampusActivities.map((activity, index) => {
              const Icon = activityIcons[activity.id] ?? Sparkles;
              return (
                <article
                  key={activity.id}
                  className={`card rise flex flex-col p-6 sm:p-7 ${index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ink-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full bg-canvas px-3 py-1 text-sm font-semibold text-ink-muted">
                      {activity.tag}
                    </span>
                  </div>
                  <h3 className="title-md mt-6">{activity.title}</h3>
                  <p className="font-semibold text-accent-primary">
                    {activity.role} · {activity.organization}
                  </p>
                  <p className="mt-2 text-ink-muted">{activity.description}</p>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <NextPage href="/hobby/" title="Personal Hobbies & Beyond Code" text="View Hobbies" />
    </>
  );
}
