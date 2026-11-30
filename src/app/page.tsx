import type { Metadata } from 'next';
import type { CSSProperties } from 'react';

export const metadata: Metadata = {
  title: 'ZABAL Gamez Season 2 | ZABAL',
  description:
    'ZABAL Gamez brings artists, builders, and creators together to make work for The ZAO. Season 2 is coming. Subscribe to The ZAO Newsletter for updates.',
  openGraph: {
    title: 'ZABAL Gamez Season 2 | ZABAL',
    description:
      'A place for artists, builders, and creators to make work for The ZAO. Season 2 is coming.',
    url: 'https://zabal.thezao.com',
    images: ['https://zabal.thezao.com/og'],
  },
  other: {
    'fc:miniapp': JSON.stringify({
      version: '1',
      imageUrl: 'https://zabal.thezao.com/og',
      button: {
        title: 'Season 2 updates',
        action: {
          type: 'launch_miniapp',
          url: 'https://zabal.thezao.com',
          name: 'ZABAL Gamez',
          splashImageUrl: 'https://zabal.thezao.com/splash.png',
          splashBackgroundColor: '#0a0a0a',
        },
      },
    }),
  },
};

const GOLD = '#e0ddaa';
const MUTED = '#a0a0a0';
const PANEL = 'rgba(20, 30, 39, 0.72)';
const BORDER = 'rgba(224, 221, 170, 0.24)';

export default function ZabalPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        padding: '0 1.25rem 3rem',
        boxSizing: 'border-box',
        background: 'linear-gradient(145deg, #0a0a0a 0%, #141e27 100%)',
        color: '#fff',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <nav
        aria-label="Main navigation"
        style={{ maxWidth: 760, margin: '0 auto', padding: '1.15rem 0', borderBottom: `1px solid ${BORDER}` }}
      >
        <a href="#top" style={{ color: GOLD, textDecoration: 'none', fontWeight: 800, letterSpacing: '0.12em' }}>
          ZABAL
        </a>
      </nav>

      <header id="top" style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(3.5rem, 13vw, 7rem) 0 2.5rem' }}>
        <p style={{ margin: '0 0 0.75rem', color: GOLD, fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
          The ZAO presents
        </p>
        <h1 style={{ margin: 0, fontSize: 'clamp(2.8rem, 12vw, 5.8rem)', lineHeight: 0.98, letterSpacing: '-0.055em' }}>
          ZABAL<br />Gamez
        </h1>
        <p style={{ maxWidth: 570, margin: '1.5rem 0 0', color: MUTED, fontSize: 'clamp(1.05rem, 4vw, 1.25rem)', lineHeight: 1.65 }}>
          ZABAL Gamez brings artists, builders, and creators together to make work for The ZAO. It pairs workshops and open building with a place to share what you make. It is open to anyone.
        </p>
      </header>

      <section aria-labelledby="season-one" style={panelStyle}>
        <p style={eyebrowStyle}>Season 1</p>
        <h2 id="season-one" style={headingStyle}>Three months of making together.</h2>
        <p style={bodyStyle}>
          Season 1 ran from June through August 2026, moving from recorded workshops to an open build month and then live finals. See the projects, recordings, and full season recap at ZABAL Gamez.
        </p>
        <a href="https://zabalgamez.com" target="_blank" rel="noreferrer" style={textLinkStyle}>
          Explore Season 1 at zabalgamez.com
        </a>
      </section>

      <section aria-labelledby="season-two" style={{ ...panelStyle, marginTop: '1rem', borderColor: 'rgba(224, 221, 170, 0.4)' }}>
        <p style={eyebrowStyle}>Up next</p>
        <h2 id="season-two" style={headingStyle}>Season 2 is coming.</h2>
        <p style={bodyStyle}>Get updates from The ZAO, and follow Zaal on Farcaster.</p>
        <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1.5rem' }}>
          <a href="https://blog.thezao.com" target="_blank" rel="noreferrer" style={primaryLinkStyle}>
            Subscribe to The ZAO Newsletter
          </a>
          <a href="https://farcaster.xyz/zaal" target="_blank" rel="noreferrer" style={secondaryLinkStyle}>
            Follow Zaal on Farcaster
          </a>
        </div>
      </section>

      <footer style={{ maxWidth: 760, margin: '2rem auto 0', color: MUTED, fontSize: '0.85rem' }}>
        Built with The ZAO
      </footer>
    </main>
  );
}

const panelStyle: CSSProperties = {
  maxWidth: 760,
  margin: '0 auto',
  padding: 'clamp(1.25rem, 6vw, 2rem)',
  background: PANEL,
  border: `1px solid ${BORDER}`,
  borderRadius: 18,
};

const eyebrowStyle: CSSProperties = {
  margin: '0 0 0.6rem',
  color: GOLD,
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: 'clamp(1.5rem, 7vw, 2rem)',
  lineHeight: 1.2,
};

const bodyStyle: CSSProperties = {
  margin: '0.9rem 0 0',
  color: MUTED,
  fontSize: '1rem',
  lineHeight: 1.7,
};

const textLinkStyle: CSSProperties = {
  display: 'inline-block',
  marginTop: '1.25rem',
  color: GOLD,
  fontWeight: 700,
  textDecoration: 'none',
};

const primaryLinkStyle: CSSProperties = {
  display: 'block',
  padding: '1rem 1.1rem',
  borderRadius: 12,
  background: GOLD,
  color: '#111',
  fontWeight: 800,
  textAlign: 'center',
  textDecoration: 'none',
};

const secondaryLinkStyle: CSSProperties = {
  display: 'block',
  padding: '1rem 1.1rem',
  borderRadius: 12,
  border: `1px solid ${BORDER}`,
  color: '#fff',
  fontWeight: 700,
  textAlign: 'center',
  textDecoration: 'none',
};
