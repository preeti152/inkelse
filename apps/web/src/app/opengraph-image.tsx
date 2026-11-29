import { ImageResponse } from 'next/og';
import { BRAND, CONTACT } from '@inkora/brand';

export const alt = `${BRAND.nameDisplay} — ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Social share card (WhatsApp, LinkedIn, X…) in the brand-board style. */
export default function OpengraphImage() {
  const inks = ['#0AAEEC', '#E91E63', '#FFD600', '#111111'];
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#E6E1DA',
          color: '#111111',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', flex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 92, fontWeight: 300, letterSpacing: 14 }}>{BRAND.name}</div>
            <div style={{ fontSize: 18, letterSpacing: 6, marginTop: 14, opacity: 0.7 }}>DESIGN TO PRINT, BEYOND THE SCREEN.</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 64, lineHeight: 1.08, display: 'flex', flexDirection: 'column' }}>
              <span>Design. Print.</span>
              <span>Build Brands.</span>
            </div>
            <div style={{ display: 'flex', marginTop: 34, fontSize: 22, opacity: 0.7 }}>
              {CONTACT.phone} · {CONTACT.email}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 300, background: '#111111', padding: 56, color: '#F5F2ED' }}>
          <div style={{ display: 'flex' }}>
            {inks.map((c) => (
              <div key={c} style={{ width: 28, height: 28, background: c, border: c === '#111111' ? '1px solid #555' : 'none' }} />
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 20, letterSpacing: 4, lineHeight: 1.9 }}>
            <span>BRANDING</span>
            <span>PRINTING</span>
            <span>PACKAGING</span>
            <span>GIFTING</span>
          </div>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 96,
              border: '2px solid #F5F2ED',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 54,
              fontWeight: 300,
            }}
          >
            k
          </div>
        </div>
      </div>
    ),
    size,
  );
}
