'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { MessageSquare, FileText, PenTool, Factory, Truck } from 'lucide-react';
import { PROCESS_STEPS } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { ProjectTracker } from './ProjectTracker';
import { Reveal, SectionHeading, StaggerGroup, itemVariants } from '@/components/motion/Reveal';

const STEP_ICONS = [MessageSquare, FileText, PenTool, Factory, Truck];

/**
 * Section — Process. Split intro (heading + live project tracker), then five
 * columns on a single rule that draws itself across as the section scrolls by.
 */
export function HowWeWork() {
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: railRef, offset: ['start 85%', 'end 60%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <Stage id="process" tone="paper" divider>
      <div className="mx-auto grid max-w-[90rem] items-stretch gap-10 px-6 pt-20 md:px-10 md:pt-24 lg:grid-cols-12 lg:px-14">
        <div className="flex flex-col justify-end lg:col-span-6">
          <SectionHeading label="How we work" lines={['Five steps.', 'Zero guesswork.']} />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-coal/75">
              From first message to doorstep delivery — clear steps, transparent pricing and one person who owns your
              order end-to-end.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-6">
          <ProjectTracker className="h-full min-h-[26rem]" />
        </Reveal>
      </div>

      <div ref={railRef} className="mx-auto max-w-[90rem] px-6 pb-20 pt-16 md:px-10 md:pb-24 lg:px-14">
        {/* The rule */}
        <div aria-hidden="true" className="relative ml-8 hidden h-px bg-coal/15 lg:block">
          <motion.div className="absolute inset-0 origin-left bg-coal" style={{ scaleX: reduce ? 1 : draw }} />
        </div>

        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:-mt-8 lg:grid-cols-5 lg:gap-6">
          {PROCESS_STEPS.map((s, i) => {
            const Icon = STEP_ICONS[i] ?? MessageSquare;
            return (
              <motion.div key={s.step} variants={itemVariants} className="group flex gap-5 lg:flex-col lg:gap-0">
                {/* Node on the rule */}
                <span className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-coal/20 bg-sand-100 text-coal transition-all duration-500 group-hover:border-coal group-hover:bg-coal group-hover:text-sand-50">
                  <Icon className="h-6 w-6" strokeWidth={1.25} />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-coal text-[10px] font-medium text-sand-50 transition-colors group-hover:bg-sand-50 group-hover:text-coal">
                    {i + 1}
                  </span>
                </span>
                {/* Card */}
                <div className="flex-1 border border-coal/10 bg-sand-50/60 p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:border-coal/25 group-hover:bg-sand-50 group-hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)] lg:mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">Step {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 text-xl font-normal tracking-tight text-coal">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-coal/70">{s.description}</p>
                </div>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </Stage>
  );
}
