/**
 * BoardScene — the brand-board flat-lay, redrawn as one high-fidelity vector
 * illustration (same objects and arrangement as the board photograph: gift box,
 * tote, business cards, notebook, pen, coffee cup, swing tag, envelope).
 *
 * Single SVG → consistent light and shadow across every object, and it is
 * pin-sharp at any size (the source photo is only ~1.2k px, which is why it
 * looked soft on large screens). Hotspot positions are exported in % of the scene.
 */

const SANS = { fontFamily: 'var(--font-sans), Montserrat, system-ui, sans-serif' } as const;

/** Object centres in % of the 1200×1200 scene — used for interactive hotspots. */
export const BOARD_SPOTS = {
  box: { x: 39.2, y: 20.8 },
  tote: { x: 84.8, y: 27.5 },
  cards: { x: 13.3, y: 39.8 },
  notebook: { x: 36.7, y: 64.2 },
  cup: { x: 66.7, y: 68.5 },
  tag: { x: 78.5, y: 85.2 },
  envelope: { x: 22.7, y: 92.7 },
} as const;

function Wordmark({ y = 0, size, fill, lines = 2, anchor = 'middle', x = 0 }: {
  y?: number; size: number; fill: string; lines?: 1 | 2; anchor?: 'middle' | 'start'; x?: number;
}) {
  return (
    <g style={SANS}>
      <text x={x} y={y} fontSize={size} fontWeight={300} letterSpacing={size * 0.13} textAnchor={anchor} fill={fill}>
        inkelse
      </text>
      {lines === 2 ? (
        <>
          <text x={x} y={y + size * 0.46} fontSize={size * 0.17} fontWeight={500} letterSpacing={size * 0.06} textAnchor={anchor} fill={fill} opacity={0.82}>
            DESIGN TO PRINT,
          </text>
          <text x={x} y={y + size * 0.7} fontSize={size * 0.17} fontWeight={500} letterSpacing={size * 0.06} textAnchor={anchor} fill={fill} opacity={0.82}>
            BEYOND THE SCREEN.
          </text>
        </>
      ) : (
        <text x={x} y={y + size * 0.5} fontSize={size * 0.16} fontWeight={500} letterSpacing={size * 0.05} textAnchor={anchor} fill={fill} opacity={0.82}>
          DESIGN TO PRINT, BEYOND THE SCREEN.
        </text>
      )}
    </g>
  );
}

function Seal({ cx, cy, r, stroke, w = 1.6 }: { cx: number; cy: number; r: number; stroke: string; w?: number }) {
  const s = r / 29.5;
  return (
    <g transform={`translate(${cx - 32 * s} ${cy - 32 * s}) scale(${s})`} fill="none" stroke={stroke} strokeLinecap="round">
      <circle cx="32" cy="32" r="29.5" strokeWidth={w} />
      <path d="M26 17.5V46.5M40 28L26.5 38.5M31.5 34.5L40.5 46.5" strokeWidth={w * 1.4} />
    </g>
  );
}

