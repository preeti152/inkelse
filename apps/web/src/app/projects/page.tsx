import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { FooterCMYK } from '@/components/layout/FooterCMYK';
import { WhatsAppBubble } from '@/components/chat/WhatsAppBubble';
import { PageHero } from '@/components/layout/PageHero';
import { ProjectsExplorer } from '@/components/marketing/ProjectsExplorer';
import { CtaBand } from '@/components/marketing/CtaBand';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Featured branding, printing, and packaging projects delivered by Inkelse.',
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="main" className="bg-sand">
        <PageHero
          label="Our work"
          lines={['Work that', 'speaks for us.']}
          lead="A selection of branding projects we’ve delivered end-to-end — design, print and delivery."
          scene="merch"
          slug="Work · Proof 06"
        />

        <ProjectsExplorer />

        <CtaBand lines={['Want work like this', 'for your brand?']} />
      </main>
      <FooterCMYK />
      <WhatsAppBubble />
    </>
  );
}
