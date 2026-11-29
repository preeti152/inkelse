'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Hotel, Utensils, HeartPulse, Building2, Plane, GraduationCap, Rocket, PenTool, UserRound, Layers, PackageCheck } from 'lucide-react';
import { BRAND, INDUSTRIES, SERVICES } from '@inkora/brand';
import { Logo } from '@/components/brand/Logo';
import { ServiceIcon } from '@/components/brand/ServiceIcon';
import { MaskLines, Reveal, StaggerGroup, itemVariants } from '@/components/motion/Reveal';

const INDUSTRY_ICONS: Record<string, typeof Hotel> = {
  hotel: Hotel,
  utensils: Utensils,
  'heart-pulse': HeartPulse,
  building: Building2,
  plane: Plane,
  'graduation-cap': GraduationCap,
  rocket: Rocket,
};

/** Principles — each one restates something the studio already commits to elsewhere on the site. */
const PRINCIPLES = [
  { icon: PenTool, title: 'Design before print', body: 'Our studio designs it, you approve it — nothing goes to production until you sign off.' },
  { icon: UserRound, title: 'One point of contact', body: 'A single person owns your order from first message to delivery, and actually picks up the phone.' },
  { icon: Layers, title: 'Consistency everywhere', body: 'Cards, gifts, signs and boxes made under one roof, so your brand looks the same in every hand.' },
  { icon: PackageCheck, title: 'Delivered with care', body: 'Checked by hand, packed properly and shipped anywhere in India — on time.' },
];

/**
 * About page content — deliberately different from the homepage:
 * the meaning of the name, the in-house map, principles and industries.
 */
export function AboutContent() {
  return (
    <>
      <NameMeaning />
      <InHouseMap />
      <Principles />
      <IndustryGrid />
    </>
  );
}

