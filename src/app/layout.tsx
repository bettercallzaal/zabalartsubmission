import type { Metadata } from 'next';
import { MiniAppReady } from '@/components/MiniAppReady';

export const metadata: Metadata = {
  metadataBase: new URL('https://zabal.thezao.com'),
  title: 'ZABAL | ZABAL Gamez Season 2',
  description:
    'ZABAL is getting ready for ZABAL Gamez Season 2. Subscribe to The ZAO Newsletter for updates.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <MiniAppReady />
        {children}
      </body>
    </html>
  );
}
