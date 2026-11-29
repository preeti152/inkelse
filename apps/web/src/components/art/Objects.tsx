/**
 * Inkelse brand objects — resolution-independent vector "product photography".
 *
 * Every object from the brand board, drawn as SVG in matte black and warm stone:
 * rigid gift box, business cards, notebook, letterhead, coffee cup, envelope with
 * seal, swing tag, tote and pen. Foil wordmarks use a metallic gradient; paper
 * surfaces get a fine grain. Crisp on any screen, a few KB each, and each one can
 * be animated independently. Shadows are applied by the parent (FlatLay) so
 * objects can "lift" on hover.
 */

type P = { className?: string };

const SANS = { fontFamily: 'var(--font-sans), Montserrat, system-ui, sans-serif' } as const;
const BLACK = '#161616';
const BLACK_EDGE = '#0A0A0A';
const STONE = '#ECE7E0';
const STONE_EDGE = '#CFC7BC';

/** Shared defs: foil gradient, matte sheen, paper grain. Ids are identical everywhere on purpose. */
function Defs() {
  return (
    <defs>
      <linearGradient id="ink-foil" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.45" stopColor="#D9D9D9" />
        <stop offset="0.55" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#BDBDBD" />
      </linearGradient>
      <linearGradient id="ink-sheen-dark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.09" />
        <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="1" stopColor="#000000" stopOpacity="0.25" />
      </linearGradient>
      <linearGradient id="ink-sheen-light" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
        <stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="1" stopColor="#000000" stopOpacity="0.08" />
      </linearGradient>
      <filter id="ink-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.07 0" />
      </filter>
    </defs>
  );
}

function Wordmark({ x, y, size, fill = 'url(#ink-foil)', anchor = 'middle', rotate = 0, tagline = true, lines = 1 }: {
  x: number; y: number; size: number; fill?: string; anchor?: 'start' | 'middle'; rotate?: number; tagline?: boolean;
  /** 2 = break the tagline over two lines (for narrow objects, as on the brand board). */
  lines?: 1 | 2;
}) {
  const tag = { fontSize: size * 0.19, fontWeight: 500, letterSpacing: size * 0.06, textAnchor: anchor, fill, opacity: 0.85 } as const;
  const tag2 = { ...tag, fontSize: size * 0.2, letterSpacing: size * 0.05 } as const;
  return (
    <g transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined} style={SANS}>
      <text x={x} y={y} fontSize={size} fontWeight={300} letterSpacing={size * 0.14} textAnchor={anchor} fill={fill}>
        inkelse
      </text>
      {tagline && lines === 1 && (
        <text x={x} y={y + size * 0.62} {...tag}>
          DESIGN TO PRINT, BEYOND THE SCREEN.
        </text>
      )}
      {tagline && lines === 2 && (
        <>
          <text x={x} y={y + size * 0.6} {...tag2}>
            DESIGN TO PRINT,
          </text>
          <text x={x} y={y + size * 0.88} {...tag2}>
            BEYOND THE SCREEN.
          </text>
        </>
      )}
    </g>
  );
}

function Seal({ cx, cy, r, stroke }: { cx: number; cy: number; r: number; stroke: string }) {
  const s = r / 29.5;
  return (
    <g transform={`translate(${cx - 32 * s} ${cy - 32 * s}) scale(${s})`} fill="none" stroke={stroke} strokeLinecap="round">
      <circle cx="32" cy="32" r="29.5" strokeWidth="1.6" />
      <path d="M26 17.5V46.5M40 28L26.5 38.5M31.5 34.5L40.5 46.5" strokeWidth="2.2" />
    </g>
  );
}

export function GiftBoxArt({ className }: P) {
  return (
    <svg viewBox="0 0 420 320" className={className} aria-hidden="true">
      <Defs />
      {/* depth edges */}
      <path d="M24 30 H396 V278 L404 288 H32 L24 278 Z" fill={BLACK_EDGE} />
      <rect x="14" y="14" width="382" height="266" rx="3" fill={BLACK} />
      <rect x="14" y="14" width="382" height="266" rx="3" fill="url(#ink-sheen-dark)" />
      <rect x="14" y="14" width="382" height="266" rx="3" filter="url(#ink-grain)" />
      <Wordmark x={205} y={150} size={46} rotate={-2} />
      <Seal cx={352} cy={240} r={20} stroke="#E8E8E8" />
    </svg>
  );
}

