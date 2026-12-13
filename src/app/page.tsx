import type { Metadata } from 'next';

const title = 'ZABAL | ZABAL Gamez Season 2';
const description =
  'ZABAL is getting ready for ZABAL Gamez Season 2. Subscribe to The ZAO Newsletter for updates.';
const miniappEmbed = JSON.stringify({
  version: '1',
  imageUrl: 'https://zabal.thezao.com/og',
  button: {
    title: 'Explore ZABAL',
    action: {
      type: 'launch_miniapp',
      url: 'https://zabal.thezao.com',
      name: 'ZABAL',
      splashImageUrl: 'https://zabal.thezao.com/splash.png',
      splashBackgroundColor: '#0a0a0a',
    },
  },
});

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: 'https://zabal.thezao.com',
    images: ['https://zabal.thezao.com/og'],
  },
  other: {
    'fc:miniapp': miniappEmbed,
    'fc:frame': miniappEmbed,
  },
};

const panelStyle = {
  background: 'rgba(20, 30, 39, 0.6)',
  border: '1px solid rgba(224, 221, 170, 0.2)',
  borderRadius: 16,
  padding: '1.5rem',
} as const;

const linkStyle = {
  display: 'inline-flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: 48,
  padding: '0.75rem 1rem',
  borderRadius: 999,
  background: '#e0ddaa',
  color: '#0a0a0a',
  fontWeight: 700,
  textDecoration: 'none',
} as const;

export default function ZabalPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        boxSizing: 'border-box',
        padding: '1.5rem 1rem 3rem',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #141e27 100%)',
        color: '#fff',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, sans-serif',
      }}
    >
      <div style={{ width: '100%', maxWidth: 760, margin: '0 auto' }}>
        <header style={{ padding: '3rem 0 2rem', textAlign: 'center' }}>
          <p style={{ margin: '0 0 0.5rem', color: '#e0ddaa', letterSpacing: '0.18em', fontSize: '0.8rem' }}>
            THE ZAO PRESENTS
          </p>
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(2.8rem, 14vw, 5.5rem)',
              lineHeight: 1,
              fontWeight: 900,
              letterSpacing: '0.06em',
              background: 'linear-gradient(135deg, #ffffff 0%, #e0ddaa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            ZABAL
          </h1>
          <p style={{ margin: '1rem auto 0', maxWidth: 520, color: '#c1c1c1', fontSize: '1.05rem', lineHeight: 1.6 }}>
            ZABAL Gamez is a free build-a-thon with The ZAO, bringing people together to learn through workshops and build for the ZAO ecosystem. Season 1 moved from workshops to an open build and live finals.
          </p>
        </header>

        <section style={{ ...panelStyle, marginBottom: '1rem' }}>
          <h2 style={{ margin: '0 0 0.5rem', color: '#e0ddaa', fontSize: '1.25rem' }}>Season 1 recap</h2>
          <p style={{ margin: '0 0 1rem', color: '#c1c1c1', lineHeight: 1.6 }}>
            Season 1 brought together workshops, community projects, and finals. Explore the full recap, projects, and recordings on the ZABAL Gamez site.
          </p>
          <a href="https://zabalgamez.com" target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, background: 'transparent', color: '#e0ddaa', border: '1px solid rgba(224, 221, 170, 0.5)' }}>
            Explore ZABAL Gamez
          </a>
        </section>

        <section style={{ ...panelStyle, textAlign: 'center' }}>
          <h2 style={{ margin: '0 0 0.5rem', color: '#e0ddaa', fontSize: '1.5rem' }}>Season 2 is coming</h2>
          <p style={{ margin: '0 0 1.25rem', color: '#c1c1c1', lineHeight: 1.6 }}>
            Subscribe to The ZAO Newsletter for updates as Season 2 takes shape.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a href="https://blog.thezao.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
              Subscribe to The ZAO Newsletter
            </a>
            <a href="https://farcaster.xyz/bettercallzaal" target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, background: 'transparent', color: '#e0ddaa', border: '1px solid rgba(224, 221, 170, 0.5)' }}>
              Follow on Farcaster
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
