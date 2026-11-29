import type { Metadata } from 'next';
import { BRAND } from '@inkora/brand';
import { Header } from '@/components/layout/Header';
import { FooterCMYK } from '@/components/layout/FooterCMYK';
import { WhatsAppBubble } from '@/components/chat/WhatsAppBubble';
import { PageHero } from '@/components/layout/PageHero';
import { AboutContent } from '@/components/marketing/AboutContent';
import { CtaBand } from '@/components/marketing/CtaBand';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${BRAND.nameDisplay} — a full-service branding partner for businesses across India.`,
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <PageHero
          label="The studio"
          lines={['Design to print,', 'beyond the screen.']}
          lead={BRAND.longDescription}
          scene="stationery"
          slug="The studio · Proof 01"
        />
        <AboutContent />
        <CtaBand lines={['Let’s build', 'your brand.']} />
      </main>
      <FooterCMYK />
      <WhatsAppBubble />
    </>
  );
}
