import { Header } from '@/components/layout/Header';
import { FooterCMYK } from '@/components/layout/FooterCMYK';
import { WhatsAppBubble } from '@/components/chat/WhatsAppBubble';
import { ScrollNarrative } from '@/components/marketing/ScrollNarrative';
import { HeroInkelse } from '@/components/marketing/HeroInkelse';
import { BrandBand } from '@/components/marketing/BrandBand';
import { Services } from '@/components/marketing/Services';
import { ScrollStatement } from '@/components/marketing/ScrollStatement';
import { TaglineBand } from '@/components/marketing/TaglineBand';
import { BoxStudio } from '@/components/marketing/BoxStudio';
import { Faq } from '@/components/marketing/Faq';
import { StudioStatement } from '@/components/marketing/StudioStatement';
import { FeaturedProjects } from '@/components/marketing/FeaturedProjects';
import { WhyInkelse } from '@/components/marketing/WhyInkelse';
import { Industries } from '@/components/marketing/Industries';
import { HowWeWork } from '@/components/marketing/HowWeWork';
import { TestimonialsSection } from '@/components/marketing/TestimonialsSection';
import { ContactSection } from '@/components/marketing/ContactSection';

/**
 * Home — "Atelier" homepage, art-directed from the brand board.
 * Stone ↔ coal surfaces alternate like the board; every section is full-bleed.
 *
 *  Hero (flat-lay as a 3D surface + floating 3D card)  →  BrandBand (4 pillars)
 *  ScrollStatement (manifesto that inks in on scroll)  →  TaglineBand (recovered kinetic type)
 *  Services (editorial index, vector objects)
 *  StudioStatement (image | story)                     →  BoxStudio (3D gift-box configurator)
 *  FeaturedProjects (coal bento)                       →  WhyInkelse (hairline grid)
 *  Industries (coal marquee)                           →  HowWeWork (drawn process rule)
 *  Faq (accordion + assistant)                         →  Testimonials (honest)  →  Contact
 */
export default function HomePage() {
  return (
    <>
      <ScrollNarrative />
      <Header />

      <main id="main">
        <HeroInkelse />
        <BrandBand />
        <ScrollStatement />
        <TaglineBand />
        <Services />
        <StudioStatement />
        <BoxStudio />
        <FeaturedProjects />
        <WhyInkelse />
        <Industries />
        <HowWeWork />
        <Faq />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <FooterCMYK />
      <WhatsAppBubble />
    </>
  );
}
