'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { SheetMarker } from '@/components/print/PrintMarks';

const STATEMENT =
  'Inkelse means beyond ink. We bring every touchpoint of your brand — the card in a hand, the box on a desk, the sign at the door — under one roof, so it all feels unmistakably yours.';

/**
 * Manifesto — a large editorial statement whose words "print" from faint to
 * full ink as you scroll through it. Static for reduced-motion users.
 */
export function ScrollStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] });
  const words = STATEMENT.split(' ');

  return (
    <section aria-label="Our belief" className="relative overflow-hidden bg-sand">
      <div ref={ref} className="mx-auto grid max-w-[90rem] gap-10 px-6 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:px-14">
        <SheetMarker n={2} title="Belief" className="lg:col-span-12" />
        <div className="flex items-start justify-between lg:col-span-2 lg:flex-col">
          <p className="label text-mute">Our belief</p>
          <Logo variant="monogram" className="h-12 w-12 text-coal" />
        </div>
        <p className="text-[length:clamp(1.9rem,3.9vw,3.6rem)] font-light leading-[1.18] tracking-[-0.015em] text-coal lg:col-span-10">
          {reduce ? (
            STATEMENT
          ) : (
            <>
              <span className="sr-only">{STATEMENT}</span>
              <span aria-hidden="true">
                {words.map((w, i) => (
                  <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                    {w}
                  </Word>
                ))}
              </span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  );
}
