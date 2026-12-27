import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Extracurricular',
  description:
    'Teaching and mentoring at IUBAT, competitive programming, student leadership with the BASIS Student Forum, and professional training.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
