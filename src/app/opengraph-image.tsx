import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Capri Pizza — A Taste of Italy, Crafted for the Moment';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background:
            'radial-gradient(120% 120% at 20% 0%, #3a2c22 0%, #1a1613 60%)',
          color: '#F6F1E7',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 8,
            textTransform: 'uppercase',
            color: '#C9A24B',
          }}
        >
          Capri Pizza · Italian Restaurant · UAE
        </div>
        <div style={{ fontSize: 88, lineHeight: 1.02, marginTop: 24 }}>
          A Taste of Italy,
        </div>
        <div style={{ fontSize: 88, lineHeight: 1.02, color: '#C4342A', fontStyle: 'italic' }}>
          Crafted for the Moment.
        </div>
        <div style={{ fontSize: 26, marginTop: 32, color: 'rgba(246,241,231,0.7)' }}>
          Handmade with passion. Inspired by Italy. Made to be remembered.
        </div>
      </div>
    ),
    { ...size }
  );
}
