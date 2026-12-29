import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/metadata';

const paths = ['/', '/education/', '/experience/', '/projects/', '/research/', '/extracurricular/', '/hobby/', '/contact/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
