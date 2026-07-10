import type { Metadata, Viewport } from 'next';
import { syne, dmMono, instrumentSerif } from './fonts';
import { site } from '@/lib/data';
import CustomCursor from '@/components/ui/CustomCursor';
import MotionProvider from '@/components/ui/MotionProvider';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.brand,
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: `${site.brand} — Viswak Sain Vuppala, Generative AI × Full Stack`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: ['/og.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-bg font-mono text-ink antialiased">
        {/* Ambient gradient mesh — lowest layer */}
        <div className="mesh" aria-hidden="true" />

        <MotionProvider>{children}</MotionProvider>

        {/* Full-page grain + CRT scanlines — above content, below cursor */}
        <div className="noise" aria-hidden="true" />
        <div className="scanlines" aria-hidden="true" />

        <CustomCursor />
      </body>
    </html>
  );
}
