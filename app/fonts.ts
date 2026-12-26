import localFont from 'next/font/local';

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
