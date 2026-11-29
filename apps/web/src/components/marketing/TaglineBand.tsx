import { BRAND } from '@inkora/brand';

const INKS = ['#0AAEEC', '#E91E63', '#FFD600'];

/**
 * TaglineBand — the original site's boldest moment, recovered and refined:
 * "Designed. Printed. Delivered." as oversized kinetic type, alternating solid
 * and outlined words, separated by CMYK ink dots. Pauses on hover; static
 * under reduced motion.
 */
export function TaglineBand() {
  const words = BRAND.tagline.split(' '); // ["Designed.", "Printed.", "Delivered."]
  const sequence = [...words, ...words, ...words, ...words];

  return (
    <section aria-label={BRAND.tagline} className="group overflow-hidden border-y border-coal/10 bg-sand-100 py-8 md:py-12">
      <p className="sr-only">{BRAND.tagline}</p>
      <div aria-hidden="true" className="marquee-track items-center [animation-duration:60s] group-hover:[animation-play-state:paused]">
        {sequence.map((w, i) => (
          <span key={i} className="flex shrink-0 items-center">
            <span
              className="px-6 text-[length:clamp(3.5rem,10vw,9rem)] font-light uppercase leading-none tracking-[-0.03em] md:px-10"
              style={
                i % 2 === 1
                  ? { color: 'transparent', WebkitTextStroke: '1.2px #111111' }
                  : { color: '#111111' }
              }
            >
              {w}
            </span>
            <span className="h-4 w-4 shrink-0 rounded-full md:h-6 md:w-6" style={{ backgroundColor: INKS[i % 3] }} />
          </span>
        ))}
      </div>
    </section>
  );
}
