'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { ObjectTile } from '@/components/art/ObjectTile';
import type { ArtKey } from '@/components/art/Objects';
import { Reveal, StaggerGroup, itemVariants } from '@/components/motion/Reveal';
import { ColorBar, CropMarks, SlugLine } from '@/components/print/PrintMarks';

/**
 * Our belief — the manifesto as a press proof. A paper sheet (crop marks,
 * slug line, density bar) lifts off the stone; as you scroll, every word
 * "prints" from a faint impression to full ink, the sheet settles square,
 * and the Inkelse seal lands as an "Approved for print" stamp. Monochrome.
 * Scroll-linked, so it always completes; static under reduced motion.
 */
type Part = { t: string; key?: boolean };

const PARTS: Part[] = [
  { t: 'Inkelse means beyond ink.', key: true },
  { t: 'We bring' },
  { t: 'every touchpoint', key: true },
  { t: 'of your brand' },
  { t: 'under one roof', key: true },
  { t: '— designed, printed and delivered with care — so it all feels' },
  { t: 'unmistakably yours.', key: true },
];

const WORDS = PARTS.flatMap((p) => p.t.split(' ').map((w) => ({ w, key: !!p.key })));
const PLAIN = PARTS.map((p) => p.t).join(' ');

const TOUCHPOINTS: { art: ArtKey; title: string; body: string }[] = [
  { art: 'cards', title: 'The card in a hand', body: 'Business cards, letterheads and stationery that feel as considered as your brand.' },
  { art: 'box', title: 'The box on a desk', body: 'Gift boxes, hampers and packaging that make unboxing part of the experience.' },
  { art: 'standee', title: 'The sign at the door', body: 'Standees, banners and signage that welcome people the moment they arrive.' },
  { art: 'tote', title: 'The kit on day one', body: 'Onboarding kits and branded merchandise your team will actually use.' },
];

function InkWord({ w, strong, i, progress, still }: { w: string; strong: boolean; i: number; progress: MotionValue<number>; still: boolean }) {
  const start = (i / WORDS.length) * 0.75;
  const opacity = useTransform(progress, [start, start + 0.12], [0.14, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className={strong ? 'font-normal text-coal' : 'text-coal/60'}>
      {w}{' '}
    </motion.span>
  );
}

export function ScrollStatement() {
  const reduce = useReducedMotion();
  const sheetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sheetRef, offset: ['start 85%', 'end 60%'] });
  const progress = scrollYProgress;
  const rotate = useTransform(progress, [0, 0.6], [-1.6, 0]);
  const stampOpacity = useTransform(progress, [0.86, 0.93], [0, 1]);
  const stampScale = useTransform(progress, [0.86, 0.95], [1.7, 1]);

  return (
    <section aria-label="Our belief" className="border-t border-coal/10 bg-sand">
      <div className="mx-auto max-w-[90rem] px-6 py-20 md:px-10 md:py-28 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="flex items-center justify-between lg:col-span-3 lg:flex-col lg:items-start lg:justify-start lg:gap-6">
            <div>
              <p className="label text-mute">Our belief</p>
              <p className="mt-4 hidden max-w-[14rem] text-[15px] leading-relaxed text-coal/60 lg:block">
                Every job leaves our studio as a signed-off proof. This is ours.
              </p>
            </div>
            <Logo variant="monogram" className="h-12 w-12 text-coal lg:mt-4 lg:h-14 lg:w-14" />
          </Reveal>

          {/* The proof sheet */}
          <div className="lg:col-span-9">
            <motion.div
              ref={sheetRef}
              style={{ rotate: reduce ? 0 : rotate }}
              className="relative bg-sand-50 px-7 pb-10 pt-8 shadow-[0_40px_80px_-40px_rgba(17,17,17,0.45),0_2px_6px_-2px_rgba(17,17,17,0.12)] sm:px-12 md:px-16 md:pb-14 md:pt-10"
            >
              <span className="text-coal/35">
                <CropMarks inset={10} size={16} />
              </span>

              <div className="flex items-center justify-between gap-4 border-b border-coal/10 pb-5">
                <SlugLine>Inkelse · Belief · Proof 01</SlugLine>
                <ColorBar compact className="hidden sm:inline-flex" />
              </div>

              <blockquote className="mt-10 md:mt-14">
                <p className="sr-only">{PLAIN}</p>
                <p
                  aria-hidden="true"
                  className="text-balance text-[length:clamp(1.7rem,3.3vw,3.1rem)] font-light leading-[1.22] tracking-[-0.015em]"
                >
                  {WORDS.map((x, i) => (
                    <InkWord key={i} w={x.w} strong={x.key} i={i} progress={progress} still={!!reduce} />
                  ))}
                </p>
              </blockquote>

              <div className="mt-12 flex items-end justify-between gap-6">
                <p className="flex items-center gap-4">
                  <span className="h-px w-12 bg-coal" />
                  <span className="label text-coal/70">The Inkelse studio</span>
                </p>

                {/* Approval stamp */}
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: reduce ? 1 : stampOpacity, scale: reduce ? 1 : stampScale, rotate: -12 }}
                  className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-[1.5px] border-coal/80 text-coal/80 mix-blend-multiply md:h-28 md:w-28"
                >
                  <span className="text-[8px] font-medium uppercase tracking-[0.28em]">Approved</span>
                  <Logo variant="monogram" className="my-1 h-8 w-8 md:h-9 md:w-9" />
                  <span className="text-[8px] font-medium uppercase tracking-[0.28em]">For print</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Touchpoints */}
        <StaggerGroup className="mt-16 grid border-t border-coal/15 md:mt-24 md:grid-cols-2">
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
