import type { Metadata } from 'next';
import CvLink from '@/components/ui/CvLink';
import NextPage from '@/components/ui/NextPage';
import PageHeader from '@/components/ui/PageHeader';
import ExperienceTabs from '@/components/experience/ExperienceTabs';
import ResearchExperience from '@/components/experience/ResearchExperience';
import ExperienceTimeline from '@/components/timeline/ExperienceTimeline';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Experience',
  description:
    'Research with university teachers on biomedical engineering, computer vision and NLP, plus work as a Full Stack AI Developer at Saask Task and Frontend Developer Intern at AKS Global IT Services.',
  path: '/experience/',
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Work Experience & Systems"
        intro="Research with university teachers on biomedical engineering, computer vision and language, and ten months of industry work in Dhaka and for a Canadian company."
        sections={[
          ['Roles', 'roles'],
          ['Client projects', 'client-projects'],
        ]}
      >
        <CvLink className="btn btn-primary !min-h-[2.75rem]" />
      </PageHeader>
      <ExperienceTabs research={<ResearchExperience />} projects={<ExperienceTimeline />} />
      <NextPage href="/projects/" title="Explore Projects" text="See Extract me, EduMaster, Research Tracker and the client systems, with pictures and diagrams." />
    </>
  );
}