export function BusinessCardsArt({ className }: P) {
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true">
      <Defs />
      <g transform="rotate(-8 160 110)">
        <rect x="52" y="40" width="216" height="124" rx="4" fill={STONE_EDGE} />
        <rect x="48" y="36" width="216" height="124" rx="4" fill={STONE} />
        <rect x="48" y="36" width="216" height="124" rx="4" fill="url(#ink-sheen-light)" />
        <text x="66" y="128" fontSize="9" letterSpacing="1" fill="#2A2A2A" style={SANS}>+91 88825 22790</text>
        <text x="66" y="142" fontSize="9" letterSpacing="1" fill="#2A2A2A" style={SANS}>info@inkelse.com</text>
      </g>
      <g transform="rotate(4 160 120)">
        <rect x="64" y="64" width="216" height="124" rx="4" fill={BLACK_EDGE} />
        <rect x="60" y="60" width="216" height="124" rx="4" fill={BLACK} />
        <rect x="60" y="60" width="216" height="124" rx="4" fill="url(#ink-sheen-dark)" />
        <Wordmark x={84} y={112} size={24} anchor="start" />
        <Seal cx={252} cy={162} r={10} stroke="#E8E8E8" />
      </g>
    </svg>
  );
}

export function NotebookArt({ className }: P) {
  return (
    <svg viewBox="0 0 300 410" className={className} aria-hidden="true">
      <Defs />
      <rect x="18" y="16" width="270" height="380" rx="4" fill={STONE_EDGE} />
      <rect x="12" y="10" width="270" height="380" rx="4" fill={STONE} />
      <rect x="12" y="10" width="270" height="380" rx="4" fill="url(#ink-sheen-light)" />
      <rect x="12" y="10" width="270" height="380" rx="4" filter="url(#ink-grain)" />
      <rect x="12" y="10" width="10" height="380" fill="#000" opacity="0.05" />
      {/* oversized k */}
      <path d="M92 150V372M196 228L94 312M128 284L200 372" stroke="#000" strokeOpacity="0.06" strokeWidth="26" strokeLinecap="square" fill="none" />
      <Wordmark x={150} y={92} size={34} fill="#1A1A1A" rotate={-2} />
      <Seal cx={238} cy={350} r={15} stroke="#1A1A1A" />
    </svg>
  );
}

export function LetterheadArt({ className }: P) {
  return (
    <svg viewBox="0 0 300 410" className={className} aria-hidden="true">
      <Defs />
      <rect x="10" y="10" width="280" height="390" rx="2" fill="#F6F3EE" />
      <rect x="10" y="10" width="280" height="390" rx="2" filter="url(#ink-grain)" />
      <Wordmark x={36} y={60} size={22} fill="#1A1A1A" anchor="start" />
      {[110, 124, 138, 152, 166, 194, 208, 222, 236].map((y, i) => (
        <rect key={y} x="36" y={y} width={i % 4 === 3 ? 140 : 228} height="3" rx="1.5" fill="#1A1A1A" opacity="0.12" />
      ))}
      <rect x="36" y="300" width="70" height="3" rx="1.5" fill="#1A1A1A" opacity="0.5" />
      <rect x="10" y="384" width="280" height="16" fill="#111" />
    </svg>
  );
}

export function CupArt({ className }: P) {
  return (
    <svg viewBox="0 0 240 320" className={className} aria-hidden="true">
      <Defs />
      {/* body */}
      <path d="M40 70 L200 70 L178 296 Q120 312 62 296 Z" fill={BLACK} />
      <path d="M40 70 L200 70 L178 296 Q120 312 62 296 Z" fill="url(#ink-sheen-dark)" />
      <path d="M150 70 L200 70 L178 296 Q160 301 140 303 Z" fill="#000" opacity="0.25" />
      {/* lid */}
      <ellipse cx="120" cy="66" rx="88" ry="20" fill="#0E0E0E" />
      <path d="M32 62 Q32 34 60 30 H180 Q208 34 208 62" fill="#1C1C1C" />
      <ellipse cx="120" cy="34" rx="62" ry="12" fill="#232323" />
      <ellipse cx="146" cy="32" rx="10" ry="3" fill="#0A0A0A" />
      <Seal cx={120} cy={150} r={22} stroke="#E8E8E8" />
      <Wordmark x={120} y={210} size={22} lines={2} />
    </svg>
  );
}

export function EnvelopeArt({ className }: P) {
  return (
    <svg viewBox="0 0 380 260" className={className} aria-hidden="true">
      <Defs />
      <rect x="18" y="22" width="346" height="222" rx="3" fill={BLACK_EDGE} />
      <rect x="12" y="16" width="346" height="222" rx="3" fill={BLACK} />
      <rect x="12" y="16" width="346" height="222" rx="3" fill="url(#ink-sheen-dark)" />
      <path d="M12 16 L185 140 L358 16" fill="none" stroke="#000" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M12 238 L150 120 M358 238 L220 120" fill="none" stroke="#000" strokeOpacity="0.45" strokeWidth="1.2" />
      {/* wax-style seal sticker */}
      <circle cx="185" cy="140" r="30" fill="#D6CFC5" />
      <circle cx="185" cy="140" r="30" fill="url(#ink-sheen-light)" />
      <Seal cx={185} cy={140} r={18} stroke="#2A2A2A" />
    </svg>
  );
}

