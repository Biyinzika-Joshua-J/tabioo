import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import StoreProvider from '@/lib/state/StoreProvider';
import SessionWrapper from '@/providers/session-provider';

import { Toaster } from '@/components/ui/toaster';

import { FeedbackWidget } from '@/components/feedback/Widget';

import { GoogleAnalytics } from '@next/third-parties/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tabioo',
  description: 'A database schema design tool.',

  openGraph: {
    title: 'Tabioo',
    description:
      "Tabioo is a sleek, intuitive tool built to make database schema design a breeze. Whether you're a seasoned pro or just getting started, Tabioo is here to streamline your workflow and help you build robust, efficient schemas with ease.",
    url: 'https://tabioo.com',
    siteName: 'Tabioo',
    images: [
      {
        url: 'https://raw.githubusercontent.com/Biyinzika-Joshua-J/portfolio-assets/master/hero-image.png',
        width: 800,
        height: 600
      },
      {
        url: 'https://raw.githubusercontent.com/Biyinzika-Joshua-J/portfolio-assets/master/hero-image.png',
        width: 1800,
        height: 1600,
        alt: 'My custom alt'
      }
    ],
    locale: 'en_US',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} relative`}>
        <StoreProvider>
          <SessionWrapper>{children}</SessionWrapper>
        </StoreProvider>
        <Toaster />
        <FeedbackWidget />
        <GoogleAnalytics gaId="G-Q660LBPVVS" />
      </body>
    </html>
  );
}
