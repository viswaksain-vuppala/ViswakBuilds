import type { Metadata, Viewport } from 'next';
import { syne, dmMono } from './fonts';
import { site } from '@/lib/data';
import CustomCursor from '@/components/ui/CustomCursor';
import './globals.css';

const socialImage = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: site.name + ' — Generative AI and full-stack development',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.brand,
    type: 'website',
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmMono.variable}`}>
      <body className="bg-bg font-mono text-ink antialiased">
        {/* Ambient gradient mesh — lowest layer */}
        <div className="mesh" aria-hidden="true" />

        {children}

        <div className="noise" aria-hidden="true" />

        <CustomCursor />
      </body>
    </html>
  );
}
