'use client';

import { useState } from 'react';
import { Check, MessageCircle, PackageOpen, Package as PackageClosed, Hand } from 'lucide-react';
import { BOX_FINISHES, BOX_DETAILS, getWhatsAppUrl } from '@inkora/brand';
import { Stage } from '@/components/layout/Stage';
import { Reveal, SectionHeading } from '@/components/motion/Reveal';
import { GiftBox3D } from '@/components/three/GiftBox3D';
import { CropMarks, SheetMarker } from '@/components/print/PrintMarks';
import { cn } from '@/lib/cn';

const QUANTITIES = ['25', '50', '100', '250', '500+'];

/**
 * Box Studio — an interactive 3D configurator for a branded gift box.
 * Pick a finish, details and quantity; open the lid; drag to turn it.
 * "Get a quote" opens WhatsApp with the exact configuration pre-written.
 */
export function BoxStudio() {
  const [finishId, setFinishId] = useState<string>(BOX_FINISHES[0].id);
  const [details, setDetails] = useState<string[]>(['White foil wordmark', 'Monogram seal']);
  const [qty, setQty] = useState('100');
  const [open, setOpen] = useState(false);

  const finish = BOX_FINISHES.find((f) => f.id === finishId) ?? BOX_FINISHES[0];
  const toggle = (d: string) => setDetails((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]));

  const message =
    `Hi Inkelse! I designed a gift box in your Box Studio:\n` +
    `• Finish: ${finish.name}\n` +
    `• Details: ${details.length ? details.join(', ') : 'None'}\n` +
    `• Quantity: ${qty}\n` +
    `Could you share a quote?`;

  return (
    <Stage id="box-studio" tone="paper" divider>
      <div className="grid lg:grid-cols-12">
        {/* ── Controls ──────────────────────────────────── */}
        <div className="flex flex-col justify-center px-6 py-20 md:px-10 lg:col-span-5 lg:px-14 lg:py-24 xl:pl-20">
          <SheetMarker n={5} title="Box Studio" className="mb-10" />
          <SectionHeading label="Box Studio · try it" lines={['Design your', 'gift box. In 3D.']} />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-coal/75">
              Choose a finish and the details you love — then send it to us. We&apos;ll turn it into a real, itemised
              quote.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 space-y-8">
            {/* Finish */}
            <fieldset>
              <legend className="label text-mute">Finish</legend>
              <div className="mt-4 flex flex-wrap gap-3">
                {BOX_FINISHES.map((f) => {
                  const active = f.id === finishId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFinishId(f.id)}
                      aria-pressed={active}
                      className={cn(
                        'group flex min-h-11 items-center gap-3 rounded-full border py-1.5 pl-1.5 pr-4 text-sm transition-colors',
                        active ? 'border-coal bg-coal text-sand-50' : 'border-coal/20 text-coal hover:border-coal/60',
                      )}
                    >
                      <span
                        className="h-8 w-8 rounded-full ring-1 ring-inset ring-black/10"
                        style={{ background: `linear-gradient(135deg, ${f.face}, ${f.edge})` }}
                      />
                      {f.name}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Details */}
            <fieldset>
              <legend className="label text-mute">Details</legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {BOX_DETAILS.map((d) => {
                  const on = details.includes(d);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggle(d)}
                      aria-pressed={on}
                      className={cn(
                        'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-colors',
                        on ? 'border-coal bg-coal text-sand-50' : 'border-coal/20 text-coal hover:border-coal/60',
                      )}
                    >
                      {on && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                      {d}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Quantity */}
            <fieldset>
              <legend className="label text-mute">Quantity</legend>
              <div className="mt-4 inline-flex flex-wrap overflow-hidden rounded-full border border-coal/20">
                {QUANTITIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQty(q)}
                    aria-pressed={qty === q}
                    className={cn(
                      'min-h-11 min-w-14 px-4 text-sm tabular-nums transition-colors',
                      qty === q ? 'bg-coal text-sand-50' : 'text-coal hover:bg-coal/5',
                    )}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href={getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-dark">
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Get a quote for this box
              </a>
              <button type="button" onClick={() => setOpen((o) => !o)} className="btn-line" aria-pressed={open}>
                {open ? <PackageClosed className="h-4 w-4" strokeWidth={1.5} /> : <PackageOpen className="h-4 w-4" strokeWidth={1.5} />}
                {open ? 'Close lid' : 'Open lid'}
              </button>
            </div>
            <p className="text-xs text-mute">Finishes are preferences — we confirm stock and options with your quote.</p>
          </Reveal>
        </div>

        {/* ── 3D stage ──────────────────────────────────── */}
        <div className="relative min-h-[26rem] overflow-hidden bg-[radial-gradient(90%_70%_at_50%_35%,#F5F2ED_0%,#E6E1DA_55%,#D9D2C9_100%)] lg:col-span-7 lg:min-h-[44rem]">
          <span className="label absolute left-6 top-6 flex items-center gap-2 text-coal/60 md:left-10 md:top-8">
            <Hand className="h-3.5 w-3.5" strokeWidth={1.5} />
            Drag to rotate
          </span>
          <span className="label absolute right-6 top-6 text-coal/60 md:right-10 md:top-8">
            {finish.name} · {qty} pcs
          </span>
          <div className="pointer-events-none absolute inset-8 text-coal/30 md:inset-12">
            <CropMarks inset={0} />
          </div>
          <GiftBox3D finish={finish} open={open} details={details} className="absolute inset-0" />
        </div>
      </div>
    </Stage>
  );
}
