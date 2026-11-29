'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { ObjectTile } from '@/components/art/ObjectTile';
import type { ArtKey } from '@/components/art/Objects';
import { Reveal, StaggerGroup, itemVariants, EASE_OUT } from '@/components/motion/Reveal';
import { halftone } from '@/components/print/PrintMarks';

/**
 * The manifesto, on the brand's stone. Lines reveal together when the block
 * enters view (always complete). Key phrases carry a thick underline in the
 * four print inks — a print-studio typographic accent that stays readable.
 */
type Part = { t: string; ink?: string };

const LINES: Part[][] = [
  [{ t: 'Inkelse means ' }, { t: 'beyond ink.', ink: '#0AAEEC' }],
  [{ t: 'We bring ' }, { t: 'every touchpoint', ink: '#E91E63' }, { t: ' of your brand —' }],
  [{ t: 'the card in a hand, the box on a desk,' }],
  [{ t: 'the sign at the door — ' }, { t: 'under one roof,', ink: '#FFD600' }],
  [{ t: 'so it all feels ' }, { t: 'unmistakably yours.', ink: '#111111' }],
];

const TOUCHPOINTS: { art: ArtKey; title: string; note: string }[] = [
  { art: 'cards', title: 'The card in a hand', note: 'Business cards & stationery' },
  { art: 'box', title: 'The box on a desk', note: 'Gift boxes & packaging' },
  { art: 'standee', title: 'The sign at the door', note: 'Signage & event branding' },
];

export function ScrollStatement() {
  const reduce = useReducedMotion();
  const blockRef = useRef<HTMLSpanElement>(null);
  const seen = useInView(blockRef, { once: true, margin: '0px 0px -12% 0px' });
  const show = seen || !!reduce;
  const plain = LINES.map((l) => l.map((p) => p.t).join('')).join(' ');

  return (
    <section aria-label="Our belief" className="studio-light relative overflow-hidden border-t border-coal/10 bg-sand">
      {/* Halftone field in the corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(55%_60%_at_100%_0%,#000,transparent_70%)]"
        style={halftone('rgba(17,17,17,0.12)', 12)}
      />

      <div className="relative mx-auto grid max-w-[90rem] gap-10 px-6 pb-16 pt-24 md:px-10 md:pt-28 lg:grid-cols-12 lg:px-14">
        <div className="flex items-start justify-between lg:col-span-3 lg:flex-col lg:justify-start lg:gap-8">
          <Reveal>
            <p className="label text-mute">Our belief</p>
            <div className="mt-4 flex gap-1.5" aria-hidden="true">
              {['#0AAEEC', '#E91E63', '#FFD600', '#111111'].map((c) => (
                <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
              ))}
            </div>
          </Reveal>
          <Logo variant="monogram" className="h-14 w-14 text-coal" />
        </div>

        <h2 className="lg:col-span-9">
          <span className="sr-only">{plain}</span>
          <span
            ref={blockRef}
            aria-hidden="true"
            className="block text-[length:clamp(1.9rem,3.7vw,3.5rem)] font-light leading-[1.22] tracking-[-0.015em] text-coal"
          >
            {LINES.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.14em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={show ? { y: '0%' } : { y: '110%' }}
                  transition={{ duration: 1, delay: i * 0.1, ease: EASE_OUT }}
                >
                  {line.map((p, j) =>
                    p.ink ? (
                      <span
                        key={j}
                        className="font-normal underline decoration-[0.09em] underline-offset-[0.14em]"
                        style={{ textDecorationColor: p.ink }}
                      >
                        {p.t}
                      </span>
                    ) : (
                      <span key={j}>{p.t}</span>
                    ),
                  )}
                </motion.span>
              </span>
            ))}
          </span>
        </h2>
      </div>

      {/* Touchpoints gallery */}
      <StaggerGroup className="relative mx-auto grid max-w-[90rem] gap-4 px-6 pb-24 sm:grid-cols-3 md:px-10 md:pb-28 lg:px-14">
        {TOUCHPOINTS.map((t, i) => (
          <motion.figure key={t.title} variants={itemVariants} className="group">
            <div className="relative aspect-[4/3] overflow-hidden ring-1 ring-inset ring-coal/10">
              <ObjectTile art={t.art} label={t.title} scale={0.58} rotate={i === 1 ? 4 : -5} />
              <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/55">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <figcaption className="flex items-baseline justify-between gap-4 border-b border-coal/15 py-5">
              <span className="text-lg font-light text-coal">{t.title}</span>
              <span className="label text-right text-mute">{t.note}</span>
            </figcaption>
          </motion.figure>
        ))}
      </StaggerGroup>
    </section>
  );
}
