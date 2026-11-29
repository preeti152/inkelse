import { Header } from '@/components/layout/Header';
import { FooterCMYK } from '@/components/layout/FooterCMYK';
import { WhatsAppBubble } from '@/components/chat/WhatsAppBubble';
import { ScrollNarrative } from '@/components/marketing/ScrollNarrative';
import { HeroInkelse } from '@/components/marketing/HeroInkelse';
import { BrandBand } from '@/components/marketing/BrandBand';
import { Services } from '@/components/marketing/Services';
import { ScrollStatement } from '@/components/marketing/ScrollStatement';
import { BoxStudio } from '@/components/marketing/BoxStudio';
import { CardStudio } from '@/components/marketing/CardStudio';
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
 * Colour runs in chapters, not stripes — three surfaces only:
 *   stone  sand      #E6E1DA   Hero · Services · Belief           | FAQ · Testimonials
 *   coal   coal      #111111   BrandBand | Work + Industries | Contact panel · Footer
 *   paper  sand-100  #EEEAE4   Studio · Box Studio · Card Studio  | Why · Process
 *
 *  Hero → BrandBand → Services → Belief (press-proof quote)
 *  → Studio → Box Studio → Card Studio
 *  → Featured work → Industries
 *  → Why Inkelse → How we work → FAQ → Testimonials → Contact
 */
export default function HomePage() {
  return (
    <>
      <ScrollNarrative />
      <Header />

      <main id="main">
        <HeroInkelse />
        <BrandBand />
        <Services />
        <ScrollStatement />
        <StudioStatement />
        <BoxStudio />
        <CardStudio />
        <FeaturedProjects />
        <Industries />
        <WhyInkelse />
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