/* ── 1. The name ─────────────────────────────────────────────── */
function NameMeaning() {
  return (
    <section aria-label="What Inkelse means" className="relative overflow-hidden bg-sand">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="label text-mute">The name</p>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-coal/75">{BRAND.story}</p>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <div className="grid items-end gap-6 sm:grid-cols-[auto_auto_1fr] sm:gap-10">
            <Reveal>
              <p className="text-[length:clamp(4rem,10vw,9rem)] font-light leading-none tracking-[-0.04em] text-coal">ink</p>
              <p className="mt-3 border-t border-coal/20 pt-3 label text-mute">The craft · print, paper, colour</p>
            </Reveal>
            <Reveal delay={0.1} className="hidden pb-10 sm:block">
              <span className="text-[length:clamp(2.5rem,5vw,4.5rem)] font-light text-coal/30">+</span>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-[length:clamp(4rem,10vw,9rem)] font-light leading-none tracking-[-0.04em] text-coal/35">else</p>
              <p className="mt-3 border-t border-coal/20 pt-3 label text-mute">Everything beyond it · design, gifting, experience</p>
            </Reveal>
          </div>
          <Reveal delay={0.3} className="mt-14 flex items-center gap-6 border-t border-coal/15 pt-8">
            <Logo variant="monogram" className="h-14 w-14 text-coal" />
            <div>
              <p className="text-3xl font-light lowercase tracking-wordmark text-coal md:text-4xl">{BRAND.name}</p>
              <p className="mt-1 label text-mute">Beyond ink. Beyond the screen.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── 2. In-house map ─────────────────────────────────────────── */
function InHouseMap() {
  const reduce = useReducedMotion();
  return (
    <section aria-label="Everything under one roof" className="bg-coal text-sand-50">
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="label text-sand/55">Under one roof</p>
          </Reveal>
          <MaskLines
            lines={['Six crafts.', 'One studio.']}
            className="mt-6 text-[length:clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.04] tracking-[-0.02em]"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-sand/70">
              Instead of juggling a printer, a gifting vendor, a sign maker and a designer, you work with one team that
              does all of it — and makes it all match.
            </p>
          </Reveal>
        </div>

        {/* Orbit diagram */}
        <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:col-span-7">
          <div className="absolute inset-[8%] rounded-full border border-sand/15" />
          <div className="absolute inset-[26%] rounded-full border border-dashed border-sand/15" />
          <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-sand-50 text-coal shadow-[0_0_0_10px_rgba(245,242,237,0.06)]">
            <Logo variant="monogram" className="h-12 w-12" />
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em]">Inkelse</span>
          </div>
          <motion.div
            className="absolute inset-[8%]"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          >
            {SERVICES.map((s, i) => {
              const a = (i / SERVICES.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <motion.div
                  key={s.id}
                  className="absolute"
                  style={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%` }}
                  animate={reduce ? undefined : { rotate: -360 }}
                  transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
                >
                  <Link
                    href={`/services/${s.slug}`}
                    className="group -ml-12 -mt-12 flex h-24 w-24 flex-col items-center justify-center gap-1.5 rounded-full border border-sand/20 bg-coal-800 text-center transition-colors hover:border-sand-50 hover:bg-sand-50 hover:text-coal"
                  >
                    <ServiceIcon name={s.icon} className="h-5 w-5" strokeWidth={1.25} />
                    <span className="px-2 text-[9px] font-medium uppercase leading-tight tracking-[0.14em]">{s.name}</span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── 3. Principles ───────────────────────────────────────────── */
function Principles() {
  return (
    <section aria-label="How we think" className="bg-sand-100">
      <div className="mx-auto max-w-[90rem] px-6 pt-20 md:px-10 md:pt-28 lg:px-14">
        <Reveal>
          <p className="label text-mute">How we think</p>
        </Reveal>
        <MaskLines
          lines={['Four principles', 'behind every order.']}
          className="mt-6 text-[length:clamp(2.25rem,4.6vw,4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-coal"
        />
      </div>
      <StaggerGroup className="mt-14 grid gap-px border-y border-coal/10 bg-coal/10 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((p, i) => (
          <motion.div key={p.title} variants={itemVariants} className="group relative overflow-hidden bg-sand-100 p-8 md:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -right-3 -top-6 text-[7rem] font-light leading-none text-coal/[0.05] transition-transform duration-700 group-hover:-translate-y-2">
              {String(i + 1).padStart(2, '0')}
            </span>
            <p.icon className="relative h-8 w-8 text-coal" strokeWidth={1} />
            <h3 className="relative mt-10 text-2xl font-normal tracking-tight text-coal">{p.title}</h3>
            <p className="relative mt-3 text-[15px] leading-relaxed text-coal/70">{p.body}</p>
          </motion.div>
        ))}
      </StaggerGroup>
    </section>
  );
}

/* ── 4. Industries ───────────────────────────────────────────── */
function IndustryGrid() {
  return (
    <section aria-label="Who we work with" className="bg-sand">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-6 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="label text-mute">Who we work with</p>
            <p className="mt-6 text-3xl font-light leading-snug text-coal md:text-4xl">Brands that care how they show up.</p>
          </Reveal>
        </div>
        <StaggerGroup className="grid grid-cols-2 gap-px bg-coal/10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = INDUSTRY_ICONS[ind.icon] ?? Building2;
            return (
              <motion.div
                key={ind.name}
                variants={itemVariants}
                className="group flex aspect-square flex-col justify-between bg-sand p-6 transition-colors duration-500 hover:bg-coal hover:text-sand-50"
              >
                <Icon className="h-7 w-7 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1} />
                <span className="text-lg font-light">{ind.name}</span>
              </motion.div>
            );
          })}
          <motion.div variants={itemVariants} className="flex aspect-square flex-col justify-between bg-coal p-6 text-sand-50">
            <Logo variant="monogram" className="h-8 w-8" />
            <Link href="/contact" className="text-lg font-light underline-offset-4 hover:underline">
              Yours next →
            </Link>
          </motion.div>
        </StaggerGroup>
      </div>
    </section>
  );
}
