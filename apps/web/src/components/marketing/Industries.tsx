import { Hotel, Utensils, HeartPulse, Building2, Plane, GraduationCap, Rocket } from 'lucide-react';
import { INDUSTRIES } from '@inkora/brand';

const ICONS: Record<string, typeof Hotel> = {
  hotel: Hotel,
  utensils: Utensils,
  'heart-pulse': HeartPulse,
  building: Building2,
  plane: Plane,
  'graduation-cap': GraduationCap,
  rocket: Rocket,
};

/**
 * Industries — a refined coal band: a fixed "Trusted across" label, then a slow
 * marquee of line icons + names separated by hairlines. Pauses on hover;
 * static under reduced motion.
 */
export function Industries() {
  const items = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section aria-label="Industries we serve" className="group relative flex items-stretch overflow-hidden border-y border-sand/10 bg-coal text-sand-50">
      <p className="sr-only">Trusted across: {INDUSTRIES.map((i) => i.name).join(', ')}.</p>

      <div aria-hidden="true" className="relative z-10 hidden shrink-0 items-center border-r border-sand/10 bg-coal px-10 lg:flex xl:px-14">
        <span className="label text-sand/55">Trusted across</span>
      </div>

      <div aria-hidden="true" className="relative min-w-0 flex-1 overflow-hidden py-7 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <ul className="marquee-track items-center group-hover:[animation-play-state:paused]">
          {items.map((ind, i) => {
            const Icon = ICONS[ind.icon] ?? Building2;
            return (
              <li key={`${ind.name}-${i}`} className="flex shrink-0 items-center gap-4 border-r border-sand/10 px-9">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sand/20">
                  <Icon className="h-[18px] w-[18px] text-sand/80" strokeWidth={1.25} />
                </span>
                <span className="text-xl font-light tracking-tight text-sand-50/90 md:text-2xl">{ind.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
