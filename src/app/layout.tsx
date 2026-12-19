import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/nunito';

import './globals.css';
import type { ReactNode } from 'react';

import { HydrationMark } from '@/components/HydrationMark';
import { MotionProvider } from '@/components/motion';
import { ParentAutoLock } from '@/features/parent/unlock';

export const metadata: Metadata = {
  title: 'Užduotėlės',
  description: 'Matematikos užduotėlės 5–7 m. vaikams',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#fff8ec',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="lt">
      <body>
        <MotionProvider>{children}</MotionProvider>
        <HydrationMark />
        <ParentAutoLock />
      </body>
    </html>
  );
}
