'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Gem, Headset, Layers, Sparkles, Truck, Zap } from 'lucide-react';
import { WHY_INKELSE } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { Reveal, SectionHeading, StaggerGroup, itemVariants } from '@/components/motion/Reveal';

const ICONS: Record<string, typeof Zap> = {
  zap: Zap,
  gem: Gem,
  headset: Headset,
  truck: Truck,
  layers: Layers,
  sparkles: Sparkles,
};

/**
 * Why Inkelse — the FAQ's calm structure: a sticky heading column on the left,
 * the six reasons on the right as a two-column hairline grid. Each cell is a
 * thin line icon, a number, a title and one line of copy; hover lifts it onto
 * a paper panel and inks the icon. No illustrations, no empty tiles.
 */
export function WhyInkelse() {
  return (
    <Stage id="why" tone="paper" divider>
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:px-14">
        {/* Heading column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading label="Why Inkelse" lines={['Why brands', 'choose us.']} />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-coal/75">
                One accountable partner, an in-house design studio and production we check by hand — so every piece
                arrives <span className="text-coal">exactly as approved.</span>
              </p>
              <Link href="/contact" className="btn-dark group mt-10">
                Talk to the studio
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Reasons grid */}
        <StaggerGroup className="grid border-t border-coal/15 sm:grid-cols-2 lg:col-span-7">
          {WHY_INKELSE.map((w, i) => {
            const Icon = ICONS[w.icon] ?? Sparkles;
            return (
              <motion.div
                key={w.title}
                variants={itemVariants}
                className="group border-b border-coal/15 px-2 py-8 transition-[background-color,box-shadow] duration-500 hover:bg-sand-50 hover:shadow-[0_18px_40px_-28px_rgba(17,17,17,0.35)] sm:px-6 sm:odd:border-r md:py-10"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-coal/20 transition-colors duration-500 group-hover:border-coal group-hover:bg-coal">
                    <Icon
                      aria-hidden="true"
                      className="h-[18px] w-[18px] text-coal transition-colors duration-500 group-hover:text-sand-50"
                      strokeWidth={1.25}
                    />
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.2em] text-mute transition-colors group-hover:text-coal">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-light tracking-tight text-coal md:text-2xl">{w.title}</h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-coal/70">{w.description}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </Stage>
  );
}
