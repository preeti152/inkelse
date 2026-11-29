'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { ObjectTile } from '@/components/art/ObjectTile';
import type { ArtKey } from '@/components/art/Objects';
import { Reveal, StaggerGroup, itemVariants, EASE_OUT } from '@/components/motion/Reveal';

/**
 * Our belief — the manifesto set as an editorial pull quote. Monochrome:
 * key phrases sit in full ink, the connecting words in a lighter tone (no
 * colour accents). Lines rise together when the block enters view. Below,
 * the four touchpoints in a 2 × 2 hairline grid, FAQ-style hover.
 */
type Part = { t: string; key?: boolean };

const LINES: Part[][] = [
  [{ t: 'Inkelse means ', key: true }, { t: 'beyond ink.', key: true }],
  [{ t: 'We bring ' }, { t: 'every touchpoint', key: true }, { t: ' of your brand' }],
  [{ t: 'under one roof', key: true }, { t: ' — designed, printed' }],
  [{ t: 'and delivered with care — so it all' }],
  [{ t: 'feels ' }, { t: 'unmistakably yours.', key: true }],
];

const TOUCHPOINTS: { art: ArtKey; title: string; body: string }[] = [
  { art: 'cards', title: 'The card in a hand', body: 'Business cards, letterheads and stationery that feel as considered as your brand.' },
  { art: 'box', title: 'The box on a desk', body: 'Gift boxes, hampers and packaging that make unboxing part of the experience.' },
  { art: 'standee', title: 'The sign at the door', body: 'Standees, banners and signage that welcome people the moment they arrive.' },
  { art: 'tote', title: 'The kit on day one', body: 'Onboarding kits and branded merchandise your team will actually use.' },
];

export function ScrollStatement() {
  const reduce = useReducedMotion();
  const blockRef = useRef<HTMLSpanElement>(null);
  const seen = useInView(blockRef, { once: true, margin: '0px 0px -12% 0px' });
  const show = seen || !!reduce;
  const plain = LINES.map((l) => l.map((p) => p.t).join('')).join(' ');

  return (
    <section aria-label="Our belief" className="border-t border-coal/10 bg-sand">
      <div className="mx-auto max-w-[90rem] px-6 py-20 md:px-10 md:py-28 lg:px-14">
        {/* Pull quote */}
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="flex items-center justify-between lg:col-span-3 lg:flex-col lg:items-start lg:justify-start lg:gap-8">
            <p className="label text-mute">Our belief</p>
            <Logo variant="monogram" className="h-12 w-12 text-coal lg:h-14 lg:w-14" />
          </Reveal>

          <figure className="relative lg:col-span-9">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-10 select-none text-[7rem] font-extralight leading-none text-coal/10 md:-left-4 md:-top-14 md:text-[10rem]"
            >
              &ldquo;
            </span>
            <blockquote className="relative">
              <p className="sr-only">{plain}</p>
              <span
                ref={blockRef}
                aria-hidden="true"
                className="block text-[length:clamp(1.8rem,3.6vw,3.4rem)] font-light leading-[1.2] tracking-[-0.015em] text-coal/45"
              >
                {LINES.map((line, i) => (
                  <span key={i} className="block overflow-hidden pb-[0.12em]">
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: '110%' }}
                      animate={show ? { y: '0%' } : { y: '110%' }}
                      transition={{ duration: 1, delay: i * 0.09, ease: EASE_OUT }}
                    >
                      {line.map((p, j) =>
                        p.key ? (
                          <span key={j} className="text-coal">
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
            </blockquote>
            <Reveal delay={0.5}>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="h-px w-12 bg-coal" />
                <span className="label text-coal/70">The Inkelse studio</span>
              </figcaption>
            </Reveal>
          </figure>
        </div>

        {/* Touchpoints */}
        <StaggerGroup className="mt-16 grid border-t border-coal/15 md:mt-20 md:grid-cols-2">
          {TOUCHPOINTS.map((t, i) => (
            <motion.div
              key={t.title}
              variants={itemVariants}
              className="group grid grid-cols-[1fr_6.5rem] items-center gap-5 border-b border-coal/15 px-2 py-7 transition-[background-color,box-shadow] duration-500 hover:bg-sand-50 hover:shadow-[0_18px_40px_-28px_rgba(17,17,17,0.35)] sm:grid-cols-[1fr_9rem] sm:gap-8 sm:px-6 md:odd:border-r"
            >
              <div>
                <span className="text-[11px] font-medium tracking-[0.2em] text-mute transition-colors group-hover:text-coal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-xl font-light tracking-tight text-coal md:text-2xl">{t.title}</h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-coal/70">{t.body}</p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden ring-1 ring-inset ring-coal/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-2 group-hover:scale-105">
                <ObjectTile art={t.art} label={t.title} scale={0.66} />
              </div>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
