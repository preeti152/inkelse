'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { BoardScene, BOARD_SPOTS } from '@/components/art/BoardScene';

/** The scene is a square vector illustration (hotspot coordinates are % of it). */
const SCENE = { w: 1200, h: 1200 };

/** Interactive points on the flat-lay → the service each object represents. */
const HOTSPOTS = [
  { ...BOARD_SPOTS.box, label: 'Rigid gift box', service: 'Corporate gifting', href: '/services/corporate-gifting' },
  { ...BOARD_SPOTS.tote, label: 'Tote bag', service: 'Branded merchandise', href: '/services/corporate-gifting' },
  { ...BOARD_SPOTS.cards, label: 'Business cards', service: 'Printing', href: '/services/printing' },
  { ...BOARD_SPOTS.notebook, label: 'Notebook', service: 'Graphic design', href: '/services/graphic-design' },
  { ...BOARD_SPOTS.cup, label: 'Coffee cup', service: 'Event branding', href: '/services/event-branding' },
  { ...BOARD_SPOTS.tag, label: 'Swing tag', service: 'Packaging', href: '/services/packaging' },
  { ...BOARD_SPOTS.envelope, label: 'Envelope & seal', service: 'Stationery printing', href: '/services/printing' },
];

/**
 * LivePhoto — the brand flat-lay photograph, alive:
 *  • slow, continuous Ken Burns drift (zoom + pan)
 *  • 3D tilt toward the pointer
 *  • optional scroll parallax (pass a MotionValue)
 *  • pulsing hotspots on each object → hover for the name, click for the service
 *
 * The photo and its hotspots share one layer that keeps the photo's exact
 * aspect ratio and "covers" the frame (CSS container units), so hotspots stay
 * locked to their objects at every size, crop, zoom and tilt.
 */
export function LivePhoto({
  className,
  hotspots = true,
  parallaxY,
  children,
}: {
  className?: string;
  hotspots?: boolean;
  /** Optional vertical parallax (e.g. from useScroll), as a CSS length MotionValue. */
  parallaxY?: MotionValue<string>;
  /** Overlays rendered above the photo (e.g. a floating card). */
  children?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 55, damping: 16 });
  const spy = useSpring(py, { stiffness: 55, damping: 16 });
  const rotateX = useTransform(spy, (v) => v * -5);
  const rotateY = useTransform(spx, (v) => v * 6);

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

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn('relative overflow-hidden bg-sand-300 [container-type:size] [perspective:1400px]', className)}
    >
      {/* Tilt + parallax layer */}
      <motion.div style={{ rotateX, rotateY, y: parallaxY }} className="absolute inset-0">
        {/* Ken Burns drift */}
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0 }}
          animate={
            reduce
              ? { scale: 1, opacity: 1 }
              : { scale: [1, 1.035, 1.015, 1], x: ['0%', '-1%', '0.8%', '0%'], y: ['0%', '-0.8%', '0.6%', '0%'], opacity: 1 }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  opacity: { duration: 1.2 },
                  default: { duration: 32, repeat: Infinity, ease: 'easeInOut' },
                }
          }
        >
          {/* Aspect-locked "cover" box: photo + hotspots move as one */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: `max(104cqw, calc(104cqh * ${SCENE.w / SCENE.h}))`,
              aspectRatio: `${SCENE.w} / ${SCENE.h}`,
            }}
          >
            <div role="img" aria-label="Inkelse branded pieces on a stone table: gift box, tote bag, business cards, notebook, pen, coffee cup, swing tag and envelope with seal." className="absolute inset-0">
              <BoardScene className="h-full w-full" />
            </div>
            {hotspots && HOTSPOTS.map((h, i) => <Hotspot key={h.label} spot={h} index={i} reduce={!!reduce} />)}
          </div>
        </motion.div>
      </motion.div>

      {children}
    </div>
  );
}

function Hotspot({ spot, index, reduce }: { spot: (typeof HOTSPOTS)[number]; index: number; reduce: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="absolute z-10" style={{ left: `${spot.x}%`, top: `${spot.y}%` }}>
      <Link
        href={spot.href}
        aria-label={`${spot.label} — ${spot.service}`}
        onPointerEnter={() => setOpen(true)}
        onPointerLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="group relative -ml-[22px] -mt-[22px] flex h-11 w-11 items-center justify-center"
      >
        {!reduce && (
          <span
            className="absolute h-7 w-7 animate-ping rounded-full bg-sand-50/50"
            style={{ animationDuration: '2.4s', animationDelay: `${index * 0.35}s` }}
          />
        )}
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-sand-50 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.5)] ring-1 ring-coal/20 transition-transform duration-300 group-hover:scale-110">
          <span className="h-1.5 w-1.5 rounded-full bg-coal" />
        </span>
      </Link>

      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : 6 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none absolute left-4 top-4 whitespace-nowrap bg-coal px-3.5 py-2.5 text-sand-50 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.6)]"
      >
        <span className="block text-[13px] font-medium">{spot.label}</span>
        <span className="mt-0.5 flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-sand/60">
          {spot.service}
          <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
        </span>
      </motion.div>
    </div>
  );
}
