'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Logo } from '@/components/brand/Logo';
import { ObjectTile } from '@/components/art/ObjectTile';
import { SwingTagArt, type ArtKey } from '@/components/art/Objects';
import { StaggerGroup, itemVariants } from '@/components/motion/Reveal';
import { halftone } from '@/components/print/PrintMarks';

/**
 * The manifesto. [[double brackets]] mark phrases that get an ink highlighter.
 */
const STATEMENT =
  'Inkelse means [[beyond ink.]] We bring [[every touchpoint]] of your brand — the card in a hand, the box on a desk, the sign at the door — [[under one roof,]] so it all feels [[unmistakably yours.]]';

const TOUCHPOINTS: { art: ArtKey; title: string; note: string }[] = [
  { art: 'cards', title: 'The card in a hand', note: 'Business cards & stationery' },
  { art: 'box', title: 'The box on a desk', note: 'Gift boxes & packaging' },
  { art: 'standee', title: 'The sign at the door', note: 'Signage & event branding' },
];

/** Highlighter inks for the four key phrases (CMYK + warm grey). */
const MARKERS = ['rgba(10,174,236,0.32)', 'rgba(233,30,99,0.26)', 'rgba(255,214,0,0.55)', 'rgba(140,133,124,0.3)'];

type Token = { text: string; phrase: number | null; start: number; end: number };

/** Split the statement into plain words and whole highlighted phrases (with word-index ranges). */
function tokenize(statement: string): { tokens: Token[]; total: number } {
  const tokens: Token[] = [];
  let index = 0;
  let phrase = 0;
  statement.split(/(\[\[.*?\]\])/).forEach((chunk) => {
    if (!chunk.trim()) return;
    if (chunk.startsWith('[[')) {
      const text = chunk.slice(2, -2);
      const n = text.split(' ').length;
      tokens.push({ text, phrase: phrase++, start: index, end: index + n });
      index += n;
    } else {
      chunk
        .split(' ')
        .filter(Boolean)
        .forEach((w) => {
          tokens.push({ text: w, phrase: null, start: index, end: index + 1 });
          index += 1;
        });
    }
  });
  return { tokens, total: index };
}

/**
 * Our belief — an editorial manifesto with depth:
 *  • words "print" from faint to full ink as you scroll
 *  • key phrases get a sweeping marker highlight in the four print inks
 *  • a giant outlined k seal turns slowly in the background
 *  • brand objects float at the edges with scroll parallax
 *  • three touchpoint tiles make the statement visual
 */
export function ScrollStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 40%'] });
  const { scrollYProgress: sectionProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });

  const sealRotate = useTransform(sectionProgress, [0, 1], [reduce ? 0 : -25, reduce ? 0 : 35]);
  const floatB = useTransform(sectionProgress, [0, 1], reduce ? ['0%', '0%'] : ['10%', '-70%']);

  const { tokens, total } = tokenize(STATEMENT);
  const plain = STATEMENT.replace(/\[\[|\]\]/g, '');

  return (
    <section ref={sectionRef} aria-label="Our belief" className="relative overflow-hidden bg-sand">
      {/* Background: halftone field + giant turning seal */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 [mask-image:radial-gradient(60%_70%_at_85%_30%,#000,transparent_70%)]"
          style={halftone('rgba(17,17,17,0.12)', 12)}
        />
        <motion.div style={{ rotate: sealRotate }} className="absolute -right-[18vw] top-[-6vw] h-[62vw] w-[62vw] max-h-[56rem] max-w-[56rem] text-coal/[0.06]">
          <Logo variant="monogram" className="h-full w-full" />
        </motion.div>
      </div>

      {/* Floating swing tag in the right margin (desktop) */}
      <motion.div aria-hidden="true" style={{ y: floatB, rotate: 12 }} className="pointer-events-none absolute right-[3%] top-[26%] hidden w-20 drop-shadow-[0_24px_24px_rgba(0,0,0,0.25)] lg:block">
        <SwingTagArt className="h-auto w-full" />
      </motion.div>

      <div ref={ref} className="relative mx-auto grid max-w-[90rem] gap-10 px-6 pb-16 pt-24 md:px-10 md:pt-32 lg:grid-cols-12 lg:px-14">
        <div className="flex items-start justify-between lg:col-span-2 lg:flex-col">
          <p className="label text-mute">Our belief</p>
          <Logo variant="monogram" className="h-12 w-12 text-coal" />
        </div>
        <p className="relative text-[length:clamp(2rem,4.2vw,3.9rem)] font-light leading-[1.22] tracking-[-0.015em] text-coal lg:col-span-9">
          {reduce ? (
            <>
              {tokens.map((t, i) => (
                <span key={i}>
                  {t.phrase === null ? (
                    t.text
                  ) : (
                    <span
                      className="font-normal [box-decoration-break:clone]"
                      style={{
                        backgroundImage: `linear-gradient(${MARKERS[t.phrase % MARKERS.length]}, ${MARKERS[t.phrase % MARKERS.length]})`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: '0 88%',
                        backgroundSize: '100% 0.42em',
                      }}
                    >
                      {t.text}
                    </span>
                  )}{' '}
                </span>
              ))}
            </>
          ) : (
            <>
              <span className="sr-only">{plain}</span>
              <span aria-hidden="true">
                {tokens.map((t, i) => (
                  <InkToken
                    key={i}
                    token={t}
                    progress={scrollYProgress}
                    range={[t.start / total, Math.min(1, (t.end + 0.8) / total)]}
                  />
                ))}
              </span>
            </>
          )}
        </p>
      </div>

      {/* Touchpoints: the statement, made visual */}
      <StaggerGroup className="relative mx-auto grid max-w-[90rem] gap-px bg-coal/10 px-0 sm:grid-cols-3 lg:mx-14">
        {TOUCHPOINTS.map((t, i) => (
          <motion.div key={t.title} variants={itemVariants} className="group bg-sand">
            <div className="relative aspect-[4/3] overflow-hidden">
              <ObjectTile art={t.art} label={t.title} scale={0.58} rotate={i === 1 ? 4 : -5} />
              <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/55">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-coal/10 px-6 py-5">
              <p className="text-lg font-light text-coal">{t.title}</p>
              <p className="label text-right text-mute">{t.note}</p>
            </div>
          </motion.div>
        ))}
      </StaggerGroup>
      <div className="h-20 md:h-24" />
    </section>
  );
}

function InkToken({ token, progress, range }: { token: Token; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, [range[0], Math.min(1, range[0] + 0.06)], [0.16, 1]);
  const sweep = useTransform(progress, range, ['0% 0.42em', '100% 0.42em']);

  if (token.phrase === null) {
    return (
      <motion.span style={{ opacity }} className="inline">
        {token.text}{' '}
      </motion.span>
    );
  }
  const ink = MARKERS[token.phrase % MARKERS.length];
  return (
    <>
      <motion.span
        style={{
          opacity,
          backgroundImage: `linear-gradient(${ink}, ${ink})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: '0 88%',
          backgroundSize: sweep,
        }}
        className="inline font-normal [box-decoration-break:clone]"
      >
        {token.text}
      </motion.span>{' '}
    </>
  );
}
