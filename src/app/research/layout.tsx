import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research',
  description: '27 papers by Obaidul Haque with ACM, IEEE and Springer Nature on medical imaging, biomedical signals and Bangla language, with citations.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
