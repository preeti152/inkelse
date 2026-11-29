'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { PenTool, Printer, Package, Gift, ArrowRight } from 'lucide-react';
import { CONTACT } from '@inkora/brand';
import { Logo } from '@/components/brand/Logo';
import { MaskLines, Reveal, EASE_OUT } from '@/components/motion/Reveal';
import { LivePhoto } from './LivePhoto';
import { BrandBand } from './BrandBand';

const PILLARS = [
  { icon: PenTool, label: 'Design' },
  { icon: Printer, label: 'Print' },
  { icon: Package, label: 'Packaging' },
  { icon: Gift, label: 'Corporate gifting' },
];

/**
 * BrandBoard — the Inkelse brand board as a live page: the board's exact
 * composition (wordmark, headline, rule, pillars, flat-lay, black band) with a
 * moving, interactive photograph.
 */
export function BrandBoard() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE_OUT },
  });

  return (
    <>
      <section aria-label="Inkelse brand board" className="bg-sand pt-20">
        <div className="studio-light paper relative grid lg:min-h-[calc(100svh-5rem-7rem)] lg:grid-cols-12">
          {/* Left: identity + headline */}
          <div className="relative z-10 flex flex-col justify-between gap-12 px-6 py-14 md:px-10 lg:col-span-5 lg:py-16 lg:pl-14 xl:pl-20">
            <motion.div {...fade(0)}>
              <h1 className="sr-only">Inkelse brand board</h1>
              <Logo variant="stacked" className="text-[length:clamp(1.6rem,3.2vw,2.6rem)] text-coal" />
            </motion.div>

            <div>
              <MaskLines
                as="p"
                inView={false}
                delay={0.15}
                lines={['Design.', 'Print.', 'Build Brands.']}
                className="text-[length:clamp(2.75rem,4.8vw,4.75rem)] font-normal leading-[1.08] tracking-[-0.025em] text-coal"
              />
              <motion.span {...fade(0.55)} className="rule mt-9 text-coal" />
              <motion.p {...fade(0.65)} className="mt-7 max-w-xs text-lg leading-relaxed text-coal/80">
                Premium Branding, Printing, Packaging &amp; Corporate Gifting.
              </motion.p>

              <motion.ul {...fade(0.8)} className="mt-12 grid max-w-md grid-cols-4 divide-x divide-coal/20">
                {PILLARS.map(({ icon: Icon, label }) => (
                  <li key={label} className="group flex flex-col items-center gap-3 px-2 text-center first:pl-0 last:pr-0">
                    <Icon className="h-7 w-7 text-coal transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1} />
                    <span className="text-[10px] font-medium uppercase leading-snug tracking-[0.2em] text-coal/75">{label}</span>
                  </li>
                ))}
              </motion.ul>
            </div>

            <motion.div {...fade(0.95)} className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-coal/70">
              <span>www.inkelse.com</span>
              <span className="text-coal/30">·</span>
              <a href={`tel:${CONTACT.phoneHref}`} className="link-u pb-0.5">
                {CONTACT.phone}
              </a>
            </motion.div>
          </div>

          {/* Right: live flat-lay */}
          <motion.div
            initial={reduce ? false : { clipPath: 'inset(0 0 0 100%)' }}
            animate={{ clipPath: 'inset(0 0 0 0%)' }}
            transition={{ duration: 1.4, delay: 0.1, ease: EASE_OUT }}
            className="relative aspect-square sm:aspect-[4/3] lg:col-span-7 lg:aspect-auto"
          >
            <LivePhoto priority sizes="(min-width: 1024px) 58vw, 100vw" className="absolute inset-0">
              <span className="pointer-events-none absolute bottom-5 right-6 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-coal/60 lg:block">
                Hover the dots
              </span>
            </LivePhoto>
          </motion.div>
        </div>
      </section>

      {/* The board's black band */}
      <BrandBand />

      {/* Brand essentials */}
      <BrandEssentials />
    </>
  );
}

const PALETTE = [
  { name: 'Stone', hex: '#E6E1DA', text: 'text-coal' },
  { name: 'Paper', hex: '#F5F2ED', text: 'text-coal' },
  { name: 'Mute', hex: '#5C5750', text: 'text-sand-50' },
  { name: 'Coal', hex: '#111111', text: 'text-sand-50' },
];

function BrandEssentials() {
  return (
    <section aria-label="Brand essentials" className="bg-sand-100">
      <div className="mx-auto grid max-w-[90rem] gap-px bg-coal/10 lg:grid-cols-3">
        {/* Colour */}
        <Reveal className="bg-sand-100 p-8 md:p-12">
          <p className="label text-mute">Colour</p>
          <div className="mt-8 grid grid-cols-4 gap-2">
            {PALETTE.map((c) => (
              <div key={c.name} className="flex flex-col">
                <div className={`flex aspect-[3/4] items-end p-3 ring-1 ring-inset ring-coal/10 ${c.text}`} style={{ backgroundColor: c.hex }}>
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em]">{c.name}</span>
                </div>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-coal/60">{c.hex}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Type */}
        <Reveal delay={0.1} className="bg-sand-100 p-8 md:p-12">
          <p className="label text-mute">Typography</p>
          <p className="mt-8 text-[length:clamp(4rem,7vw,6rem)] font-light leading-none tracking-[-0.03em] text-coal">Aa</p>
          <p className="mt-6 text-lg text-coal">Montserrat — Light, Regular</p>
          <p className="mt-2 text-[11px] font-medium uppercase tracking-label text-coal/60">Tracked capitals for labels</p>
        </Reveal>

        {/* Logo */}
        <Reveal delay={0.2} className="bg-sand-100 p-8 md:p-12">
          <p className="label text-mute">Logo</p>
          <div className="mt-8 grid grid-cols-2 gap-2">
            <div className="flex aspect-[4/3] items-center justify-center bg-sand ring-1 ring-inset ring-coal/10">
              <span className="text-[15px] text-coal">
                <Logo variant="wordmark" />
              </span>
            </div>
            <div className="flex aspect-[4/3] items-center justify-center bg-coal">
              <span className="text-[15px] text-sand-50">
                <Logo variant="wordmark" />
              </span>
            </div>
            <div className="flex aspect-[4/3] items-center justify-center bg-coal">
              <Logo variant="monogram" className="h-12 w-12 text-sand-50" />
            </div>
            <div className="flex aspect-[4/3] items-center justify-center bg-sand ring-1 ring-inset ring-coal/10">
              <Logo variant="monogram" className="h-12 w-12 text-coal" />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-coal/10">
        <div className="mx-auto flex max-w-[90rem] flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center md:px-10 lg:px-14">
          <p className="text-2xl font-light text-coal md:text-3xl">Want this level of care on your brand?</p>
          <Link href="/contact" className="btn-dark group">
            Get a quote
            <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
