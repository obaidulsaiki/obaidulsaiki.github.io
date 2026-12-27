import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Contact Obaidul Haque about research positions, joint papers, AI engineering roles or projects.',
  path: '/contact/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
