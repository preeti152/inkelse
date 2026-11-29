'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle, PackageOpen, Package as PackageClosed, Hand, Sparkles } from 'lucide-react';
import { BOX_FINISHES, BOX_FOILS, BOX_DETAILS, BOX_PRESETS, getWhatsAppUrl } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { Logo } from '@/components/brand/Logo';
import { Reveal, SectionHeading } from '@/components/motion/Reveal';
import { GiftBox3D } from '@/components/three/GiftBox3D';
import { cn } from '@/lib/cn';

const QUANTITIES = ['25', '50', '100', '250', '500+'];

/** Seamless studio backdrop chosen to flatter each finish (wall, floor, is-dark). */
const BACKDROPS: Record<string, { wall: string; floor: string; dark: boolean }> = {
  // Brand surfaces only: dark boxes on warm stone, light boxes on warm coal.
  'matte-black': { wall: '#D9D2C9', floor: '#CCC4B9', dark: false },
  forest: { wall: '#DED8CF', floor: '#D0C8BD', dark: false },
  navy: { wall: '#DED8CF', floor: '#D0C8BD', dark: false },
  oxblood: { wall: '#E3DDD5', floor: '#D5CEC4', dark: false },
  stone: { wall: '#1E1D1B', floor: '#151413', dark: true },
  ivory: { wall: '#222120', floor: '#181716', dark: true },
  kraft: { wall: '#1E1D1B', floor: '#151413', dark: true },
};

/**
 * Box Studio — an interactive 3D configurator for a branded gift box.
 * Presets, 7 finishes, 4 foil colours, details and quantity; open the lid and
 * drag to turn it. A production "ticket" on the stage shows the exact spec,
 * and "Get a quote" opens WhatsApp with it pre-written.
 */
