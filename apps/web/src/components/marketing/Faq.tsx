'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, MessageCircle, Sparkles } from 'lucide-react';
import { CONTACT, FAQS, getWhatsAppUrl } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { Reveal, SectionHeading } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';
import { BusinessCard3D } from '@/components/three/BusinessCard3D';

/** Opens the on-site assistant (ContactDock listens for this event). */
export function openAssistant() {
  window.dispatchEvent(new CustomEvent('inkelse:open-assistant'));
}

/** FAQ — sticky heading + help actions on the left, numbered accordion on the right. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <Stage id="faq" tone="sand" divider>
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading label="Good to know" lines={['Questions,', 'answered.']} />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-sm text-lg leading-relaxed text-coal/75">
                Can&apos;t find what you need? Ask our assistant or message the team directly.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={openAssistant} className="btn-dark">
                  <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                  Ask the assistant
                </button>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-line">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  WhatsApp
                </a>
              </div>
            </Reveal>

            {/* Quick facts + the card to keep */}
            <Reveal delay={0.25} className="mt-12 grid gap-10 border-t border-coal/15 pt-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <dl className="space-y-4 text-[14px]">
                {[
                  { k: 'Studio hours', v: CONTACT.hours },
                  { k: 'Based in', v: `${CONTACT.address.city}, ${CONTACT.address.country}` },
                  { k: 'Replies', v: 'Within a few hours' },
                  { k: 'Delivery', v: 'Pan-India, tracked' },
                ].map((f) => (
                  <div key={f.k} className="flex items-baseline justify-between gap-4 border-b border-coal/10 pb-3">
                    <dt className="label text-mute">{f.k}</dt>
                    <dd className="text-right text-coal">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="hidden max-w-[16rem] sm:block">
                <p className="label mb-4 text-mute">Keep our card</p>
                <BusinessCard3D />
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="border-t border-coal/15">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-q-${i}`;
              const panelId = `${baseId}-a-${i}`;
              return (
                <li
                  key={f.q}
                  className={cn(
                    'border-b border-coal/15 px-4 transition-colors duration-500 md:px-6',
                    isOpen ? 'bg-sand-50 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.35)]' : 'hover:bg-sand-50/50',
                  )}
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center gap-6 py-6 text-left"
                    >
                      <span className={cn('w-8 shrink-0 text-[11px] font-medium tracking-[0.2em] transition-colors', isOpen ? 'text-coal' : 'text-mute')}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-xl font-light tracking-tight text-coal md:text-2xl">
                        <span className="link-u pb-0.5 group-hover:[background-size:100%_1px]">{f.q}</span>
                      </span>
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500',
                          isOpen ? 'rotate-45 border-coal bg-coal text-sand' : 'border-coal/25 text-coal',
                        )}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 pl-14 pr-14 text-[17px] leading-relaxed text-coal/75">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Stage>
  );
}
