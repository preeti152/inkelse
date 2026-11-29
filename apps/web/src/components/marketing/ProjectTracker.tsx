'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PROCESS_STEPS } from '@inkora/brand';
import { Logo } from '@/components/brand/Logo';
import { SlugLine } from '@/components/print/PrintMarks';
import { cn } from '@/lib/cn';

/**
 * ProjectTracker — recovered from an earlier version and redrawn in the brand
 * board's language. Auto-plays through the real process steps while visible;
 * clicking a step pauses the demo and shows that step's detail.
 */
export function ProjectTracker({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: '-20% 0px' });
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const total = PROCESS_STEPS.length;

  useEffect(() => {
    if (reduce || manual || !visible) return;
    const t = setInterval(() => setActive((i) => (i + 1) % (total + 1)), 1800);
    return () => clearInterval(t);
  }, [reduce, manual, visible, total]);

  const delivered = active >= total;
  const shown = PROCESS_STEPS[Math.min(active, total - 1)];

  return (
    <div ref={ref} className={cn('relative flex flex-col bg-coal p-7 text-sand-50 md:p-10', className)}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="label text-sand/50">Live project</p>
          <p className="mt-3 text-2xl font-light tracking-tight">Brand launch kit</p>
          <p className="mt-1 text-sm text-sand/50">Cards · Letterheads · Gift boxes · Standees</p>
        </div>
        <Logo variant="monogram" className="h-10 w-10 shrink-0 text-sand-50" />
      </div>

      {/* Progress rule */}
      <div className="mt-8 h-px bg-sand/15">
        <motion.div
          className="h-full origin-left bg-sand-50"
          animate={{ scaleX: delivered ? 1 : (active + 0.5) / total }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <ol className="mt-6 grid grid-cols-5 gap-2">
        {PROCESS_STEPS.map((s, i) => {
          const done = i < active;
          const current = i === active;
          return (
            <li key={s.step}>
              <button
                type="button"
                onClick={() => {
                  setManual(true);
                  setActive(i);
                }}
                aria-pressed={current}
                aria-label={`Step ${s.step}: ${s.title}`}
                className="group flex w-full flex-col items-start gap-2 text-left"
              >
                <span
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full border text-xs transition-all duration-500',
                    done && 'border-sand-50 bg-sand-50 text-coal',
                    current && 'border-sand-50 text-sand-50 shadow-[0_0_0_4px_rgba(245,242,237,0.12)]',
                    !done && !current && 'border-sand/25 text-sand/45 group-hover:border-sand/60',
                  )}
                >
                  {done ? <Check className="h-4 w-4" strokeWidth={2} /> : s.step}
                </span>
                <span className={cn('hidden text-[11px] uppercase tracking-[0.16em] transition-colors sm:block', done || current ? 'text-sand-50' : 'text-sand/40')}>
                  {s.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 min-h-[5.5rem] border-t border-sand/15 pt-6" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={delivered ? 'done' : shown.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <p className="label text-sand/50">{delivered ? 'Status' : `Step ${String(shown.step).padStart(2, '0')}`}</p>
            <p className="mt-2 text-lg font-light leading-relaxed text-sand-50">
              {delivered ? 'Delivered — packed with care, on time, anywhere in India.' : shown.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-auto flex items-center justify-between pt-6">
        <SlugLine className="text-sand/35">Job · Inkelse · Tracker</SlugLine>
        {manual && (
          <button type="button" onClick={() => setManual(false)} className="text-[11px] uppercase tracking-[0.18em] text-sand/60 underline-offset-4 hover:text-sand-50 hover:underline">
            Replay
          </button>
        )}
      </div>
    </div>
  );
}
