import './global.css'; 

import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: 'Rahmat Akbar — Portfolio',
  description: 'Portfolio modern dengan dark mode dan fitur feedback (Next.js + App Router).',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'Rahmat Akbar — Portfolio',
    description: 'Portfolio modern dengan dark mode dan fitur feedback.',
    url: 'https://example.com',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0c0f',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
