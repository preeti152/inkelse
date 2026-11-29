'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Send, Phone, Mail, Sparkles, ArrowUpRight } from 'lucide-react';
import { CONTACT, BRAND, FAQS, SERVICES, getWhatsAppUrl } from '@inkora/brand';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/cn';

/* ───────────────────────────────────────────────────────────────
 * Contact dock — the site's single place to reach Inkelse:
 *  • "Ask Inkelse" assistant (scripted, answers from brand data/FAQ,
 *    hands off to a human on WhatsApp / call / email)
 *  • a direct WhatsApp button
 * Exported as `WhatsAppBubble` so every page keeps its existing import.
 * ─────────────────────────────────────────────────────────────── */

type Msg = {
  id: number;
  from: 'bot' | 'user';
  text: string;
  /** Optional action links under a bot message. */
  actions?: { label: string; href: string; external?: boolean }[];
};

const QUICK = ['Get a quote', 'Services', 'Pricing', 'Delivery', 'Design help', 'Talk to a human'] as const;

function waAction(text?: string) {
  return { label: 'Continue on WhatsApp', href: getWhatsAppUrl(text), external: true };
}

/** Very small intent matcher over the FAQ + services. Returns a bot reply. */
function answer(input: string): Omit<Msg, 'id' | 'from'> {
  const q = input.toLowerCase().trim();

  if (/^(hi|hello|hey|namaste|hii+)\b/.test(q)) {
    return { text: `Hello! I'm the ${BRAND.nameDisplay} assistant. Ask me about our services, quotes or delivery — or tap a topic below.` };
  }
  if (q.includes('human') || q.includes('call') || q.includes('talk') || q.includes('person') || q.includes('contact')) {
    return {
      text: `Of course — our team is available ${CONTACT.hours}. Choose how you'd like to reach us:`,
      actions: [
        waAction(),
        { label: `Call ${CONTACT.phone}`, href: `tel:${CONTACT.phoneHref}` },
        { label: `Email ${CONTACT.email}`, href: `mailto:${CONTACT.email}` },
      ],
    };
  }
  if (q === 'services' || q.includes('service list')) {
    return {
      text: `We handle ${SERVICES.map((s) => s.name.toLowerCase()).join(', ')} — all under one roof. Which one are you interested in?`,
      actions: SERVICES.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
    };
  }
  if (q === 'get a quote' || q.includes('quote')) {
    return {
      text: 'Happy to help! Tell us the item, quantity and deadline — on WhatsApp for the fastest reply, or through the quote form. We usually respond within a few hours.',
      actions: [waAction("Hi Inkelse! I'd like a quote for: "), { label: 'Open the quote form', href: '/#contact' }],
    };
  }

  // Service name match
  const svc = SERVICES.find((s) => q.includes(s.name.toLowerCase()) || q.includes(s.slug.replace('-', ' ')));
  if (svc) {
    return {
      text: `${svc.name}: ${svc.description} Popular requests include ${svc.offerings.slice(0, 3).join(', ').toLowerCase()}.`,
      actions: [{ label: `Explore ${svc.name.toLowerCase()}`, href: `/services/${svc.slug}` }, waAction(`Hi Inkelse! I'm interested in ${svc.name.toLowerCase()}.`)],
    };
  }

  // FAQ keyword scoring
  const aliases: Record<string, string> = { pricing: 'price', delivery: 'deliver', 'design help': 'design' };
  const needle = aliases[q] ?? q;
  let best: { score: number; a: string } | null = null;
  for (const f of FAQS) {
    const score = f.keywords.reduce((n, k) => (needle.includes(k) ? n + k.length : n), 0);
    if (score > 0 && (!best || score > best.score)) best = { score, a: f.a };
  }
  if (best) return { text: best.a, actions: [waAction(`Hi Inkelse! ${input}`)] };

  return {
    text: "Good question — let me pass that to the team so you get an exact answer. They'll reply quickly on WhatsApp.",
    actions: [waAction(`Hi Inkelse! ${input}`), { label: `Email ${CONTACT.email}`, href: `mailto:${CONTACT.email}` }],
  };
}

