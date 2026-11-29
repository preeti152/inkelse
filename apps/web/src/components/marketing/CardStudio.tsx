'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Check, MessageCircle, Repeat, Hand } from 'lucide-react';
import { BRAND, CONTACT, getWhatsAppUrl } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { Reveal, SectionHeading } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

const FINISHES = [
  { id: 'black', name: 'Matte black', face: '#151515', ink: '#EDE9E3', sub: 'rgba(237,233,227,0.65)' },
  { id: 'stone', name: 'Stone', face: '#DDD6CC', ink: '#141414', sub: 'rgba(20,20,20,0.6)' },
  { id: 'ivory', name: 'Ivory', face: '#F4F0E9', ink: '#141414', sub: 'rgba(20,20,20,0.6)' },
  { id: 'kraft', name: 'Kraft', face: '#B98E62', ink: '#1A1410', sub: 'rgba(26,20,16,0.65)' },
  { id: 'forest', name: 'Forest green', face: '#22362C', ink: '#EDE9E3', sub: 'rgba(237,233,227,0.65)' },
  { id: 'navy', name: 'Midnight navy', face: '#1B2436', ink: '#EDE9E3', sub: 'rgba(237,233,227,0.65)' },
  { id: 'oxblood', name: 'Oxblood', face: '#4A1D24', ink: '#EDE9E3', sub: 'rgba(237,233,227,0.65)' },
] as const;

const FOILS = [
  { id: 'silver', name: 'Silver', sheen: 'linear-gradient(110deg,#ffffff,#bdbdbd 45%,#ffffff 55%,#a9a9a9)', color: '#E6E6E6' },
  { id: 'gold', name: 'Gold', sheen: 'linear-gradient(110deg,#f7e3a8,#c79a3e 45%,#f7e3a8 55%,#b4852e)', color: '#D8B46A' },
  { id: 'copper', name: 'Copper', sheen: 'linear-gradient(110deg,#f2c4a6,#b06a40 45%,#f2c4a6 55%,#9a5532)', color: '#C7825A' },
  { id: 'none', name: 'Tone-on-tone', sheen: '', color: '' },
] as const;

const LAYOUTS = [
  { id: 'classic', name: 'Classic' },
  { id: 'centred', name: 'Centred' },
  { id: 'minimal', name: 'Minimal' },
] as const;

const EDGES = [
  { id: 'none', name: 'Natural', color: null },
  { id: 'cyan', name: 'Cyan', color: '#0AAEEC' },
  { id: 'magenta', name: 'Magenta', color: '#E91E63' },
  { id: 'yellow', name: 'Yellow', color: '#FFD600' },
] as const;

const DETAILS = ['Monogram seal', 'Rounded corners'] as const;
const QUANTITIES = ['100', '250', '500', '1000+'];

/**
 * Card Studio — design a business card in 3D. Type your name and title, pick a
 * finish, a painted edge (CMYK) and details; drag to turn it, flip to see the
 * back. "Get a quote" sends the exact design to WhatsApp.
 */
