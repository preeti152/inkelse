'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { ServiceIcon } from '@/components/brand/ServiceIcon';
import { Reveal, SectionHeading, StaggerGroup, itemVariants } from '@/components/motion/Reveal';
import { SERVICE_ART } from '@/lib/brand-images';
import { ObjectTile } from '@/components/art/ObjectTile';

/**
 * Section 3 — Services as an editorial index: large numbered rows that fill
 * with coal from the bottom on hover while the service's photograph follows
 * the cursor. On touch screens each row shows its thumbnail inline.
 */
export function Services() {
  return (
    <Stage id="services" tone="paper">
      {/* Header row */}
      <div className="mx-auto grid max-w-[90rem] gap-10 px-6 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:px-14">
        <SectionHeading className="lg:col-span-7" label="What we do" lines={['One studio.', 'Every brand touchpoint.']} />
        <Reveal delay={0.15} className="flex flex-col justify-end lg:col-span-5">
          <p className="text-lg leading-relaxed text-coal/75">
            Six crafts under one roof — so your cards, gifts, signs and boxes all look like they came from the same
            brand. Because they did.
          </p>
          <Link href="/services" className="group mt-6 inline-flex w-fit items-center gap-2 text-[12px] font-medium uppercase tracking-[0.22em] text-coal">
            <span className="link-u pb-1 group-hover:[background-size:100%_1px]">All services</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>

      <ServiceIndex />
    </Stage>
  );
}

/**
 * Numbered service rows. Each row carries its crisp vector object inline (same
 * on phone and laptop — nothing floats over the text). Hover fills the row with
 * coal from the bottom, lifts the object and turns the arrow.
 */
export function ServiceIndex() {
  return (
    <ul className="relative border-t border-coal/10">
      {SERVICES.map((s, i) => {
        const thumb = SERVICE_ART[s.slug];
        return (
          <li key={s.id} className="border-b border-coal/10">
            <Link href={`/services/${s.slug}`} className="group relative block overflow-hidden">
              {/* Coal fill rising on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-coal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
              />
              <div className="relative mx-auto grid max-w-[90rem] grid-cols-12 items-center gap-4 px-6 py-5 transition-colors duration-500 group-hover:text-sand-50 group-focus-visible:text-sand-50 md:px-10 md:py-6 lg:px-14">
                <span className="col-span-2 text-[11px] font-medium tracking-[0.2em] text-mute transition-colors group-hover:text-sand/60 md:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {thumb && (
                  <span className="relative col-span-3 aspect-[4/3] overflow-hidden ring-1 ring-inset ring-coal/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-2 group-hover:scale-105 sm:col-span-2">
                    <ObjectTile art={thumb.art} scale={0.66} />
                  </span>
                )}
                <span className="col-span-7 flex items-center gap-4 sm:col-span-8 lg:col-span-4">
                  <span className="text-[length:clamp(1.5rem,3.2vw,3rem)] font-light leading-none tracking-[-0.02em]">{s.name}</span>
                </span>
                <span className="col-span-12 hidden text-[15px] leading-relaxed text-coal/65 transition-colors group-hover:text-sand/75 lg:col-span-4 lg:block">
                  {s.description}
                  <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-sand/50">
                    {s.offerings.slice(0, 3).join('  ·  ')}
                  </span>
                </span>
                <span className="col-span-12 hidden justify-end lg:col-span-1 lg:flex">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-coal/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-sand/40">
                    <ArrowUpRight className="h-5 w-5" strokeWidth={1.25} />
                  </span>
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** The six-service photo grid (hairlines, no gaps). Shared by the homepage and /services. */
export function ServiceGrid() {
  return (
    <StaggerGroup className="grid gap-px border-y border-coal/10 bg-coal/10 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => {
        const img = SERVICE_ART[s.slug];
        return (
          <motion.div key={s.id} variants={itemVariants} className="bg-sand-100">
            <Link href={`/services/${s.slug}`} className="group flex h-full flex-col">
              <div className="relative aspect-[16/10] overflow-hidden">
                {img && <ObjectTile art={img.art} label={img.alt} scale={0.55} />}
                <span className="absolute left-5 top-5 bg-sand-50/90 px-2.5 py-1 text-[11px] font-medium tracking-[0.2em] text-coal backdrop-blur">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-9">
                <div className="flex items-center gap-3">
                  <ServiceIcon name={s.icon} className="h-5 w-5 text-coal" strokeWidth={1.25} />
                  <h3 className="text-2xl font-normal tracking-tight text-coal">
                    <span className="link-u pb-0.5 group-hover:[background-size:100%_1px]">{s.name}</span>
                  </h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-coal/70">{s.description}</p>
                <p className="mt-5 text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-mute">
                  {s.offerings.slice(0, 3).join('  ·  ')}
                </p>
                <span className="mt-auto flex items-center justify-between pt-8 text-[12px] font-medium uppercase tracking-[0.22em] text-coal">
                  Explore
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-coal/20 transition-colors duration-300 group-hover:border-coal group-hover:bg-coal group-hover:text-sand">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </StaggerGroup>
  );
}
