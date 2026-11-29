'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, PenTool, Printer, Package, Gift, MessageCircle } from 'lucide-react';
import { BRAND, CONTACT, getWhatsAppUrl } from '@inkora/brand';
import { MaskLines, EASE_OUT } from '@/components/motion/Reveal';
import { BusinessCard3D } from '@/components/three/BusinessCard3D';

const PILLARS = [
  { icon: PenTool, label: 'Design' },
  { icon: Printer, label: 'Print' },
  { icon: Package, label: 'Packaging' },
  { icon: Gift, label: 'Corporate gifting' },
];

/**
 * Section 1 — Hero, composed like the brand board.
 * Left: tagline, "Design. Print. Build Brands.", rule, subline, CTAs, pillars.
 * Right: the branded flat-lay as a physical surface — it tilts in 3D toward
 * the pointer, while a real 3D business card floats above it at a different depth.
 */
export function HeroInkelse() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '3%']);

  // Pointer → table tilt
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 60, damping: 16 });
  const spy = useSpring(py, { stiffness: 60, damping: 16 });
  const tiltX = useTransform(spy, (v) => v * -5);
  const tiltY = useTransform(spx, (v) => v * 6);
  const cardX = useTransform(spx, (v) => v * 28);
  const cardY = useTransform(spy, (v) => v * 20);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE_OUT },
  });

  return (
    <div ref={ref} className="relative bg-sand pt-20">
      <div className="studio-light paper relative grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12">
        {/* ── Copy ─────────────────────────────────────────── */}
        <div className="relative z-10 flex flex-col justify-center px-6 pb-14 pt-14 md:px-10 lg:col-span-6 lg:py-16 lg:pl-14 lg:pr-10 xl:pl-20">
          <motion.p {...fade(0)} className="label text-mute">
            {BRAND.description}
          </motion.p>

          <MaskLines
            as="h1"
            inView={false}
            delay={0.15}
            lines={['Design.', 'Print.', 'Build Brands.']}
            className="mt-8 text-[length:clamp(2.75rem,4.6vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.03em] text-coal"
          />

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

          <motion.p {...fade(1.05)} className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-coal/65">
            <a href={`tel:${CONTACT.phoneHref}`} className="link-u pb-0.5">
              {CONTACT.phone}
            </a>
            <span className="text-coal/30">·</span>
            <a href={`mailto:${CONTACT.email}`} className="link-u pb-0.5">
              {CONTACT.email}
            </a>
          </motion.p>
        </div>

        {/* ── Flat-lay as a 3D surface ─────────────────────── */}
        <motion.div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          initial={reduce ? false : { clipPath: 'inset(0 0 0 100%)' }}
          animate={{ clipPath: 'inset(0 0 0 0%)' }}
          transition={{ duration: 1.4, delay: 0.1, ease: EASE_OUT }}
          className="relative aspect-square overflow-hidden bg-sand-300 [perspective:1400px] sm:aspect-[4/3] lg:col-span-6 lg:aspect-auto"
        >
          <motion.div style={{ y: imageY, rotateX: tiltX, rotateY: tiltY, scale: 1.02 }} className="absolute inset-[-3.5%_-1.5%]">
            <motion.div
              initial={reduce ? false : { scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.2, delay: 0.1, ease: EASE_OUT }}
              className="absolute inset-0"
            >
              <Image quality={90}
                src="/images/brand/hero-flatlay.jpg"
                alt="Inkelse branded stationery flat-lay: gift box, business cards, notebook, coffee cup, envelope with seal, swing tag and tote bag in matte black and stone."
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>

          {/* Floating 3D card (desktop) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 1.2, delay: 1.1, ease: EASE_OUT }}
            className="absolute bottom-10 left-10 hidden w-[17rem] lg:block xl:w-[19rem]"
          >
            <motion.div style={{ x: cardX, y: cardY }}>
              <BusinessCard3D />
            </motion.div>
          </motion.div>

          {/* Scroll cue */}
          <div className="pointer-events-none absolute bottom-8 right-8 hidden items-center gap-3 lg:flex">
            <span className="label text-coal/70 [writing-mode:vertical-rl]">Scroll</span>
            <span className="relative h-16 w-px overflow-hidden bg-coal/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-6 bg-coal"
                animate={reduce ? undefined : { y: [-24, 64] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