export function BoxStudio() {
  const [finishId, setFinishId] = useState<string>(BOX_FINISHES[0].id);
  const [foilId, setFoilId] = useState<string>('silver');
  const [details, setDetails] = useState<string[]>(['Monogram seal']);
  const [qty, setQty] = useState('100');
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<string>('Corporate black');

  const finish = BOX_FINISHES.find((f) => f.id === finishId) ?? BOX_FINISHES[0];
  const foil = BOX_FOILS.find((f) => f.id === foilId) ?? BOX_FOILS[0];
  const bd = BACKDROPS[finish.id] ?? BACKDROPS['matte-black'];
  const toggle = (d: string) => {
    setPreset('');
    setDetails((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]));
  };
  const applyPreset = (p: (typeof BOX_PRESETS)[number]) => {
    setPreset(p.name);
    setFinishId(p.finish);
    setFoilId(p.foil);
    setDetails([...p.details]);
  };

  const message =
    `Hi Inkelse! I designed a gift box in your Box Studio:\n` +
    `• Finish: ${finish.name}\n` +
    `• Foil: ${foil.name}\n` +
    `• Details: ${details.length ? details.join(', ') : 'None'}\n` +
    `• Quantity: ${qty}\n` +
    `Could you share a quote?`;

  return (
    <Stage id="box-studio" tone="paper" divider>
      <div className="grid lg:grid-cols-12">
        {/* ── Controls ──────────────────────────────────── */}
        <div className="flex flex-col justify-center px-6 py-16 md:px-10 lg:col-span-5 lg:px-14 lg:py-20 xl:pl-20">
          <SectionHeading label="Box Studio · try it" lines={['Design your', 'gift box. In 3D.']} />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-coal/75">
              Start from a preset or build your own — finish, foil and details. Then send it to us for a real, itemised
              quote.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 space-y-7">
            {/* Presets */}
            <fieldset>
              <legend className="label flex items-center gap-2 text-mute">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} /> Start from
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BOX_PRESETS.map((p) => {
                  const f = BOX_FINISHES.find((x) => x.id === p.finish) ?? BOX_FINISHES[0];
                  const fo = BOX_FOILS.find((x) => x.id === p.foil) ?? BOX_FOILS[0];
                  const active = preset === p.name;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => applyPreset(p)}
                      aria-pressed={active}
                      className={cn(
                        'group flex min-h-11 flex-col items-start gap-2 border p-3 text-left text-[13px] transition-colors',
                        active ? 'border-coal bg-coal text-sand-50' : 'border-coal/15 text-coal hover:border-coal/50',
                      )}
                    >
                      <span className="relative h-6 w-full overflow-hidden" style={{ backgroundColor: f.face }}>
                        <span className="absolute inset-y-0 left-1/3 w-1.5" style={{ background: fo.sheen || f.ink }} />
                      </span>
                      {p.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Finish */}
            <fieldset>
              <legend className="label text-mute">
                Finish · <span className="text-coal">{finish.name}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {BOX_FINISHES.map((f) => {
                  const active = f.id === finishId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      title={f.name}
                      aria-label={f.name}
                      aria-pressed={active}
                      onClick={() => {
                        setPreset('');
                        setFinishId(f.id);
                      }}
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-full transition-all',
                        active ? 'ring-2 ring-coal ring-offset-2 ring-offset-sand-100' : 'ring-1 ring-coal/15 hover:ring-coal/50',
                      )}
                    >
                      <span className="h-9 w-9 rounded-full" style={{ background: `linear-gradient(135deg, ${f.face}, ${f.edge})` }} />
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Foil */}
            <fieldset>
              <legend className="label text-mute">Foil</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {BOX_FOILS.map((f) => {
                  const active = f.id === foilId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setPreset('');
                        setFoilId(f.id);
                      }}
                      aria-pressed={active}
                      className={cn(
                        'flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors',
                        active ? 'border-coal bg-coal text-sand-50' : 'border-coal/20 text-coal hover:border-coal/60',
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full ring-1 ring-inset ring-black/15"
                        style={{ background: f.sheen || 'linear-gradient(135deg,#8C857C,#1A1A1A)' }}
                      />
                      {f.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Details */}
            <fieldset>
              <legend className="label text-mute">Details</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {BOX_DETAILS.map((d) => {
                  const on = details.includes(d);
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

            {/* Quantity */}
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

            <div className="flex flex-wrap gap-3 pt-1">
              <a href={getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-dark">
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Get a quote for this box
              </a>
              <button type="button" onClick={() => setOpen((o) => !o)} className="btn-line" aria-pressed={open}>
                {open ? <PackageClosed className="h-4 w-4" strokeWidth={1.5} /> : <PackageOpen className="h-4 w-4" strokeWidth={1.5} />}
                {open ? 'Close lid' : 'Open lid'}
              </button>
            </div>
            <p className="text-xs text-mute">Finishes and foils are preferences — we confirm stock and options with your quote.</p>
          </Reveal>
        </div>

        {/* ── 3D stage: a seamless photo-studio set ─────────── */}
        <motion.div
          animate={{ backgroundColor: bd.wall }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[30rem] overflow-hidden lg:col-span-7 lg:min-h-[46rem]"
        >
          {/* Floor sweep */}
          <motion.div
            aria-hidden="true"
            animate={{ backgroundColor: bd.floor }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 bottom-0 h-[40%]"
          />
          {/* Cove shading where wall meets floor, key light, vignette */}
          <div aria-hidden="true" className="absolute inset-x-0 top-[50%] h-[22%] bg-gradient-to-b from-transparent via-black/[0.08] to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_32%,rgba(255,255,255,0.38),transparent_70%)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_95%_at_50%_45%,transparent_55%,rgba(0,0,0,0.28)_100%)]" />

          {/* Plinth */}
          <div aria-hidden="true" className="absolute left-1/2 top-[57%] h-[6.5rem] w-[min(26rem,82%)] -translate-x-1/2">
            <div className="absolute inset-x-0 bottom-0 top-[2.2rem] rounded-b-[50%_38%] bg-black/[0.14]" />
            <div className="absolute inset-x-0 top-0 h-[4.4rem] rounded-[100%] bg-white/[0.32] shadow-[inset_0_-6px_14px_rgba(0,0,0,0.08)]" />
          </div>

          <span className={cn('label absolute bottom-6 left-6 z-10 flex items-center gap-2 md:bottom-8 md:left-10', bd.dark ? 'text-sand-50/75' : 'text-coal/60')}>
            <Hand className="h-3.5 w-3.5" strokeWidth={1.5} />
            Drag to turn
          </span>

          <GiftBox3D finish={finish} foil={foil.sheen ? foil : undefined} open={open} details={details} className="absolute inset-0" />

          {/* Production ticket */}
          <div className="absolute left-6 top-16 z-10 hidden w-56 bg-coal p-4 sm:block text-sand-50 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.5)] md:left-10 md:top-20">
            <div className="flex items-center justify-between">
              <span className="label text-sand/60">Spec</span>
              <Logo variant="monogram" className="h-6 w-6 text-sand-50" />
            </div>
            <dl className="mt-3 space-y-1.5 text-[12px]">
              <div className="flex justify-between gap-3">
                <dt className="text-sand/50">Finish</dt>
                <dd className="flex items-center gap-1.5 text-right">
                  <span className="h-2.5 w-2.5 rounded-full ring-1 ring-sand/30" style={{ backgroundColor: finish.face }} />
                  {finish.name}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-sand/50">Foil</dt>
                <dd className="text-right">{foil.name}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-sand/50">Details</dt>
                <dd className="text-right">{details.length ? details.length : '—'}</dd>
              </div>
              <div className="flex justify-between gap-3 border-t border-sand/15 pt-1.5">
                <dt className="text-sand/50">Qty</dt>
                <dd className="text-right tabular-nums">{qty} pcs</dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </Stage>
  );
}
