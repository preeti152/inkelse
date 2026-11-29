import { INDUSTRIES, SERVICES } from '@inkora/brand';
import { ServiceIcon } from '@/components/brand/ServiceIcon';

const INKS = ['#0AAEEC', '#E91E63', '#FFD600'];

/**
 * Industries — a two-row kinetic band on coal.
 * Row 1: industries in large type, alternating solid / outlined, CMYK ink dots.
 * Row 2: services with their icons, drifting the opposite way.
 * Pauses on hover; static under reduced motion.
 */
export function Industries() {
  const big = [...INDUSTRIES, ...INDUSTRIES];
  const small = [...SERVICES, ...SERVICES, ...SERVICES, ...SERVICES];

  return (
    <section aria-label="Industries we serve" className="group overflow-hidden border-y border-sand/10 bg-coal py-10 text-sand-50 md:py-14">
      <p className="sr-only">Industries we serve: {INDUSTRIES.map((i) => i.name).join(', ')}.</p>

      <ul aria-hidden="true" className="marquee-track items-center group-hover:[animation-play-state:paused]">
        {big.map((ind, i) => (
          <li key={`${ind.name}-${i}`} className="flex shrink-0 items-center">
            <span
              className="px-6 text-[length:clamp(2.25rem,6vw,5rem)] font-light leading-none tracking-[-0.02em] md:px-10"
              style={(i % INDUSTRIES.length) % 2 === 1 ? { color: 'transparent', WebkitTextStroke: '1px rgba(245,242,237,0.75)' } : undefined}
            >
              {ind.name}
            </span>
            <span className="h-3 w-3 shrink-0 rounded-full md:h-4 md:w-4" style={{ backgroundColor: INKS[(i % INDUSTRIES.length) % 3] }} />
          </li>
        ))}
      </ul>

      <ul
        aria-hidden="true"
        className="marquee-track mt-8 items-center group-hover:[animation-play-state:paused]"
        style={{ animationDirection: 'reverse' }}
      >
        {small.map((s, i) => (
          <li key={`${s.id}-${i}`} className="flex shrink-0 items-center gap-3 px-7 text-sand/55">
            <ServiceIcon name={s.icon} className="h-4 w-4" strokeWidth={1.25} />
            <span className="text-[12px] font-medium uppercase tracking-[0.28em]">{s.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
