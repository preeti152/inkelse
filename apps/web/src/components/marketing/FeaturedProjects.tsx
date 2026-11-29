'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PROJECTS, type Project } from '@inkora/brand';
import { Logo } from '@/components/brand/Logo';
import { FlatLay, type SCENES } from '@/components/art/FlatLay';
import { CropMarks, SheetMarker } from '@/components/print/PrintMarks';
import { Reveal, SectionHeading } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

/** A flat-lay scene that suits each case study (cycled by index). */
const CASE_SCENES: (keyof typeof SCENES)[] = ['gifting', 'stationery', 'merch', 'mail', 'stationery'];

/** Ink names for the project accent swatch (printer's-swatch label). */
const INK_NAME: Record<string, string> = {
  '#0AAEEC': 'Process Cyan',
  '#E91E63': 'Process Magenta',
  '#FFD600': 'Process Yellow',
};

/**
 * Selected work — recovered pinned horizontal gallery (desktop): the section
 * holds while case studies glide sideways as you scroll. Mobile / reduced
 * motion: native swipe carousel with snap points. Each case card carries its
 * own vector flat-lay, crop marks and an ink swatch in the project's accent.
 */
export function FeaturedProjects() {
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setPinned(mq.matches && !reduce);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduce]);

  return pinned ? <PinnedGallery /> : <SwipeGallery />;
}

function Heading() {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <SectionHeading tone="light" label="Selected work" lines={['Projects that', 'speak for us.']} />
      <Reveal delay={0.15} className="max-w-sm">
        <p className="text-lg leading-relaxed text-sand/70">
          Real branding work, delivered end-to-end — from the first sketch to the box on the doorstep.
        </p>
        <Link href="/projects" className="group mt-5 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.22em] text-sand-50">
          <span className="link-u pb-1 group-hover:[background-size:100%_1px]">All projects</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
        </Link>
      </Reveal>
    </div>
  );
}

function Cards() {
  return (
    <>
      {PROJECTS.map((p, i) => (
        <CaseCard key={p.slug} project={p} index={i} className="w-[84vw] shrink-0 snap-start sm:w-[34rem] lg:w-[40rem]" />
      ))}
      <NextCard />
    </>
  );
}

function PinnedGallery() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const t = setTimeout(measure, 400);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <section id="work" aria-label="Selected work" className="relative scroll-mt-20 bg-coal text-sand-50 supports-[overflow:clip]:overflow-clip">
      <div ref={wrapRef} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20">
          <motion.div ref={trackRef} style={{ x }} className="flex w-max items-stretch gap-6 pl-[max(3.5rem,calc((100vw_-_90rem)/2_+_3.5rem))] pr-14">
            {/* Opening panel: the heading travels with the gallery */}
            <div className="flex w-[30rem] shrink-0 flex-col justify-center pr-10">
              <SheetMarker n={6} title="Work" tone="light" className="mb-10" />
              <SectionHeading tone="light" label="Selected work" lines={['Projects that', 'speak for us.']} />
              <p className="mt-8 max-w-sm text-lg leading-relaxed text-sand/70">
                Real branding work, delivered end-to-end — from the first sketch to the box on the doorstep.
              </p>
              <Link href="/projects" className="group mt-6 inline-flex w-fit items-center gap-2 text-[12px] font-medium uppercase tracking-[0.22em] text-sand-50">
                <span className="link-u pb-1 group-hover:[background-size:100%_1px]">All projects</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </Link>
            </div>
            <Cards />
          </motion.div>
          <div className="mx-auto mt-8 flex w-full max-w-[90rem] items-center gap-4 px-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sand/45">Scroll</span>
            <span className="h-px flex-1 bg-sand/15">
              <ProgressFill progress={smooth} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sand/45">
              {String(PROJECTS.length).padStart(2, '0')} cases
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgressFill({ progress }: { progress: MotionValue<number> }) {
  return <motion.span style={{ scaleX: progress }} className="block h-full origin-left bg-sand-50" />;
}

