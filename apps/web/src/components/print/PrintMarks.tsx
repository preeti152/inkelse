import { cn } from '@/lib/cn';

/**
 * Print-production marks — the visual language of a printer's proof sheet.
 * Crop marks, registration targets, CMYK colour bars and slug lines turn the
 * site itself into "a sheet off the Inkelse press". All vector, all decorative.
 */

/** Four corner crop marks around a relatively-positioned parent. */
export function CropMarks({ className, inset = 14, size = 18 }: { className?: string; inset?: number; size?: number }) {
  const corner = (pos: string, rot: number) => (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 18 18"
      className={cn('pointer-events-none absolute', pos)}
      style={{ transform: `rotate(${rot}deg)`, margin: -inset }}
    >
      <path d="M0 6H5M6 0V5" stroke="currentColor" strokeWidth="0.75" fill="none" />
    </svg>
  );
  return (
    <span aria-hidden="true" className={cn('pointer-events-none absolute inset-0 text-current', className)}>
      {corner('left-0 top-0', 0)}
      {corner('right-0 top-0', 90)}
      {corner('bottom-0 right-0', 180)}
      {corner('bottom-0 left-0', 270)}
    </span>
  );
}

/** Registration target (⊕). */
export function RegistrationMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn('h-5 w-5', className)} fill="none">
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="0.9" />
      <path d="M12 1V23M1 12H23" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

/** CMYK + tint colour bar, like the strip along the edge of a press sheet. */
export function ColorBar({ className, compact = false }: { className?: string; compact?: boolean }) {
  const solids = ['#0AAEEC', '#E91E63', '#FFD600', '#111111'];
  const tints = compact ? [] : ['#7FD3F5', '#F48FB1', '#FFF176', '#8C857C', '#D9D2C9', '#F5F2ED'];
  return (
    <span aria-hidden="true" className={cn('inline-flex h-3 overflow-hidden', className)}>
      {[...solids, ...tints].map((c) => (
        <span key={c} className="h-full w-3" style={{ backgroundColor: c }} />
      ))}
    </span>
  );
}

/** Slug line — the tiny job info printed outside the trim. */
export function SlugLine({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      aria-hidden="true"
      className={cn('font-mono text-[10px] uppercase tracking-[0.2em] text-coal/45', className)}
    >
      {children}
    </p>
  );
}

/**
 * Section marker — "Sheet 03 — Services" with a registration mark and a rule.
 * Gives every section a consistent print-proof header.
 */
export function SheetMarker({
  n,
  title,
  tone = 'dark',
  className,
}: {
  n: number;
  title: string;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const light = tone === 'light';
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em]',
        light ? 'text-sand/50' : 'text-coal/45',
        className,
      )}
    >
      <RegistrationMark className="h-4 w-4" />
      <span>Sheet {String(n).padStart(2, '0')}</span>
      <span className={cn('h-px flex-1', light ? 'bg-sand/15' : 'bg-coal/15')} />
      <span>{title}</span>
      <ColorBar compact className="h-2 [&>span]:w-2" />
    </div>
  );
}

/** Halftone dot field (the original site's texture), as a CSS background. */
export const halftone = (color = 'rgba(17,17,17,0.09)', size = 10) => ({
  backgroundImage: `radial-gradient(circle at center, ${color} 1px, transparent 1.4px)`,
  backgroundSize: `${size}px ${size}px`,
});
