'use client';

import { motion } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { ObjectTile } from '@/components/art/ObjectTile';
import type { ArtKey } from '@/components/art/Objects';
import { Reveal, SectionHeading, StaggerGroup, itemVariants } from '@/components/motion/Reveal';

const TOUCHPOINTS: { art: ArtKey; title: string; body: string }[] = [
  { art: 'cards', title: 'The card in a hand', body: 'Business cards, letterheads and stationery that feel as considered as your brand.' },
  { art: 'box', title: 'The box on a desk', body: 'Gift boxes, hampers and packaging that make unboxing part of the experience.' },
  { art: 'standee', title: 'The sign at the door', body: 'Standees, banners and signage that welcome people the moment they arrive.' },
  { art: 'tote', title: 'The kit on day one', body: 'Onboarding kits and branded merchandise your team will actually use.' },
];

/**
 * Our belief — same calm structure as the FAQ: a sticky heading column on the
 * left, a numbered hairline list on the right (each row with a crisp object
 * thumbnail). Readable sizes, no oversized type, no empty tiles.
 */
export function ScrollStatement() {
  return (
    <section aria-label="Our belief" className="border-t border-coal/10 bg-sand">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:px-14">
        {/* Heading column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading label="Our belief" lines={['Inkelse means', 'beyond ink.']} />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-coal/75">
                We bring every touchpoint of your brand under one roof — so it all feels{' '}
                <span className="text-coal">unmistakably yours.</span>
              </p>
              <div className="mt-10 flex items-center gap-5">
                <Logo variant="monogram" className="h-12 w-12 text-coal" />
                <div className="flex gap-1.5" aria-hidden="true">
                  {['#0AAEEC', '#E91E63', '#FFD600', '#111111'].map((c) => (
                    <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Touchpoint list */}
        <StaggerGroup className="border-t border-coal/15 lg:col-span-7">
          {TOUCHPOINTS.map((t, i) => (
            <motion.div
              key={t.title}
              variants={itemVariants}
              className="group grid grid-cols-[2.5rem_1fr_6.5rem] items-center gap-4 border-b border-coal/15 px-2 py-6 transition-colors duration-500 hover:bg-sand-50 sm:grid-cols-[3rem_1fr_9rem] sm:gap-6 sm:px-4 md:py-7"
            >
              <span className="text-[11px] font-medium tracking-[0.2em] text-mute transition-colors group-hover:text-coal">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl font-light tracking-tight text-coal md:text-2xl">{t.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-coal/70">{t.body}</p>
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
