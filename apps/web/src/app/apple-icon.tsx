import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Home-screen icon: the k seal on matte black. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111111' }}>
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 120,
            border: '3px solid #F5F2ED',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F5F2ED',
            fontSize: 70,
            fontWeight: 300,
            fontFamily: 'sans-serif',
          }}
        >
          k
        </div>
      </div>
    ),
    size,
  );
}
