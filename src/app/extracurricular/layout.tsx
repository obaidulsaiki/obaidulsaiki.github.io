import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Extracurricular',
  description:
    'Teaching and mentoring at IUBAT, competitive programming, student leadership with the BASIS Student Forum, and professional training.',
  path: '/extracurricular/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
