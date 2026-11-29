'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@inkora/brand';
import { FlatLay, type SCENES } from '@/components/art/FlatLay';
import { cn } from '@/lib/cn';

const SCENE_CYCLE: (keyof typeof SCENES)[] = ['gifting', 'stationery', 'merch', 'mail', 'hero'];

/**
 * ProjectsExplorer — the full work archive (different from the homepage teaser):
 * filter by service, then large alternating case rows with an illustration,
 * the brief, the challenge and the outcome at a glance.
 */
export function ProjectsExplorer() {
  const reduce = useReducedMotion();
  const filters = useMemo(() => ['All', ...Array.from(new Set(PROJECTS.flatMap((p) => p.services)))], []);
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.services.includes(filter));

  return (
    <section aria-label="All projects" className="bg-sand">
      {/* Filter bar */}
      <div className="sticky top-20 z-20 border-b border-coal/10 bg-sand/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[90rem] items-center gap-4 overflow-x-auto px-6 py-4 [scrollbar-width:none] md:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden">
          <span className="label shrink-0 text-mute">Filter</span>
          {filters.map((f) => {
            const count = f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.services.includes(f)).length;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  'inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors',
                  filter === f ? 'border-coal bg-coal text-sand-50' : 'border-coal/20 text-coal hover:border-coal/60',
                )}
              >
                {f}
                <span className={cn('text-[11px] tabular-nums', filter === f ? 'text-sand/60' : 'text-mute')}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Case rows */}
      <div className="mx-auto max-w-[90rem]">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const idx = PROJECTS.indexOf(p);
            const flip = i % 2 === 1;
            return (
              <motion.article
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group grid border-b border-coal/10 lg:grid-cols-12"
              >
                <Link
                  href={`/projects/${p.slug}`}
                  aria-label={`${p.title} — read the case study`}
                  className={cn('relative block min-h-[18rem] overflow-hidden lg:col-span-6 lg:min-h-[28rem]', flip && 'lg:order-2')}
                >
                  <FlatLay
                    scene={SCENE_CYCLE[idx % SCENE_CYCLE.length]}
                    interactive={false}
                    delay={0}
                    className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.2em] text-coal/60">
                    Case {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute bottom-6 right-6 flex items-stretch bg-sand-50 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.4)]">
                    <span className="w-8" style={{ backgroundColor: p.accent }} />
                    <span className="px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-coal">{p.industry}</span>
                  </span>
                </Link>

                <div className={cn('flex flex-col justify-center px-6 py-12 md:px-10 lg:col-span-6 lg:px-14 lg:py-16', flip && 'lg:order-1')}>
                  <p className="label text-mute">{p.client}</p>
                  <h2 className="mt-4 text-[length:clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-coal">
                    <Link href={`/projects/${p.slug}`} className="link-u pb-1 group-hover:[background-size:100%_1px]">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-coal/75">{p.summary}</p>

                  <dl className="mt-8 grid gap-6 border-t border-coal/10 pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="label text-mute">Challenge</dt>
                      <dd className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-coal/70">{p.challenge}</dd>
                    </div>
                    <div>
                      <dt className="label text-mute">Outcome</dt>
                      <dd className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-coal/70">{p.outcome}</dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-[11px] font-medium uppercase leading-relaxed tracking-[0.2em] text-mute">{p.services.join('  ·  ')}</p>
                    <Link href={`/projects/${p.slug}`} className="btn-line group/btn !min-h-11 !px-5">
                      Case study
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
