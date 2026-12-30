import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProjectsShowcase from '@/components/projects/ProjectsShowcase';
import NextPage from '@/components/ui/NextPage';
import PageHeader from '@/components/ui/PageHeader';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description:
    'Extract me, EduMaster and Research Tracker, plus client systems: full-stack and AI projects by Obaidul Haque, with pictures, diagrams and code.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        intro="Full-stack systems with Java Spring Boot and Python backends, AI models that run locally, and modern web apps."
        sections={[
          ['Open source', 'open-source'],
          ['Client systems', 'client-systems'],
        ]}
      >
        <Link href="/experience/#roles" className="btn btn-primary !min-h-[2.75rem]">
          View All Work &amp; Roles <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHeader>
      <ProjectsShowcase />
      <NextPage href="/research/" title="Explore Scientific Research" text="Read top highlighted papers, ACM ICCA Mamba breakthroughs, and Springer Nature articles." />
    </>
  );
}
