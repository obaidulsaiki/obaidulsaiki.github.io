import type { Metadata } from 'next';
import CvLink from '@/components/ui/CvLink';
import NextPage from '@/components/ui/NextPage';
import PageHeader from '@/components/ui/PageHeader';
import ExperienceTimeline from '@/components/timeline/ExperienceTimeline';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Experience',
  description:
    'Full Stack AI Developer at Saask Task and Frontend Developer Intern at AKS Global IT Services, plus client projects.',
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
        ]}
      >
        <CvLink className="btn btn-primary !min-h-[2.75rem]" />
      </PageHeader>
      <ExperienceTimeline />
      <NextPage href="/projects/" title="Explore Projects" text="See Extract me, EduMaster, Research Tracker and the client systems, with pictures and diagrams." />
    </>
  );
}