function SwipeGallery() {
  return (
    <section id="work" aria-label="Selected work" className="scroll-mt-20 bg-coal py-20 text-sand-50 md:py-28">
      <div className="mx-auto max-w-[90rem] px-6 md:px-10">
        <SheetMarker n={6} title="Work" tone="light" className="mb-8" />
        <Heading />
      </div>
      <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] md:gap-6 md:px-10 [&::-webkit-scrollbar]:hidden">
        <Cards />
      </div>
    </section>
  );
}

/** Case-study card: vector flat-lay + crop marks + ink swatch + details. */
export function CaseCard({ project, index, className }: { project: Project; index: number; className?: string }) {
  const ink = INK_NAME[project.accent.toUpperCase()] ?? 'Spot colour';
  return (
    <Link href={`/projects/${project.slug}`} className={cn('group flex flex-col bg-coal-800 text-sand-50 transition-colors duration-500 hover:bg-coal-700', className)}>
      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-[42vh]">
        <FlatLay scene={CASE_SCENES[index % CASE_SCENES.length]} interactive={false} delay={0} className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
        <div className="pointer-events-none absolute inset-5 text-coal/40">
          <CropMarks inset={0} size={14} />
        </div>
        <span className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/60">
          Case {String(index + 1).padStart(2, '0')}
        </span>
        {/* Ink swatch */}
        <span className="absolute bottom-6 right-6 flex items-stretch bg-sand-50 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.4)]">
          <span className="w-10" style={{ backgroundColor: project.accent }} />
          <span className="px-3 py-2">
            <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-coal/50">Ink</span>
            <span className="block text-[11px] font-medium text-coal">{ink}</span>
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 md:p-9">
        <div className="flex items-center justify-between gap-4">
          <span className="label text-sand/55">{project.industry}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/25 transition-all duration-500 group-hover:rotate-45 group-hover:border-sand-50 group-hover:bg-sand-50 group-hover:text-coal">
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </span>
        </div>
        <p className="mt-5 text-[13px] text-sand/55">{project.client}</p>
        <h3 className="mt-1 text-[length:clamp(1.6rem,2.6vw,2.25rem)] font-light leading-tight tracking-[-0.015em] text-balance">{project.title}</h3>
        <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-sand/65">{project.summary}</p>
        <p className="mt-auto pt-6 text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-sand/45">
          {project.services.slice(0, 4).join('  ·  ')}
        </p>
      </div>
    </Link>
  );
}

function NextCard() {
  return (
    <Link
      href="/#contact"
      className="group relative flex w-[84vw] shrink-0 snap-start flex-col justify-between bg-sand p-8 text-coal sm:w-[26rem] md:p-10"
    >
      <Logo variant="monogram" className="h-12 w-12 text-coal" />
      <div>
        <p className="label text-mute">Your brand, next</p>
        <p className="mt-4 text-[length:clamp(1.8rem,3vw,2.6rem)] font-light leading-tight">Let&apos;s make something people keep.</p>
        <span className="mt-8 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.22em]">
          <span className="link-u pb-1 group-hover:[background-size:100%_1px]">Start a project</span>
          <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}

/** Typographic case tile (kept for compact listings). */
export function ProjectCard({
  project,
  index,
  featured = false,
  className,
}: {
  project: Project;
  index: number;
  featured?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        'group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden p-8 transition-colors duration-500 md:p-10',
        featured ? 'bg-sand text-coal lg:min-h-[38rem]' : 'bg-coal text-sand-50 hover:bg-sand-50 hover:text-coal',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-2 -top-6 select-none font-light leading-none tracking-tighter opacity-[0.07]',
          featured ? 'text-[14rem] md:text-[18rem]' : 'text-[9rem]',
        )}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="label relative opacity-70">{project.industry}</span>
      <div className="relative">
        <p className="text-[13px] opacity-60">{project.client}</p>
        <h3 className="mt-2 text-2xl font-normal leading-[1.08] tracking-[-0.015em] md:text-[1.75rem]">{project.title}</h3>
        <p className="mt-4 line-clamp-2 text-[15px] leading-relaxed opacity-70">{project.summary}</p>
      </div>
    </Link>
  );
}
