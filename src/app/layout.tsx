import '@fontsource-variable/nunito';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { MotionProvider } from '@/components/motion';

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
      </body>
    </html>
  );
}
