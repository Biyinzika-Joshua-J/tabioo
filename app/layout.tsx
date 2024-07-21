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
  description: 'A schema generation tool for non relational databases.'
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
