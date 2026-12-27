import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Hobbies',
  description:
    'Travel around Bangladesh, anime, manga and film favourites from Obaidul Haque.',
  path: '/hobby/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
