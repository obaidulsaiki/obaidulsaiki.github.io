import type { Metadata, Viewport } from 'next';
import { Anek_Bangla, Anek_Latin, Figtree, Pixelify_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import LivingBackground from '@/components/layout/LivingBackground';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/animations/PageTransition';
import BunnyPageFlip from '@/components/common/BunnyPageFlip';
import { profileData } from '@/data/profile';
import { shareDetails, siteUrl } from '@/lib/metadata';

// Anek is one family drawn for both Latin and Bangla.
const display = Anek_Latin({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display',
  display: 'swap',
});

const bangla = Anek_Bangla({
  subsets: ['bengali'],
  variable: '--font-bangla',
  display: 'swap',
  preload: false,
});

const body = Figtree({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

// Only used by the pixel-art bunny.
const pixel = Pixelify_Sans({
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
  preload: false,
});

const description =
  'Obaidul Haque is an AI engineer and researcher in Dhaka working on medical imaging, biomedical signals and Bangla language processing, with full-stack experience in Next.js and Spring Boot.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Obaidul Haque | AI Engineer and Researcher',
    template: '%s | Obaidul Haque',
  },
  description,
  keywords: [
    'Obaidul Haque',
    'AI Engineer',
    'Researcher',
    'Computer Vision',
    'Medical Imaging',
    'Natural Language Processing',
    'Bangla NLP',
    'Biomedical Signal Processing',
    'Java Spring Boot',
    'Next.js',
    'IUBAT',
  ],
  authors: [{ name: 'Obaidul Haque', url: 'https://obaidulhaque.me' }],
  icons: { icon: '/favicon.png' },
  openGraph: shareDetails('Obaidul Haque | AI Engineer and Researcher', description, '/'),
  twitter: { card: 'summary' },
};

export const viewport: Viewport = { themeColor: '#FFFBF4' };

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profileData.name,
  url: profileData.socials.website,
  image: `${profileData.socials.website}/images/MyPicture.png`,
  jobTitle: profileData.title,
  alumniOf: { '@type': 'CollegeOrUniversity', name: profileData.university },
  address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
  sameAs: [
    profileData.socials.github,
    profileData.socials.linkedin,
    profileData.socials.scholar,
    profileData.socials.orcid,
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${bangla.variable} ${body.variable} ${pixel.variable}`}>
      <head>
        {/* Runs before the page is drawn, so a visitor who chose dark never sees a flash of light. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink-primary focus:px-4 focus:py-3 focus:text-canvas"
        >
          Skip to content
        </a>
        <LivingBackground />
        <BunnyPageFlip />
        <Navbar />
        <main id="main" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
