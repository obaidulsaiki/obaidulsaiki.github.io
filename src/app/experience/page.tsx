import type { Metadata } from 'next';
import CvLink from '@/components/ui/CvLink';
import NextPage from '@/components/ui/NextPage';
import OpenSourceProjects from '@/components/timeline/OpenSourceProjects';
import ExperienceTimeline from '@/components/timeline/ExperienceTimeline';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Full Stack AI Developer at Saask Task and Frontend Developer Intern at AKS Global IT Services, plus client and open-source projects.',
};

export default function ExperiencePage() {
  return (
    <>
      <h1 className="sr-only">Work Experience &amp; Systems</h1>
      <div className="wrap flex justify-end pt-8">
        <CvLink className="btn btn-outline" />
      </div>
      <ExperienceTimeline />
      <OpenSourceProjects />
      <NextPage href="/research/" title="Explore Scientific Research" text="Read top highlighted papers, ACM ICCA Mamba breakthroughs, and Springer Nature articles." />
    </>
  );
}
