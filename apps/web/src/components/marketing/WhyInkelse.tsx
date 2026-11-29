'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { WHY_INKELSE, SERVICES } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { Logo } from '@/components/brand/Logo';
import { ServiceIcon } from '@/components/brand/ServiceIcon';
import { Reveal, SectionHeading, StaggerGroup, itemVariants } from '@/components/motion/Reveal';
import { SheetMarker, halftone } from '@/components/print/PrintMarks';
import { cn } from '@/lib/cn';

/**
 * Why Inkelse — six reasons, each with its own small living illustration
 * (recovered from an earlier version, redrawn in the brand board's palette).
 * Bento of hairline tiles: a wide lead row, a rhythm of three, a wide close.
 */
const VISUALS: Record<string, { Visual: () => React.ReactElement; span: string }> = {
  layers: { Visual: Orbit, span: 'lg:col-span-7' },
  gem: { Visual: Stocks, span: 'lg:col-span-5' },
  zap: { Visual: Timeline, span: 'lg:col-span-4' },
  headset: { Visual: Chat, span: 'lg:col-span-4' },
  truck: { Visual: Pins, span: 'sm:col-span-2 lg:col-span-4' },
  sparkles: { Visual: Specimen, span: 'lg:col-span-12' },
};

export function WhyInkelse() {
  return (
    <Stage id="why" tone="sand">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-6 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:px-14">
        <SheetMarker n={7} title="Why Inkelse" className="lg:col-span-12" />
        <SectionHeading className="lg:col-span-7" label="Why Inkelse" lines={['Why brands', 'choose us.']} />
        <Reveal delay={0.15} className="flex items-end lg:col-span-5">
          <p className="text-lg leading-relaxed text-coal/75">
            One accountable partner, an in-house design studio and production we check by hand — so every piece
            arrives exactly as approved.
          </p>
        </Reveal>
      </div>

      <StaggerGroup className="grid gap-px border-y border-coal/10 bg-coal/10 sm:grid-cols-2 lg:grid-cols-12">
        {WHY_INKELSE.map((r, i) => {
          const v = VISUALS[r.icon] ?? { Visual: Timeline, span: 'lg:col-span-4' };
          const wide = r.icon === 'sparkles';
          return (
            <motion.div
              key={r.title}
              variants={itemVariants}
              className={cn('group bg-sand transition-colors duration-500 hover:bg-sand-50', v.span, wide && 'sm:col-span-2')}
            >
              <div className={cn('flex h-full flex-col', wide && 'lg:flex-row lg:items-center')}>
                <div
                  className={cn(
                    'relative h-48 overflow-hidden border-b border-coal/10 md:h-56',
                    wide && 'lg:order-2 lg:h-52 lg:flex-1 lg:border-b-0 lg:border-l',
                  )}
                >
                  <v.Visual />
                </div>
                <div className={cn('p-8 md:p-10', wide && 'lg:w-[34rem]')}>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-mute">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-2xl font-normal tracking-tight text-coal">{r.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-coal/70">{r.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </StaggerGroup>
    </Stage>
  );
}

/* ── Illustrations ───────────────────────────────────────────── */

function Orbit() {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0 flex items-center justify-center" style={halftone('rgba(17,17,17,0.05)', 9)}>
      <div className="absolute h-44 w-44 rounded-full border border-coal/15" />
      <div className="absolute h-72 w-72 rounded-full border border-dashed border-coal/10" />
      <Logo variant="monogram" className="relative z-10 h-14 w-14 text-coal" />
      <motion.div
        className="absolute h-44 w-44"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      >
        {SERVICES.map((s, i) => {
          const a = (i / SERVICES.length) * Math.PI * 2;
          return (
            <motion.span
              key={s.id}
              title={s.name}
              className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-coal/15 bg-sand-50 text-coal shadow-[0_6px_14px_-6px_rgba(0,0,0,0.3)]"
              style={{ left: `calc(50% + ${Math.cos(a) * 88}px - 22px)`, top: `calc(50% + ${Math.sin(a) * 88}px - 22px)` }}
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            >
              <ServiceIcon name={s.icon} className="h-[18px] w-[18px]" strokeWidth={1.25} />
            </motion.span>
          );
        })}
      </motion.div>
    </div>
  );
}

function Stocks() {
  const sheets = [
    { bg: '#F6F3EE', r: -14 },
    { bg: '#E3DDD5', r: -5 },
    { bg: '#1A1A1A', r: 5 },
    { bg: '#D6CFC5', r: 14 },
  ];
  return (
    <div className="absolute inset-0 flex items-end justify-center">
      {sheets.map((s, i) => (
        <div
          key={s.bg}
          className="absolute bottom-[-2.5rem] h-48 w-32 origin-bottom border border-coal/10 shadow-[0_18px_30px_-14px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2"
          style={{ background: s.bg, rotate: `${s.r * 1.4}deg`, transitionDelay: `${i * 50}ms` }}
        />
      ))}
      <span className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/50">Paper stocks · finishes</span>
    </div>
  );
}

function Timeline() {
  const reduce = useReducedMotion();
  const rows = [
    { label: 'Quote', w: '32%' },
    { label: 'Approval', w: '58%' },
    { label: 'Dispatch', w: '88%' },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-6 px-8">
      {rows.map((r, i) => (
        <div key={r.label}>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/50">{r.label}</p>
          <div className="h-px bg-coal/15">
            <motion.div
              className="h-full bg-coal"
              initial={reduce ? false : { width: '0%' }}
              whileInView={{ width: r.w }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, delay: 0.2 + i * 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={reduce ? { width: r.w } : undefined}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Chat() {
  const reduce = useReducedMotion();
  const msgs = [
    { me: true, t: 'Need 200 onboarding kits soon?' },
    { me: false, t: 'Absolutely — sharing options shortly.' },
    { me: true, t: 'Perfect, thank you!' },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 px-6">
      {msgs.map((m, i) => (
        <motion.p
          key={i}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.45, duration: 0.4 }}
          className={cn(
            'max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug',
            m.me ? 'self-end rounded-br-md bg-coal text-sand-50' : 'self-start rounded-bl-md border border-coal/15 bg-sand-50 text-coal',
          )}
        >
          {m.t}
        </motion.p>
      ))}
    </div>
  );
}

function Pins() {
  const pins = [
    { x: 28, y: 30 },
    { x: 58, y: 40 },
    { x: 42, y: 64 },
    { x: 72, y: 70 },
    { x: 22, y: 74 },
  ];
  return (
    <div className="absolute inset-0" style={halftone('rgba(17,17,17,0.14)', 11)}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M28 30 Q 44 32 58 40 T 42 64 T 72 70" fill="none" stroke="#111" strokeWidth="0.6" strokeDasharray="2 1.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {pins.map((p, i) => (
        <span key={i} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <span
            className="absolute -left-2.5 -top-2.5 h-5 w-5 animate-ping rounded-full bg-coal/20 motion-reduce:hidden"
            style={{ animationDelay: `${i * 0.4}s`, animationDuration: '2.6s' }}
          />
          <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-sand bg-coal" />
        </span>
      ))}
      <span className="absolute bottom-5 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/55">Pan-India · tracked</span>
    </div>
  );
}

function Specimen() {
  const swatches = [
    { n: 'Cyan', c: '#0AAEEC' },
    { n: 'Magenta', c: '#E91E63' },
    { n: 'Yellow', c: '#FFD600' },
    { n: 'Key', c: '#111111' },
  ];
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-8 px-8 md:gap-14">
      <span className="text-[length:clamp(4.5rem,9vw,7.5rem)] font-light leading-none tracking-[-0.04em] text-coal">Aa</span>
      <div className="hidden flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/55 md:flex">
        <span>Montserrat · 300 / 400</span>
        <span>Tracking +280</span>
        <span>Grid · 12 col</span>
      </div>
      <div className="flex gap-2">
        {swatches.map((s, i) => (
          <div
            key={s.n}
            className="flex w-14 flex-col border border-coal/10 bg-sand-50 transition-transform duration-500 group-hover:-translate-y-2 md:w-16"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="h-14 md:h-16" style={{ backgroundColor: s.c }} />
            <span className="px-2 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-coal/60">{s.n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
