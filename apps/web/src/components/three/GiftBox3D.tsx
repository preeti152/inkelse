'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { RotateCcw, RotateCw } from 'lucide-react';
import { BRAND } from '@inkora/brand';
import { cn } from '@/lib/cn';

export type BoxFinish = { face: string; edge: string; ink: string };

/**
 * GiftBox3D — a real three-dimensional rigid gift box built with CSS 3D
 * transforms (no WebGL, no images): base tray + lift-off lid, shaded faces,
 * foil wordmark and k seal on the lid, an insert card inside.
 *
 * Interaction: drag (mouse/touch) to turn it, rotate buttons for keyboard
 * users, gentle idle drift (disabled for reduced motion).
 */
export function GiftBox3D({
  finish,
  open = false,
  details = [],
  foil,
  className,
}: {
  finish: BoxFinish;
  /** Foil colour for wordmark, seal and ribbon. Omit or empty colour = tone-on-tone ink. */
  foil?: { color: string; sheen: string };
  open?: boolean;
  /** Selected detail labels — changes small visual cues (emboss, ribbon, seal). */
  details?: readonly string[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const rotY = useMotionValue(-32);
  const rotX = useMotionValue(-32);
  const sy = useSpring(rotY, { stiffness: 70, damping: 18 });
  const sx = useSpring(rotX, { stiffness: 70, damping: 18 });
  const transform = useTransform([sx, sy], ([x, y]) => `rotateX(${x}deg) rotateY(${y}deg)`);

  const drag = useRef<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  // Idle drift
  useEffect(() => {
    if (reduce || dragging) return;
    let raf = 0;
    const tick = () => {
      rotY.set(rotY.get() + 0.06);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, dragging, rotY]);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    drag.current = { x: e.clientX, y: e.clientY };
    rotY.set(rotY.get() + dx * 0.45);
    rotX.set(Math.max(-70, Math.min(-4, rotX.get() - dy * 0.35)));
  };
  const onUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const has = (d: string) => details.includes(d);
  const ink = foil?.color || finish.ink;

  // Geometry (px) — scaled responsively via the wrapper's CSS scale.
  const W = 300;
  const D = 210;
  const H = 120;
  const L = 42; // lid lip height
  const shade = (pct: number) => `linear-gradient(rgba(0,0,0,${pct}), rgba(0,0,0,${pct}))`;

  const face = (w: number, h: number, t: string, bg: string, extra?: React.ReactNode, cls?: string) => (
    <div
      className={cn('absolute left-1/2 top-1/2 [backface-visibility:hidden]', cls)}
      style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform: t, background: bg }}
    >
      {extra}
    </div>
  );

  const base = finish.face;
  const edge = finish.edge;

  return (
    <div className={cn('relative select-none', className)}>
      <div
        role="img"
        aria-label={`3D ${BRAND.nameDisplay} gift box${open ? ', lid open' : ''}. Drag to rotate.`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={cn('relative flex h-full w-full touch-none items-center justify-center [perspective:1600px]', dragging ? 'cursor-grabbing' : 'cursor-grab')}
      >
        {/* Floor shadow */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[62%] h-16 w-[24rem] -translate-x-1/2 rounded-[100%] bg-black/30 blur-2xl"
        />

        <div className="scale-[0.72] sm:scale-95 lg:scale-[1.12]">
          <motion.div className="relative" style={{ width: 0, height: 0, transformStyle: 'preserve-3d', transform }}>
            {/* ── Base tray ─────────────────────── */}
            <div className="absolute" style={{ transformStyle: 'preserve-3d', transform: `translateY(${L / 2}px)` }}>
              {face(W, H - L / 2, `translateZ(${D / 2}px)`, `${shade(0.04)}, ${base}`)}
              {face(W, H - L / 2, `rotateY(180deg) translateZ(${D / 2}px)`, `${shade(0.18)}, ${base}`)}
              {face(D, H - L / 2, `rotateY(90deg) translateZ(${W / 2}px)`, `${shade(0.22)}, ${base}`)}
              {face(D, H - L / 2, `rotateY(-90deg) translateZ(${W / 2}px)`, `${shade(0.12)}, ${base}`)}
              {face(W, D, `rotateX(-90deg) translateZ(${(H - L / 2) / 2}px)`, edge)}
              {/* Interior floor + insert card (visible when the lid lifts) */}
              {face(
                W - 8,
                D - 8,
                `rotateX(90deg) translateZ(${(H - L / 2) / 2 - 6}px)`,
                `${shade(0.35)}, ${edge}`,
                <div
                  className="absolute left-1/2 top-1/2 flex h-[58%] w-[62%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-2 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                  style={{ background: '#F3EFE8', color: '#141414' }}
                >
                  <span className="text-[22px] font-light lowercase tracking-[0.14em]">{BRAND.name}</span>
                  <span className="text-[6px] font-medium uppercase tracking-[0.28em] opacity-70">Thank you for being here</span>
                </div>,
              )}
            </div>

            {/* ── Lid ──────────────────────────── */}
            <motion.div
              className="absolute"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{
                y: open ? -(H / 2 + 90) : -(H / 2 - L / 2),
                rotateX: open ? 14 : 0,
                z: open ? -30 : 0,
              }}
              transition={{ type: 'spring', stiffness: 90, damping: 16 }}
            >
              {face(W + 6, L, `translateZ(${(D + 6) / 2}px)`, `${shade(0.02)}, ${base}`)}
              {face(W + 6, L, `rotateY(180deg) translateZ(${(D + 6) / 2}px)`, `${shade(0.16)}, ${base}`)}
              {face(D + 6, L, `rotateY(90deg) translateZ(${(W + 6) / 2}px)`, `${shade(0.2)}, ${base}`)}
              {face(D + 6, L, `rotateY(-90deg) translateZ(${(W + 6) / 2}px)`, `${shade(0.1)}, ${base}`)}
              {/* Lid top with foil wordmark */}
              {face(
                W + 6,
                D + 6,
                `rotateX(90deg) translateZ(${L / 2}px)`,
                `linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0) 45%), ${base}`,
                <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ color: ink }}>
                  <span
                    className="text-[38px] font-light lowercase tracking-[0.14em]"
                    style={
                      has('Blind emboss')
                        ? { color: 'transparent', textShadow: `1px 1px 1px rgba(255,255,255,0.25), -1px -1px 1px rgba(0,0,0,0.35)` }
                        : foil?.sheen
                          ? { backgroundImage: foil.sheen, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }
                          : undefined
                    }
                  >
                    {BRAND.name}
                  </span>
                  <span className="mt-2 text-[7px] font-medium uppercase tracking-[0.3em] opacity-80">{BRAND.description}</span>
                  {has('Monogram seal') && (
                    <span
                      className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border text-[15px] font-light"
                      style={{ borderColor: ink }}
                    >
                      k
                    </span>
                  )}
                  {has('Ribbon pull') && (
                    <span aria-hidden="true" className="absolute inset-y-0 left-[18%] w-3" style={{ background: foil?.sheen || ink, opacity: 0.9 }} />
                  )}
                </div>,
              )}
              {/* Lid underside */}
              {face(W + 6, D + 6, `rotateX(-90deg) translateZ(${L / 2}px)`, edge)}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Keyboard / button rotation */}
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button
          type="button"
          onClick={() => rotY.set(rotY.get() - 45)}
          aria-label="Rotate box left"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-coal/20 bg-sand-50/80 text-coal backdrop-blur transition-colors hover:bg-coal hover:text-sand"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => rotY.set(rotY.get() + 45)}
          aria-label="Rotate box right"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-coal/20 bg-sand-50/80 text-coal backdrop-blur transition-colors hover:bg-coal hover:text-sand"
        >
          <RotateCw className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
