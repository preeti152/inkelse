'use client';

import { useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { BRAND, CONTACT } from '@inkora/brand';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/cn';

/**
 * BusinessCard3D — the Inkelse card as a real 3D object.
 * Front: matte black with a silver-foil wordmark, foil seal and a painted CMYK edge. Back: stone with live contact
 * details (tap-to-call / mail). Tilts toward the pointer; flips on hover
 * (desktop) or tap (touch / keyboard via the button).
 */
export function BusinessCard3D({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 16 });
  const sry = useSpring(ry, { stiffness: 140, damping: 16 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    setFlipped(false);
  };

  return (
    <div
      className={cn('[perspective:1200px]', className)}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
      onPointerLeave={onLeave}
    >
      <motion.div style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }} className="relative aspect-[1.75] w-full">
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="absolute inset-0"
        >
          {/* Front */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[6px] bg-[radial-gradient(120%_100%_at_15%_0%,#262421_0%,#141414_55%,#0c0c0c_100%)] p-[7%] text-sand-50 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55),0_2px_0_rgba(255,255,255,0.06)_inset] [backface-visibility:hidden]">
            <div>
              <span className="block bg-[linear-gradient(100deg,#9C968E_0%,#F5F2ED_38%,#B9B3AA_55%,#EEEAE4_75%,#8F8981_100%)] bg-clip-text text-[clamp(1.1rem,2.4vw,1.6rem)] font-light lowercase leading-none tracking-wordmark text-transparent">
                {BRAND.name}
              </span>
              <span className="mt-2 block text-[7.5px] font-medium uppercase leading-[1.6] tracking-[0.24em] text-sand/70">
                Design to print,
                <br />
                beyond the screen.
              </span>
            </div>
            <Logo variant="monogram" className="h-7 w-7 self-end text-[#CFC9C0]" />
            {/* Painted CMYK edge */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[3px]">
              {['#0AAEEC', '#E91E63', '#FFD600', '#F5F2ED'].map((c) => (
                <span key={c} className="flex-1" style={{ backgroundColor: c }} />
              ))}
            </span>
            {/* Foil sheen */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[6px] bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.10)_50%,transparent_65%)]" />
          </div>

          {/* Back */}
          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[6px] bg-[#EEEAE4] p-[7%] text-coal shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="flex items-start justify-between">
              <span className="text-[13px] font-light lowercase tracking-wordmark">{BRAND.name}</span>
              <Logo variant="monogram" className="h-6 w-6 text-coal" />
            </div>
            <div className="space-y-1 text-[clamp(10px,1.1vw,12px)] leading-snug">
              <a href={`tel:${CONTACT.phoneHref}`} className="block hover:underline">
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="block hover:underline">
                {CONTACT.email}
              </a>
              <span className="block text-coal/60">
                inkelse.com · {CONTACT.address.city}
              </span>
            </div>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[3px]">
              {['#0AAEEC', '#E91E63', '#FFD600', '#111111'].map((c) => (
                <span key={c} className="flex-1" style={{ backgroundColor: c }} />
              ))}
            </span>
          </div>
        </motion.div>
      </motion.div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-coal/60 underline-offset-4 hover:text-coal hover:underline"
        aria-pressed={flipped}
      >
        {flipped ? 'Show front' : 'Flip card'}
      </button>
    </div>
  );
}