export function WhatsAppBubble() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      id: 0,
      from: 'bot',
      text: `Hi! I'm the ${BRAND.nameDisplay} assistant. I can help with quotes, services and delivery — or connect you with a person.`,
    },
  ]);
  const idRef = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 800);
    const onOpen = () => setOpen(true);
    window.addEventListener('inkelse:open-assistant', onOpen);
    return () => {
      clearTimeout(t);
      window.removeEventListener('inkelse:open-assistant', onOpen);
    };
  }, []);

  // Focus management + Escape
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [msgs, typing, reduce]);

  const send = useCallback(
    (text: string) => {
      const clean = text.trim();
      if (!clean) return;
      setMsgs((m) => [...m, { id: idRef.current++, from: 'user', text: clean }]);
      setInput('');
      setTyping(true);
      const reply = answer(clean);
      setTimeout(
        () => {
          setTyping(false);
          setMsgs((m) => [...m, { id: idRef.current++, from: 'bot', ...reply }]);
        },
        reduce ? 0 : 650,
      );
    },
    [reduce],
  );

  if (!mounted) return null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`${BRAND.nameDisplay} assistant`}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.18 } }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-4 z-[60] flex h-[min(36rem,calc(100svh-8rem))] w-[min(24rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-coal/10 bg-sand-50 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.45)] md:right-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-coal px-5 py-4 text-sand-50">
              <div className="flex items-center gap-3">
                <span className="relative">
                  <Logo variant="monogram" className="h-9 w-9 text-sand-50" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-coal bg-[#4ADE80]" />
                </span>
                <div>
                  <p className="text-sm font-medium">Ask {BRAND.nameDisplay}</p>
                  <p className="text-[11px] text-sand/60">Instant answers · team on WhatsApp</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close assistant"
                onClick={() => {
                  setOpen(false);
                  launcherRef.current?.focus();
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-sand/10"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Messages */}
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5" aria-live="polite">
              {msgs.map((m) => (
                <div key={m.id} className={cn('flex flex-col', m.from === 'user' ? 'items-end' : 'items-start')}>
                  <p
                    className={cn(
                      'max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed',
                      m.from === 'user' ? 'rounded-br-md bg-coal text-sand-50' : 'rounded-bl-md border border-coal/10 bg-white/70 text-coal',
                    )}
                  >
                    {m.text}
                  </p>
                  {m.actions && (
                    <div className="mt-2 flex max-w-[90%] flex-wrap gap-1.5">
                      {m.actions.map((a) =>
                        a.external || a.href.startsWith('tel:') || a.href.startsWith('mailto:') ? (
                          <a
                            key={a.label}
                            href={a.href}
                            {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="inline-flex min-h-9 items-center gap-1 rounded-full border border-coal/20 px-3 text-[12px] text-coal transition-colors hover:bg-coal hover:text-sand-50"
                          >
                            {a.label}
                            <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                          </a>
                        ) : (
                          <Link
                            key={a.label}
                            href={a.href}
                            onClick={() => setOpen(false)}
                            className="inline-flex min-h-9 items-center rounded-full border border-coal/20 px-3 text-[12px] text-coal transition-colors hover:bg-coal hover:text-sand-50"
                          >
                            {a.label}
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-coal/10 bg-white/70 px-4 py-3 w-fit" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-coal/50"
                      animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Quick replies */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-coal/10 px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {QUICK.map((qk) => (
                <button
                  key={qk}
                  type="button"
                  onClick={() => send(qk)}
                  className="shrink-0 rounded-full border border-coal/20 px-3 py-1.5 text-[12px] text-coal transition-colors hover:bg-coal hover:text-sand-50"
                >
                  {qk}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-coal/10 px-3 py-3"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Type your question
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about quotes, delivery, design…"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full border border-coal/15 bg-white/70 px-4 py-2.5 text-[14px] text-coal placeholder:text-coal/40 focus:border-coal focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!input.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-coal text-sand-50 transition-opacity disabled:opacity-40"
              >
                <Send className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </form>

            {/* Always-visible human channels */}
            <div className="grid grid-cols-3 border-t border-coal/10 text-[11px] font-medium uppercase tracking-[0.16em] text-coal">
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-1.5 hover:bg-coal/5">
                <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
              </a>
              <a href={`tel:${CONTACT.phoneHref}`} className="flex min-h-11 items-center justify-center gap-1.5 border-x border-coal/10 hover:bg-coal/5">
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} /> Call
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex min-h-11 items-center justify-center gap-1.5 hover:bg-coal/5">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} /> Email
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launchers */}
      <div className="fixed bottom-5 right-4 z-[60] flex items-center gap-2 md:right-6">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${BRAND.nameDisplay} on ${CONTACT.phone}`}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform hover:scale-105"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <button
          ref={launcherRef}
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close assistant' : `Ask ${BRAND.nameDisplay} — open assistant`}
          onClick={() => setOpen((o) => !o)}
          className="flex h-14 items-center gap-2 rounded-full bg-coal pl-4 pr-5 text-sand-50 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.5)] ring-1 ring-sand/15 transition-transform hover:scale-[1.03]"
        >
          {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Sparkles className="h-5 w-5" strokeWidth={1.5} />}
          <span className="text-[12px] font-medium uppercase tracking-[0.18em]">{open ? 'Close' : 'Ask'}</span>
        </button>
      </div>
    </>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
    </svg>
  );
}