export function CardStudio() {
  const reduce = useReducedMotion();
  const [name, setName] = useState('Your Name');
  const [title, setTitle] = useState('Founder');
  const [finishId, setFinishId] = useState<string>('black');
  const [edgeId, setEdgeId] = useState<string>('magenta');
  const [details, setDetails] = useState<string[]>(['Monogram seal']);
  const [foilId, setFoilId] = useState<string>('silver');
  const [layoutId, setLayoutId] = useState<string>('classic');
  const [qty, setQty] = useState('250');
  const [flipped, setFlipped] = useState(false);

  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
  const edge = EDGES.find((e) => e.id === edgeId) ?? EDGES[0];
  const foil = FOILS.find((f) => f.id === foilId) ?? FOILS[0];
  const layout = LAYOUTS.find((l) => l.id === layoutId) ?? LAYOUTS[0];
  const accent = foil.color || finish.ink;
  const foilText: React.CSSProperties | undefined = foil.sheen
    ? { backgroundImage: foil.sheen, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }
    : undefined;
  const has = (d: string) => details.includes(d);
  const toggle = (d: string) => setDetails((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]));

  // Rotation: drag + idle sway + flip
  const rotY = useMotionValue(-18);
  const rotX = useMotionValue(14);
  const sy = useSpring(rotY, { stiffness: 70, damping: 16 });
  const sx = useSpring(rotX, { stiffness: 70, damping: 16 });
  const transform = useTransform([sx, sy], ([x, y]) => `rotateX(${x}deg) rotateY(${y}deg)`);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    rotY.set(flipped ? 180 - 18 : -18);
  }, [flipped, rotY]);

  useEffect(() => {
    if (reduce || dragging) return;
    let raf = 0;
    const start = performance.now();
    const base = rotX.get();
    const tick = (t: number) => {
      rotX.set(base + Math.sin((t - start) / 1400) * 4);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, dragging, rotX]);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    drag.current = { x: e.clientX, y: e.clientY };
    rotY.set(rotY.get() + dx * 0.5);
    rotX.set(Math.max(-40, Math.min(40, rotX.get() - dy * 0.35)));
  };
  const onUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const W = 340;
  const H = 194;
  const T = 7; // thickness
  const radius = has('Rounded corners') ? 14 : 3;
  const edgeColor = edge.color ?? finish.face;

  const message =
    `Hi Inkelse! I designed a business card in your Card Studio:\n` +
    `• Name / title: ${name} — ${title}\n` +
    `• Finish: ${finish.name}\n` +
    `• Painted edge: ${edge.name}\n` +
    `• Foil: ${foil.name} · Layout: ${layout.name}\n` +
    `• Details: ${details.length ? details.join(', ') : 'None'}\n` +
    `• Quantity: ${qty}\n` +
    `Could you share a quote?`;

  const faceStyle = (t: string, bg: string): React.CSSProperties => ({
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: W,
    height: H,
    marginLeft: -W / 2,
    marginTop: -H / 2,
    borderRadius: radius,
    background: bg,
    transform: t,
    backfaceVisibility: 'hidden',
  });
  const edgeStyle = (w: number, h: number, t: string): React.CSSProperties => ({
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: w,
    height: h,
    marginLeft: -w / 2,
    marginTop: -h / 2,
    background: edgeColor,
    transform: t,
  });

  return (
    <Stage id="card-studio" tone="sand" divider>
      <div className="grid lg:grid-cols-12">
        {/* ── Stage ─────────────────────────────────── */}
        <div className="relative min-h-[24rem] overflow-hidden bg-[radial-gradient(70%_60%_at_50%_40%,#2A2A2A_0%,#151515_55%,#0B0B0B_100%)] lg:col-span-7 lg:min-h-[42rem]">
          <span className="label absolute left-6 top-6 flex items-center gap-2 text-sand/60 md:left-10 md:top-8">
            <Hand className="h-3.5 w-3.5" strokeWidth={1.5} />
            Drag to turn
          </span>
          <span className="label absolute right-6 top-6 text-sand/60 md:right-10 md:top-8">
            {finish.name} · {edge.name} edge · {qty}
          </span>
          {/* floor light */}
          <div aria-hidden="true" className="absolute left-1/2 top-[70%] h-16 w-[24rem] -translate-x-1/2 rounded-[100%] bg-black/60 blur-2xl" />

          <div
            role="img"
            aria-label={`3D business card preview for ${name}, ${title}. Drag to rotate.`}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className={cn(
              'absolute inset-0 flex touch-none items-center justify-center [perspective:1400px]',
              dragging ? 'cursor-grabbing' : 'cursor-grab',
            )}
          >
            <div className="scale-[0.82] sm:scale-100 lg:scale-[1.15]">
              <motion.div style={{ width: 0, height: 0, transformStyle: 'preserve-3d', transform }} className="relative">
                {/* Edges (thickness) */}
                <div style={edgeStyle(W - radius * 2, T, `rotateX(90deg) translateZ(${H / 2}px)`)} />
                <div style={edgeStyle(W - radius * 2, T, `rotateX(-90deg) translateZ(${H / 2}px)`)} />
                <div style={edgeStyle(T, H - radius * 2, `rotateY(90deg) translateZ(${W / 2}px)`)} />
                <div style={edgeStyle(T, H - radius * 2, `rotateY(-90deg) translateZ(${W / 2}px)`)} />

                {/* Front */}
                <div style={faceStyle(`translateZ(${T / 2}px)`, `linear-gradient(125deg, rgba(255,255,255,0.10), rgba(255,255,255,0) 40%), ${finish.face}`)}>
                  {layout.id === 'classic' && (
                    <div className="flex h-full flex-col justify-between p-6" style={{ color: finish.ink }}>
                      <div>
                        <p className="text-[26px] font-light lowercase leading-none tracking-[0.14em]" style={foilText}>
                          {BRAND.name}
                        </p>
                        <p className="mt-2 text-[6.5px] font-medium uppercase tracking-[0.28em]" style={{ color: finish.sub }}>
                          {BRAND.description}
                        </p>
                      </div>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="max-w-[13rem] truncate text-[15px] font-normal">{name || 'Your Name'}</p>
                          <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em]" style={{ color: finish.sub }}>
                            {title || 'Title'}
                          </p>
                        </div>
                        {has('Monogram seal') && (
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border text-[14px] font-light" style={{ borderColor: accent, color: accent }}>
                            k
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  {layout.id === 'centred' && (
                    <div className="flex h-full flex-col items-center justify-center p-6 text-center" style={{ color: finish.ink }}>
                      {has('Monogram seal') && (
                        <span className="mb-3 flex h-7 w-7 items-center justify-center rounded-full border text-[12px] font-light" style={{ borderColor: accent, color: accent }}>
                          k
                        </span>
                      )}
                      <p className="text-[24px] font-light lowercase leading-none tracking-[0.16em]" style={foilText}>
                        {BRAND.name}
                      </p>
                      <span className="my-3 h-px w-8" style={{ backgroundColor: finish.sub }} />
                      <p className="max-w-[16rem] truncate text-[13px] font-normal">{name || 'Your Name'}</p>
                      <p className="mt-0.5 text-[8px] uppercase tracking-[0.24em]" style={{ color: finish.sub }}>
                        {title || 'Title'}
                      </p>
                    </div>
                  )}
                  {layout.id === 'minimal' && (
                    <div className="relative flex h-full items-center justify-center" style={{ color: finish.ink }}>
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border-[1.5px] text-[38px] font-light" style={{ borderColor: accent, ...(foilText ?? { color: accent }) }}>
                        k
                      </span>
                      <p className="absolute bottom-4 left-0 right-0 text-center text-[8px] uppercase tracking-[0.3em]" style={{ color: finish.sub }}>
                        {name || 'Your Name'} · {title || 'Title'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Back */}
                <div style={faceStyle(`rotateY(180deg) translateZ(${T / 2}px)`, finish.face)}>
                  <div className="flex h-full flex-col justify-between p-6" style={{ color: finish.ink }}>
                    <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border text-[15px] font-light" style={{ borderColor: finish.ink }}>
                      k
                    </span>
                    <div className="space-y-1 text-[10px] tracking-[0.06em]" style={{ color: finish.sub }}>
                      <p>{CONTACT.phone}</p>
                      <p>{CONTACT.email}</p>
                      <p>inkelse.com · {CONTACT.address.city}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            className="absolute bottom-5 right-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-sand/25 bg-coal/60 px-5 text-[12px] font-medium uppercase tracking-[0.18em] text-sand-50 backdrop-blur transition-colors hover:bg-sand-50 hover:text-coal md:bottom-8 md:right-8"
          >
            <Repeat className="h-4 w-4" strokeWidth={1.5} />
            {flipped ? 'Show front' : 'Flip card'}
          </button>
        </div>

        {/* ── Controls ──────────────────────────────── */}
        <div className="flex flex-col justify-center bg-sand-100 px-6 py-16 md:px-10 lg:col-span-5 lg:px-12 lg:py-20 xl:pr-20">
          <SectionHeading label="Card Studio · try it" lines={['Design your', 'business card.']} />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-coal/75">
              Type your details, choose a finish and a painted edge — then send it to us for a quote.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 space-y-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="label text-mute">Name</span>
                <input
                  value={name}
                  maxLength={28}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 block w-full border-0 border-b border-coal/25 bg-transparent px-0 py-2 text-lg font-light text-coal focus:border-coal focus:outline-none focus:ring-0"
                />
              </label>
              <label className="block">
                <span className="label text-mute">Title</span>
                <input
                  value={title}
                  maxLength={28}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-2 block w-full border-0 border-b border-coal/25 bg-transparent px-0 py-2 text-lg font-light text-coal focus:border-coal focus:outline-none focus:ring-0"
                />
              </label>
            </div>

            <fieldset>
              <legend className="label text-mute">
                Finish · <span className="text-coal">{finish.name}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    title={f.name}
                    aria-label={f.name}
                    onClick={() => setFinishId(f.id)}
                    aria-pressed={finishId === f.id}
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-full transition-all',
                      finishId === f.id ? 'ring-2 ring-coal ring-offset-2 ring-offset-sand-100' : 'ring-1 ring-coal/15 hover:ring-coal/50',
                    )}
                  >
                    <span className="h-9 w-9 rounded-full" style={{ backgroundColor: f.face }} />
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-7 sm:grid-cols-2">
              <fieldset>
                <legend className="label text-mute">Foil</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FOILS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFoilId(f.id)}
                      aria-pressed={foilId === f.id}
                      className={cn(
                        'flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-sm transition-colors',
                        foilId === f.id ? 'border-coal bg-coal text-sand-50' : 'border-coal/20 text-coal hover:border-coal/60',
                      )}
                    >
                      <span className="h-3.5 w-3.5 rounded-full ring-1 ring-inset ring-black/15" style={{ background: f.sheen || 'linear-gradient(135deg,#8C857C,#1A1A1A)' }} />
                      {f.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="label text-mute">Layout</legend>
                <div className="mt-3 inline-flex overflow-hidden rounded-full border border-coal/20">
                  {LAYOUTS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLayoutId(l.id)}
                      aria-pressed={layoutId === l.id}
                      className={cn('min-h-11 px-4 text-sm transition-colors', layoutId === l.id ? 'bg-coal text-sand-50' : 'text-coal hover:bg-coal/5')}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <fieldset>
              <legend className="label text-mute">Painted edge</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {EDGES.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setEdgeId(e.id)}
                    aria-pressed={edgeId === e.id}
                    className={cn(
                      'flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors',
                      edgeId === e.id ? 'border-coal bg-coal text-sand-50' : 'border-coal/20 text-coal hover:border-coal/60',
                    )}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full ring-1 ring-inset ring-black/15"
                      style={{ background: e.color ?? 'linear-gradient(135deg,#DDD6CC,#151515)' }}
                    />
                    {e.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="label text-mute">Details</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {DETAILS.map((d) => {
                  const on = has(d);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggle(d)}
                      aria-pressed={on}
                      className={cn(
                        'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors',
                        on ? 'border-coal bg-coal text-sand-50' : 'border-coal/20 text-coal hover:border-coal/60',
                      )}
                    >
                      {on && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                      {d}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="label text-mute">Quantity</legend>
              <div className="mt-3 inline-flex flex-wrap overflow-hidden rounded-full border border-coal/20">
                {QUANTITIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQty(q)}
                    aria-pressed={qty === q}
                    className={cn('min-h-11 min-w-14 px-4 text-sm tabular-nums transition-colors', qty === q ? 'bg-coal text-sand-50' : 'text-coal hover:bg-coal/5')}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </fieldset>

            <a href={getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-dark">
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              Get a quote for this card
            </a>
            <p className="text-xs text-mute">Preview is illustrative — we confirm stocks and finishes with your quote.</p>
          </Reveal>
        </div>
      </div>
    </Stage>
  );
}
