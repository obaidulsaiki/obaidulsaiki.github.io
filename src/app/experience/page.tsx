import type { Metadata } from 'next';
import { Chakra_Petch } from 'next/font/google';
import CvLink from '@/components/ui/CvLink';
import NextPage from '@/components/ui/NextPage';
import PageHeader from '@/components/ui/PageHeader';
import ExperienceTabs from '@/components/experience/ExperienceTabs';
import CardLight from '@/components/experience/CardLight';
import ResearchExperience from '@/components/experience/ResearchExperience';
import ExperienceTimeline from '@/components/timeline/ExperienceTimeline';
import { pageMetadata } from '@/lib/metadata';
import '@/components/experience/cyber.css';

// The squared letters of this page's headings and dates.
const cyber = Chakra_Petch({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-cyber',
  display: 'swap',
});

export const metadata: Metadata = pageMetadata({
  title: 'Experience',
  description:
    'Research with university teachers on biomedical engineering, computer vision and NLP, plus work as a Full Stack AI Developer at Saask Task and Frontend Developer Intern at AKS Global IT Services.',
  path: '/experience/',
});

export default function ExperiencePage() {
  return (
    <div className={`cyber ${cyber.variable}`}>
      <CardLight />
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
    </div>
  );
}
