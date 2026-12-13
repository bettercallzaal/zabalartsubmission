import { Metadata } from 'next';
import { ZabalDemoClient } from './ZabalDemoClient';

const demoTitle = 'ZABAL Demo - Click-through (no data persisted)';
const demoDescription =
  'Fully interactive ZABAL voting demo with mock data. No Supabase, no Farcaster auth required.';

export const metadata: Metadata = {
  title: demoTitle,
  description: demoDescription,
  alternates: { canonical: '/demo' },
  openGraph: { title: demoTitle, description: demoDescription, url: '/demo', images: ['/og'] },
  twitter: { card: 'summary_large_image', title: demoTitle, description: demoDescription, images: ['/og'] },
};

/**
 * Self-contained demo of the ZABAL rollup. Everything is mock + client-side:
 * no Supabase, no API calls, no Farcaster auth. Use to click through the
 * whole flow on a Vercel preview before the real migration is applied.
 *
 * The real surfaces are / and /spotlight.
 */
export default function ZabalDemoPage() {
  return <ZabalDemoClient />;
}
