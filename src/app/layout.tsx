import type { Metadata, Viewport } from 'next';
import { Kumar_One, Outfit, Pinyon_Script } from 'next/font/google';
import Script from 'next/script';
import { SITE_URL } from '@/data/portfolio';
import './globals.css';

const kumarOne = Kumar_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-kumar',
  display: 'swap',
});

const outfit = Outfit({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const pinyonScript = Pinyon_Script({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pinyon',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#b3195f',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Monic Arindra Portfolio — Physics Student, Content Creator & Speaker',
  description:
    'Personal portfolio of Monic Arindra Darmayanti, Physics student at ITS Surabaya, content creator (1.2M+ Instagram reach, 1.3M+ TikTok reach), and speaker.',
  keywords: [
    'Monic Arindra',
    'Monic Arindra Darmayanti',
    'Portfolio',
    'ITS Surabaya',
    'Fisika ITS',
    'Content Creator',
    'Social Media Designer',
    'Speaker',
    'BRIN Research Intern',
    'Media Kit',
  ],
  authors: [{ name: 'Monic Arindra Darmayanti', url: SITE_URL }],
  creator: 'Monic Arindra Darmayanti',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'Monic Arindra Portfolio',
    description:
      'Physics student at ITS Surabaya, content creator, and speaker. Explore feeds, reels, speaking sessions, and research.',
    siteName: 'Monic Arindra Portfolio',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    images: [
      {
        url: `${SITE_URL}assets/images/monic.webp`,
        width: 860,
        height: 1080,
        alt: 'Monic Arindra Darmayanti',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Monic Arindra Portfolio',
    description:
      'Physics student at ITS Surabaya, content creator, and speaker.',
    images: [`${SITE_URL}assets/images/monic.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Monic Arindra Darmayanti',
  alternateName: 'Monic',
  url: SITE_URL,
  image: `${SITE_URL}assets/images/monic.webp`,
  email: 'mailto:arindramonic@gmail.com',
  jobTitle: 'Physics Student, Content Creator & Speaker',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Institut Teknologi Sepuluh Nopember (ITS)',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Surabaya',
    addressCountry: 'ID',
  },
  sameAs: [
    'https://www.instagram.com/monicarindra_/',
    'https://www.tiktok.com/@namakumonic',
    'https://www.linkedin.com/in/monicarindra',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-l="en"
      className={`${kumarOne.variable} ${outfit.variable} ${pinyonScript.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Script id="init-lang" strategy="beforeInteractive">
          {`try{var l=localStorage.getItem('monic-lang');if(l==='id'||l==='en'){document.documentElement.dataset.l=document.documentElement.lang=l}}catch(e){}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
