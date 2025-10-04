import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Next.js Railway Template',
  description: 'Production-ready Next.js template optimized for Railway deployment',
  keywords: ['Next.js', 'Railway', 'Template', 'TypeScript', 'Screaming Architecture'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Next.js Railway Template',
    description: 'Production-ready Next.js template optimized for Railway deployment',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

