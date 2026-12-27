import type { Metadata } from 'next';

export const siteUrl = 'https://obaidulhaque.me';

/** What a link to a page shows when it is shared. A page's own openGraph replaces the site-wide one whole. */
export const shareDetails = (title: string, description: string, path: string): Metadata['openGraph'] => ({
  type: 'website',
  siteName: 'Obaidul Haque',
  title,
  description,
  url: path,
  images: [{ url: '/images/MyPicture.png', width: 800, height: 1066, alt: 'Portrait of Obaidul Haque' }],
});

export const pageMetadata = ({ title, description, path }: { title: string; description: string; path: string }): Metadata => ({
  title,
  description,
  openGraph: shareDetails(`${title} | Obaidul Haque`, description, path),
});
