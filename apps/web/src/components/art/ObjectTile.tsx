import { cn } from '@/lib/cn';
import { halftone } from '@/components/print/PrintMarks';
import { ART, ART_RATIO, type ArtKey } from './Objects';

/**
 * ObjectTile — a single brand object on the stone table: studio light, faint
 * halftone, soft contact shadow. Lifts and turns slightly on parent `group` hover.
 * Fills its parent (give the parent a size/aspect ratio).
 */
export function ObjectTile({
  art,
  label,
  className,
  scale = 0.62,
  rotate = -6,
}: {
  art: ArtKey;
  /** Accessible description; omit for decorative use. */
  label?: string;
  className?: string;
  /** Object width as a fraction of the tile width. */
  scale?: number;
  rotate?: number;
}) {
  const Art = ART[art];
  // Tall objects (ratio > 1) shrink so they keep breathing room in wide tiles.
  const ratio = ART_RATIO[art];
  const width = ratio > 1 ? scale / Math.min(ratio * 1.15, 2.6) : scale;
  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('relative flex h-full w-full items-center justify-center overflow-hidden bg-[#E3DDD5]', className)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(85%_70%_at_20%_10%,rgba(255,255,255,0.6),transparent_60%),radial-gradient(70%_60%_at_100%_100%,rgba(0,0,0,0.07),transparent_70%)]" />
      <div className="absolute inset-0 opacity-60" style={halftone('rgba(17,17,17,0.035)', 7)} />
      <div
        className="relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:rotate-0 group-hover:scale-105"
        style={{ width: `${width * 100}%`, rotate: `${rotate}deg` }}
      >
        <div className="[filter:drop-shadow(0_18px_18px_rgba(0,0,0,0.26))_drop-shadow(0_3px_4px_rgba(0,0,0,0.16))]">
          <Art className="block h-auto w-full" />
        </div>
      </div>
    </div>
  );
}
