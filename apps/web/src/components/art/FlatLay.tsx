'use client';

import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { cn } from '@/lib/cn';
import { halftone } from '@/components/print/PrintMarks';
import { ART, type ArtKey } from './Objects';

/**
 * FlatLay — a living, vector flat-lay of Inkelse branded objects on a stone table.
 *
 *  • Objects are set down one by one on entry (drop + settle).
 *  • The pointer shifts each object by its own depth → real parallax.
 *  • Hover lifts an object (bigger, softer shadow) and shows what it is.
 *
 * Everything is SVG, so it is razor-sharp at any size and weighs a few KB.
 */

export type Item = {
  art: ArtKey;
  /** Position of the object's centre, in % of the scene. */
  x: number;
  y: number;
  /** Width in % of the scene width. */
  w: number;
  rot?: number;
  /** Parallax depth 0–1 (higher = closer = moves more). */
  depth?: number;
  label?: string;
};

export const SCENES: Record<string, Item[]> = {
  hero: [
    { art: 'tote', x: 86, y: 24, w: 34, rot: 18, depth: 0.25, label: 'Tote bag · Merch & kits' },
    { art: 'box', x: 46, y: 22, w: 44, rot: 14, depth: 0.5, label: 'Rigid gift box · Corporate gifting' },
    { art: 'cards', x: 14, y: 43, w: 24, rot: 10, depth: 0.7, label: 'Business cards · Printing' },
    { art: 'notebook', x: 44, y: 66, w: 27, rot: 8, depth: 0.6, label: 'Notebook · Stationery' },
    { art: 'pen', x: 20, y: 70, w: 3.6, rot: 24, depth: 0.85 },
    { art: 'cup', x: 71, y: 64, w: 18, rot: -4, depth: 0.8, label: 'Coffee cup · Event branding' },
    { art: 'tag', x: 87, y: 78, w: 14, rot: -12, depth: 0.9, label: 'Swing tag · Packaging' },
    { art: 'envelope', x: 22, y: 92, w: 30, rot: 10, depth: 0.55, label: 'Envelope & seal · Stationery' },
  ],
  stationery: [
    { art: 'letterhead', x: 30, y: 46, w: 38, rot: -6, depth: 0.3, label: 'Letterhead' },
    { art: 'notebook', x: 64, y: 50, w: 36, rot: 7, depth: 0.55, label: 'Notebook' },
    { art: 'cards', x: 30, y: 84, w: 34, rot: 6, depth: 0.8, label: 'Business cards' },
    { art: 'pen', x: 88, y: 42, w: 4.5, rot: 18, depth: 0.9 },
  ],
  gifting: [
    { art: 'box', x: 46, y: 40, w: 66, rot: -8, depth: 0.4, label: 'Rigid gift box' },
    { art: 'tag', x: 84, y: 72, w: 18, rot: 14, depth: 0.85, label: 'Swing tag' },
    { art: 'envelope', x: 30, y: 82, w: 40, rot: 6, depth: 0.65, label: 'Note & seal' },
  ],
  merch: [
    { art: 'tote', x: 36, y: 48, w: 52, rot: -6, depth: 0.35, label: 'Tote bag' },
    { art: 'cup', x: 76, y: 58, w: 26, rot: 6, depth: 0.75, label: 'Coffee cup' },
    { art: 'tag', x: 82, y: 22, w: 16, rot: -14, depth: 0.9, label: 'Swing tag' },
  ],
  mail: [
    { art: 'envelope', x: 46, y: 46, w: 62, rot: -7, depth: 0.45, label: 'Envelope & seal' },
    { art: 'cards', x: 74, y: 76, w: 36, rot: 9, depth: 0.8, label: 'Business cards' },
    { art: 'pen', x: 14, y: 60, w: 5, rot: -20, depth: 0.9 },
  ],
};

