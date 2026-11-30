import { ImageResponse } from 'next/og';

export const contentType = 'image/png';
export const size = { width: 1200, height: 800 };

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '96px',
          background: 'linear-gradient(145deg, #0a0a0a 0%, #141e27 100%)',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: '#e0ddaa', fontSize: 30, fontWeight: 700, letterSpacing: 8 }}>
          THE ZAO PRESENTS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 30, fontSize: 112, fontWeight: 900, lineHeight: 0.95, letterSpacing: -6 }}>
          <span>ZABAL</span>
          <span>Gamez</span>
        </div>
        <div style={{ display: 'flex', marginTop: 42, color: '#e0ddaa', fontSize: 44, fontWeight: 700 }}>
          Season 2 is coming
        </div>
      </div>
    ),
    { ...size },
  );
}
