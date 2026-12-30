import type { Metadata } from 'next';
import { publicationOverviewStats } from '@/data/research';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Research',
  description:
    `${publicationOverviewStats.totalPapers} papers by Obaidul Haque with ACM, IEEE and Springer Nature on medical imaging, biomedical signals and Bangla language, with citations.`,
  path: '/research/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