export function FlatLay({
  scene = 'hero',
  items,
  className,
  delay = 0.2,
  interactive = true,
  grain = true,
  label,
}: {
  scene?: keyof typeof SCENES;
  items?: Item[];
  className?: string;
  delay?: number;
  interactive?: boolean;
  grain?: boolean;
  /** Screen-reader description; defaults to listing the objects shown. */
  label?: string;
}) {
  const reduce = useReducedMotion();
  const list = items ?? SCENES[scene] ?? SCENES.hero;
  const [hover, setHover] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  // Objects are set down when the table scrolls into view (not at page load).
  const seen = useInView(rootRef, { once: true, margin: '-10% 0px' });
  const play = seen || !!reduce;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 50, damping: 15 });
  const sy = useSpring(py, { stiffness: 50, damping: 15 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={
        label ??
        `Flat-lay of Inkelse branded pieces: ${list
          .map((it) => it.label?.split(' · ')[0])
          .filter(Boolean)
          .join(', ')}`
      }
      onPointerMove={onMove}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
        setHover(null);
      }}
      className={cn('relative overflow-hidden bg-[#E3DDD5]', className)}
    >
      {/* Table: soft studio light + very faint halftone */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(85%_70%_at_20%_10%,rgba(255,255,255,0.65),transparent_60%),radial-gradient(70%_60%_at_100%_100%,rgba(0,0,0,0.08),transparent_70%)]" />
      {grain && <div aria-hidden="true" className="absolute inset-0 opacity-60" style={halftone('rgba(17,17,17,0.035)', 7)} />}

      {list.map((it, i) => (
        <FlatItem
          key={`${it.art}-${i}`}
          item={it}
          index={i}
          delay={delay}
          reduce={!!reduce}
          play={play}
          sx={sx}
          sy={sy}
          active={hover === i}
          dimmed={hover !== null && hover !== i}
          onEnter={() => interactive && it.label && setHover(i)}
          onLeave={() => setHover(null)}
        />
      ))}
    </div>
  );
}

function FlatItem({
  item,
  index,
  delay,
  reduce,
  play,
  sx,
  sy,
  active,
  dimmed,
  onEnter,
  onLeave,
}: {
  item: Item;
  index: number;
  delay: number;
  reduce: boolean;
  play: boolean;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  active: boolean;
  dimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const Art = ART[item.art];
  const depth = item.depth ?? 0.5;
  // Stagger only the entrance; hovers afterwards respond immediately.
  const [landed, setLanded] = useState(false);
  const x = useTransform(sx, (v) => v * depth * -36);
  const y = useTransform(sy, (v) => v * depth * -28);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        width: `${item.w}%`,
        x,
        y,
        zIndex: active ? 50 : Math.round(depth * 10),
      }}
    >
      {/* Plain wrapper centres the object (framer owns the inner element's transform) */}
      <div className="relative -translate-x-1/2 -translate-y-1/2">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: -40, scale: 1.08, rotate: (item.rot ?? 0) - 6 }}
        animate={
          play
            ? { opacity: dimmed ? 0.55 : 1, y: active ? -10 : 0, scale: active ? 1.05 : 1, rotate: item.rot ?? 0 }
            : { opacity: 0, y: -40, scale: 1.08, rotate: (item.rot ?? 0) - 6 }
        }
        transition={{
          opacity: { duration: 0.4 },
          default: { type: 'spring', stiffness: 120, damping: 16, delay: reduce || landed ? 0 : delay + index * 0.09 },
        }}
        onAnimationComplete={() => {
          if (play && !landed) setLanded(true);
        }}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        style={{
          filter: active
            ? 'drop-shadow(0 34px 30px rgba(0,0,0,0.32)) drop-shadow(0 8px 8px rgba(0,0,0,0.18))'
            : 'drop-shadow(0 16px 18px rgba(0,0,0,0.26)) drop-shadow(0 3px 4px rgba(0,0,0,0.16))',
          transition: 'filter 400ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <Art className="block h-auto w-full" />
      </motion.div>

      {item.label && (
        <div className="pointer-events-none absolute inset-x-0 top-full z-50 mt-2 flex justify-center">
          <motion.span
            initial={false}
            animate={{ opacity: active ? 1 : 0, y: active ? 0 : 6 }}
            transition={{ duration: 0.25 }}
            className="whitespace-nowrap bg-coal px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-sand-50"
          >
            {item.label}
          </motion.span>
        </div>
      )}
      </div>
    </motion.div>
  );
}
