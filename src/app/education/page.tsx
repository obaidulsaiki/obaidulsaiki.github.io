import type { Metadata } from 'next';
import CreditField from '@/components/education/CreditField';
import NextPage from '@/components/ui/NextPage';
import PageHeader from '@/components/ui/PageHeader';
import EducationTimeline from '@/components/timeline/EducationTimeline';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Education',
  description:
    'B.Sc. in Computer Science and Engineering from IUBAT, CGPA 3.89 out of 4.00, with a thesis on Bangla hate speech detection.',
  path: '/education/',
});

export default function EducationPage() {
  return (
    <>
      <PageHeader
        title="Education & Curriculum"
        intro="B.Sc. in Computer Science and Engineering from IUBAT, with a CGPA of 3.89 out of 4.00."
        sections={[
          ['Credits and courses', 'credits'],
          ['University', 'iubat-bsc-cse'],
          ['College', 'hsc-science'],
          ['School', 'ssc-science'],
          ['Academic notes', 'notes'],
        ]}
      />
      <CreditField />
      <EducationTimeline />
      <NextPage href="/experience/" title="Explore Career Experience" text="See professional roles, Java/Spring Boot enterprise backends, and AI engineering deliverables." />
    </>
  );
}
