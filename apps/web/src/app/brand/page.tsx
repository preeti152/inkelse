import type { Metadata } from 'next';
import { BRAND } from '@inkora/brand';
import { Header } from '@/components/layout/Header';
import { FooterCMYK } from '@/components/layout/FooterCMYK';
import { WhatsAppBubble } from '@/components/chat/WhatsAppBubble';
import { BrandBoard } from '@/components/marketing/BrandBoard';

export const metadata: Metadata = {
  title: 'Brand board',
  description: `The ${BRAND.nameDisplay} brand board — design, print, build brands. Premium branding, printing, packaging and corporate gifting.`,
};

export default function BrandPage() {
  return (
    <>
      <Header />
      <main id="main">
        <BrandBoard />
      </main>
      <FooterCMYK />
      <WhatsAppBubble />
    </>
  );
}
