import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hobbies',
  description: 'Travel around Bangladesh, anime, manga and film favourites from Obaidul Haque.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
