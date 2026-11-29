'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, PenTool, Printer, Package, Gift, MessageCircle } from 'lucide-react';
import { BRAND, CONTACT, getWhatsAppUrl } from '@inkora/brand';
import { EASE_OUT } from '@/components/motion/Reveal';
import { FlatLay } from '@/components/art/FlatLay';
import { ColorBar, CropMarks, RegistrationMark, SlugLine } from '@/components/print/PrintMarks';

const PILLARS = [
  { icon: PenTool, label: 'Design' },
  { icon: Printer, label: 'Print' },
  { icon: Package, label: 'Packaging' },
  { icon: Gift, label: 'Corporate gifting' },
];

const LINES = ['Design.', 'Print.', 'Build Brands.'];

/**
 * Section 1 — Hero as "Proof 01".
 * Left: the board's typography framed by crop marks; each headline line slips
 * into CMYK misregistration on hover. Right: a live vector flat-lay of the
 * brand objects (drop-in, depth parallax, hover-to-lift with labels).
 */
export function HeroInkelse() {
  const reduce = useReducedMotion();

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE_OUT },
  });

  return (
    <div className="relative bg-sand pt-20">
      <div className="studio-light paper relative grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
        {/* ── Copy ─────────────────────────────────────────── */}
        <div className="relative z-10 flex flex-col justify-center px-6 pb-14 pt-14 md:px-10 lg:col-span-6 lg:py-16 lg:pl-14 lg:pr-10 xl:pl-20">
          <motion.div {...fade(0)} className="flex items-center gap-4">
            <ColorBar compact />
            <p className="label text-mute">{BRAND.description}</p>
          </motion.div>

          {/* Headline framed by crop marks */}
          <div className="relative mt-10 w-fit py-2 pr-6 text-coal/35">
            <CropMarks inset={10} />
            <h1 className="text-[length:clamp(2.75rem,4.6vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.03em] text-coal">
              <span className="sr-only">{LINES.join(' ')}</span>
              {LINES.map((line, i) => (
                <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="misreg block w-fit cursor-default"
                    initial={reduce ? false : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE_OUT }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <motion.span {...fade(0.6)} className="rule mt-10 text-coal" />

          <motion.p {...fade(0.7)} className="mt-8 max-w-md text-lg leading-relaxed text-coal/75 md:text-xl">
            Premium branding, printing, packaging &amp; corporate gifting — designed in-house, delivered across India.
          </motion.p>

          <motion.div {...fade(0.8)} className="mt-10 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-dark group">
              Get a quote
              <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.5} />
            </Link>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-line">
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              WhatsApp
            </a>
          </motion.div>

          {/* Pillars with vertical dividers */}
          <motion.ul {...fade(0.95)} className="mt-14 grid max-w-xl grid-cols-4 divide-x divide-coal/15">
            {PILLARS.map(({ icon: Icon, label }) => (
              <li key={label} className="group flex flex-col items-center gap-3 px-2 text-center first:pl-0 last:pr-0">
                <Icon className="h-7 w-7 text-coal transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1} />
                <span className="text-[10px] font-medium uppercase leading-snug tracking-[0.2em] text-coal/70 sm:text-[11px]">
                  {label}
                </span>
              </li>
            ))}
          </motion.ul>

          <motion.div {...fade(1.05)} className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-coal/65">
            <a href={`tel:${CONTACT.phoneHref}`} className="link-u pb-0.5">
              {CONTACT.phone}
            </a>
            <span className="text-coal/30">·</span>
            <a href={`mailto:${CONTACT.email}`} className="link-u pb-0.5">
              {CONTACT.email}
            </a>
          </motion.div>
          <SlugLine className="mt-6">Inkelse · Proof 01 · {CONTACT.address.city} · C M Y K · 100%</SlugLine>
        </div>

        {/* ── Live vector flat-lay ─────────────────────────── */}
        <motion.div
          initial={reduce ? false : { clipPath: 'inset(0 0 0 100%)' }}
          animate={{ clipPath: 'inset(0 0 0 0%)' }}
          transition={{ duration: 1.3, delay: 0.05, ease: EASE_OUT }}
          className="relative aspect-[4/5] sm:aspect-[4/3] lg:col-span-6 lg:aspect-auto"
        >
          <FlatLay scene="hero" delay={0.6} className="absolute inset-0" />
          <RegistrationMark className="absolute right-5 top-5 h-6 w-6 text-coal/50" />
          <RegistrationMark className="absolute bottom-5 left-5 h-6 w-6 text-coal/50" />
          <div className="pointer-events-none absolute bottom-6 right-6 hidden items-center gap-3 lg:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-coal/55">Hover the objects</span>
            <ColorBar />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
