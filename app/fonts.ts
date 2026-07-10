import localFont from 'next/font/local';

// Self-hosted (woff2 committed to the repo) instead of next/font/google:
// identical fonts + display:swap, but builds are deterministic — no network
// fetch to Google Fonts at build time, which occasionally flakes on CI/Vercel.
//
// NOTE: Syne's heaviest available weight is 800 (the family has no 900).
// The hero uses 800 everywhere the brief says "Syne 900".

export const syne = localFont({
  src: './fonts/syne-latin-wght-normal.woff2',
  weight: '400 800',
  display: 'swap',
  variable: '--font-syne',
});

export const dmMono = localFont({
  src: [
    { path: './fonts/dm-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dm-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-dm-mono',
});

export const instrumentSerif = localFont({
  src: [
    { path: './fonts/instrument-serif-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-instrument',
});
