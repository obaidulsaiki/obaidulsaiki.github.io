import type { Metadata } from 'next';
import NextPage from '@/components/ui/NextPage';
import EducationTimeline from '@/components/timeline/EducationTimeline';

export const metadata: Metadata = {
  title: 'Education',
  description: 'B.Sc. in Computer Science and Engineering from IUBAT, CGPA 3.89 out of 4.00, with a thesis on Bangla hate speech detection.',
};

export default function EducationPage() {
  return (
    <>
      <h1 className="sr-only">Education &amp; Curriculum</h1>
      <EducationTimeline />
      <NextPage href="/experience/" title="Explore Career Experience" text="See professional roles, Java/Spring Boot enterprise backends, and AI engineering deliverables." />
    </>
  );
}