export function SwingTagArt({ className }: P) {
  return (
    <svg viewBox="0 0 220 360" className={className} aria-hidden="true">
      <Defs />
      <path d="M110 70 C 80 20, 150 0, 170 30 S 160 90, 200 60" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="40" y="62" width="150" height="270" rx="10" fill={STONE_EDGE} transform="translate(5 5)" />
      <rect x="40" y="62" width="150" height="270" rx="10" fill={STONE} />
      <rect x="40" y="62" width="150" height="270" rx="10" fill="url(#ink-sheen-light)" />
      <circle cx="115" cy="88" r="7" fill="#BFB6AB" />
      <circle cx="115" cy="88" r="4" fill="#E6E1DA" />
      <Seal cx={115} cy={170} r={18} stroke="#1A1A1A" />
      <Wordmark x={115} y={236} size={22} fill="#1A1A1A" lines={2} />
    </svg>
  );
}

export function ToteArt({ className }: P) {
  return (
    <svg viewBox="0 0 380 460" className={className} aria-hidden="true">
      <Defs />
      <path d="M118 120 C 118 30, 262 30, 262 120" fill="none" stroke="#0C0C0C" strokeWidth="16" strokeLinecap="round" />
      <rect x="30" y="110" width="320" height="330" rx="4" fill={BLACK} />
      <rect x="30" y="110" width="320" height="330" rx="4" fill="url(#ink-sheen-dark)" />
      <rect x="30" y="110" width="320" height="330" rx="4" filter="url(#ink-grain)" />
      <rect x="30" y="110" width="320" height="22" fill="#000" opacity="0.35" />
      <Wordmark x={190} y={300} size={50} rotate={-3} lines={2} />
    </svg>
  );
}

export function PenArt({ className }: P) {
  return (
    <svg viewBox="0 0 40 380" className={className} aria-hidden="true">
      <rect x="12" y="20" width="16" height="320" rx="8" fill={BLACK} />
      <rect x="12" y="20" width="6" height="320" rx="3" fill="#FFFFFF" opacity="0.08" />
      <rect x="24" y="30" width="4" height="110" rx="2" fill="#2B2B2B" />
      <path d="M12 336 L20 372 L28 336 Z" fill="#0A0A0A" />
    </svg>
  );
}

export function StandeeArt({ className }: P) {
  return (
    <svg viewBox="0 0 220 420" className={className} aria-hidden="true">
      <Defs />
      <rect x="34" y="392" width="152" height="16" rx="3" fill="#0A0A0A" />
      <rect x="44" y="16" width="132" height="378" rx="3" fill={BLACK_EDGE} transform="translate(6 4)" />
      <rect x="44" y="16" width="132" height="378" rx="3" fill={BLACK} />
      <rect x="44" y="16" width="132" height="378" rx="3" fill="url(#ink-sheen-dark)" />
      <Seal cx={110} cy={110} r={26} stroke="#E8E8E8" />
      <Wordmark x={110} y={206} size={24} lines={2} />
      <rect x="70" y="300" width="80" height="22" rx="11" fill="none" stroke="#E8E8E8" strokeWidth="1.2" />
      <text x="110" y="315" fontSize="8" letterSpacing="2" textAnchor="middle" fill="#E8E8E8" style={SANS}>WELCOME</text>
    </svg>
  );
}

/** Registry so scenes and service tiles can reference objects by key. */
export const ART = {
  box: GiftBoxArt,
  cards: BusinessCardsArt,
  notebook: NotebookArt,
  letterhead: LetterheadArt,
  cup: CupArt,
  envelope: EnvelopeArt,
  tag: SwingTagArt,
  tote: ToteArt,
  pen: PenArt,
  standee: StandeeArt,
} as const;

export type ArtKey = keyof typeof ART;

/** Height ÷ width of each object's viewBox — lets tiles size tall objects sensibly. */
export const ART_RATIO: Record<ArtKey, number> = {
  box: 320 / 420,
  cards: 220 / 320,
  notebook: 410 / 300,
  letterhead: 410 / 300,
  cup: 320 / 240,
  envelope: 260 / 380,
  tag: 360 / 220,
  tote: 460 / 380,
  pen: 380 / 40,
  standee: 420 / 220,
};
