import type { Metadata } from 'next';
import CvLink from '@/components/ui/CvLink';
import NextPage from '@/components/ui/NextPage';
import PageHeader from '@/components/ui/PageHeader';
import OpenSourceProjects from '@/components/timeline/OpenSourceProjects';
import ExperienceTimeline from '@/components/timeline/ExperienceTimeline';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Experience',
  description:
    'Full Stack AI Developer at Saask Task and Frontend Developer Intern at AKS Global IT Services, plus client and open-source projects.',
  path: '/experience/',
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Work Experience & Systems"
        intro="Ten months of industry work, first as a frontend intern in Dhaka, then on an AI product for a Canadian company."
        sections={[
          ['Roles', 'roles'],
          ['Client projects', 'client-projects'],
          ['Open source', 'open-source'],
        ]}
      >
        <CvLink className="btn btn-primary !min-h-[44px]" />
      </PageHeader>
      <ExperienceTimeline />
      <OpenSourceProjects />
      <NextPage href="/research/" title="Explore Scientific Research" text="Read top highlighted papers, ACM ICCA Mamba breakthroughs, and Springer Nature articles." />
    </>
  );
}