export function BoardScene({ className }: { className?: string }) {
  const FOIL = 'url(#bs-foil)';
  return (
    <svg viewBox="0 0 1200 1200" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        {/* Table: warm stone with studio light from the top-left */}
        <radialGradient id="bs-table" cx="22%" cy="12%" r="95%">
          <stop offset="0" stopColor="#F2EEE8" />
          <stop offset="0.55" stopColor="#E3DDD5" />
          <stop offset="1" stopColor="#D2CBC1" />
        </radialGradient>
        <linearGradient id="bs-matte" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#262626" />
          <stop offset="0.45" stopColor="#171717" />
          <stop offset="1" stopColor="#0E0E0E" />
        </linearGradient>
        <linearGradient id="bs-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0C0C0C" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id="bs-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F1EC" />
          <stop offset="0.6" stopColor="#E9E4DC" />
          <stop offset="1" stopColor="#DCD5CB" />
        </linearGradient>
        <linearGradient id="bs-foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.42" stopColor="#D4D4D4" />
          <stop offset="0.52" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#B5B5B5" />
        </linearGradient>
        <linearGradient id="bs-cup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0C0C0C" />
          <stop offset="0.35" stopColor="#262626" />
          <stop offset="0.7" stopColor="#141414" />
          <stop offset="1" stopColor="#070707" />
        </linearGradient>
        <linearGradient id="bs-tote" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#1C1C1C" />
          <stop offset="0.5" stopColor="#131313" />
          <stop offset="1" stopColor="#0A0A0A" />
        </linearGradient>
        <filter id="bs-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="10" dy="22" stdDeviation="18" floodColor="#000" floodOpacity="0.32" />
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.22" />
        </filter>
        <filter id="bs-shadow-sm" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="6" dy="12" stdDeviation="9" floodColor="#000" floodOpacity="0.3" />
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.2" />
        </filter>
        <filter id="bs-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0" />
        </filter>
      </defs>

      {/* Table */}
      <rect width="1200" height="1200" fill="url(#bs-table)" />
      <rect width="1200" height="1200" filter="url(#bs-grain)" />

      {/* ── Tote (top-right, bleeding off the edge) ─────────── */}
      <g transform="translate(1018 330) rotate(20) scale(0.9)" filter="url(#bs-shadow)">
        <path d="M-120 -330 C -120 -470, 140 -470, 140 -330" fill="none" stroke="#0B0B0B" strokeWidth="26" strokeLinecap="round" />
        <rect x="-250" y="-330" width="500" height="660" rx="6" fill="url(#bs-tote)" />
        <rect x="-250" y="-330" width="500" height="34" fill="#000" opacity="0.35" />
        <rect x="-250" y="-330" width="500" height="660" rx="6" filter="url(#bs-grain)" />
        <g transform="translate(-10 20)">
          <Wordmark size={86} fill={FOIL} />
        </g>
      </g>

      {/* ── Rigid gift box ──────────────────────────────────── */}
      <g transform="translate(470 250) rotate(15) scale(0.86)" filter="url(#bs-shadow)">
        <rect x="-322" y="150" width="644" height="82" rx="3" fill="url(#bs-side)" />
        <rect x="-322" y="-170" width="644" height="330" rx="4" fill="url(#bs-matte)" />
        <rect x="-322" y="-170" width="644" height="330" rx="4" filter="url(#bs-grain)" />
        <line x1="-318" y1="158" x2="318" y2="158" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="2" />
        <g transform="translate(-30 -30)">
          <Wordmark size={66} fill={FOIL} />
        </g>
        <Seal cx={262} cy={112} r={24} stroke="#E8E8E8" />
      </g>

      {/* ── Business cards (stack) ──────────────────────────── */}
      <g transform="translate(160 478) rotate(15) scale(0.82)" filter="url(#bs-shadow-sm)">
        <rect x="-150" y="-88" width="300" height="186" rx="7" fill="#070707" />
        <rect x="-150" y="-98" width="300" height="180" rx="7" fill="url(#bs-matte)" />
        <line x1="-146" y1="84" x2="146" y2="84" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1.5" />
        <Wordmark x={-112} y={-24} size={38} fill={FOIL} anchor="start" />
        <Seal cx={110} cy={48} r={14} stroke="#E8E8E8" w={1.8} />
      </g>

      {/* ── Notebook ────────────────────────────────────────── */}
      <g transform="translate(440 770) rotate(12) scale(0.8)" filter="url(#bs-shadow)">
        <rect x="-252" y="-336" width="520" height="690" rx="5" fill="#CFC7BC" />
        <rect x="-260" y="-345" width="520" height="690" rx="5" fill="url(#bs-stone)" />
        <rect x="-260" y="-345" width="520" height="690" rx="5" filter="url(#bs-grain)" />
        <rect x="-260" y="-345" width="14" height="690" fill="#000" opacity="0.05" />
        <path d="M-150 -90V300M70 40L-148 200M-80 150L80 300" stroke="#000" strokeOpacity="0.055" strokeWidth="58" strokeLinecap="square" fill="none" />
        <Wordmark y={-215} size={60} fill="#151515" />
        <Seal cx={178} cy={282} r={24} stroke="#1A1A1A" />
      </g>

      {/* ── Pen ─────────────────────────────────────────────── */}
      <g transform="translate(140 826) rotate(22) scale(0.95)" filter="url(#bs-shadow-sm)">
        <rect x="-10" y="-175" width="20" height="340" rx="10" fill="#121212" />
        <rect x="-8" y="-170" width="6" height="330" rx="3" fill="#FFFFFF" opacity="0.08" />
        <rect x="6" y="-160" width="5" height="120" rx="2.5" fill="#2A2A2A" />
        <path d="M-10 160 L0 205 L10 160 Z" fill="#0A0A0A" />
      </g>

      {/* ── Coffee cup ──────────────────────────────────────── */}
      <g transform="translate(800 822) rotate(12) scale(0.86)" filter="url(#bs-shadow)">
        <path d="M-122 -96 L122 -96 L100 168 Q 0 190 -100 168 Z" fill="url(#bs-cup)" />
        <ellipse cx="0" cy="-100" rx="132" ry="34" fill="#0B0B0B" />
        <path d="M-136 -108 Q -136 -150 -100 -156 H100 Q 136 -150 136 -108" fill="#1E1E1E" />
        <ellipse cx="0" cy="-152" rx="104" ry="22" fill="#262626" />
        <ellipse cx="40" cy="-154" rx="16" ry="5" fill="#0A0A0A" />
        <Seal cx={0} cy={-6} r={36} stroke="#E8E8E8" w={1.7} />
        <Wordmark y={78} size={40} fill={FOIL} />
      </g>

      {/* ── Swing tag + string ──────────────────────────────── */}
      <g transform="translate(942 1022) rotate(12) scale(0.86)" filter="url(#bs-shadow-sm)">
        <path d="M0 -128 C -30 -230, 80 -280, 120 -220 S 150 -120, 210 -150" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />
        <rect x="-112" y="-164" width="224" height="330" rx="10" fill="url(#bs-stone)" />
        <circle cx="0" cy="-128" r="10" fill="#BFB6AB" />
        <circle cx="0" cy="-128" r="5.5" fill="#E6E1DA" />
        <Seal cx={0} cy={-42} r={24} stroke="#1A1A1A" />
        <Wordmark y={58} size={34} fill="#151515" />
      </g>

      {/* ── Envelope with seal (bottom-left, bleeding off) ──── */}
      <g transform="translate(272 1112) rotate(10) scale(0.9)" filter="url(#bs-shadow)">
        <rect x="-235" y="-148" width="470" height="296" rx="4" fill="url(#bs-matte)" />
        <path d="M-235 -148 L0 22 L235 -148" fill="none" stroke="#000" strokeOpacity="0.65" strokeWidth="2.5" />
        <path d="M-235 148 L-60 -8 M235 148 L60 -8" stroke="#000" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="0" cy="22" r="42" fill="#D9D2C8" />
        <circle cx="0" cy="22" r="42" fill="#FFFFFF" opacity="0.15" />
        <Seal cx={0} cy={22} r={24} stroke="#2A2A2A" w={2} />
      </g>
    </svg>
  );
}
