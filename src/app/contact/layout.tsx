import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Obaidul Haque about research positions, joint papers, AI engineering roles or projects.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
