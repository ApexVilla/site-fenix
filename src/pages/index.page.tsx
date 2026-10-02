import type { RouteMeta } from '../seo';
import { organizationJsonLd, websiteJsonLd } from '../jsonld';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import FloatingContact from '../FloatingContact';
import IntroOverlay from '../sections/IntroOverlay';
import Hero from '../sections/Hero';
import Differentials from '../sections/Differentials';
import Plans from '../sections/Plans';
import HowItWorks from '../sections/HowItWorks';
import About from '../sections/About';
import Units from '../sections/Units';
import Testimonials from '../sections/Testimonials';
import Coverage from '../sections/Coverage';
import FaqSection from '../sections/FaqSection';
import Contact from '../sections/Contact';

export const route: RouteMeta = {
  title: 'Plano Funerário em Goiás a partir de R$ 53/mês | Fênix Funerária 24h',
  description:
    'Plano funerário para toda a família a partir de R$ 53/mês, com até 7 dependentes, translado, sala de velório e atendimento 24 horas. Unidades em Aparecida de Goiânia, Catalão e Ipameri. Mais de 20 anos cuidando de famílias goianas.',
  ogDescription:
    'Plano funerário para toda a família a partir de R$ 53/mês, com até 7 dependentes, translado e atendimento 24 horas. Unidades em Aparecida de Goiânia, Catalão e Ipameri.',
  keywords:
    'plano funerário, plano funerário Goiás, plano funerário Aparecida de Goiânia, funerária Aparecida de Goiânia, funerária Goiânia 24 horas, funerária Catalão, funerária Ipameri, plano funerário familiar, plano funerário barato, assistência funerária 24h, velório Aparecida de Goiânia, translado funerário Goiás, tanatopraxia Goiânia, sala de velório, plano de assistência familiar, Fênix Funerária',
  sitemap: { priority: 1.0, changefreq: 'weekly' },
  // Fundo do hero: é o que o navegador deve buscar primeiro.
  preloadImage: { name: 'assets/hero-bg', sizes: '100vw' },
};

// Identidade da empresa (com as unidades e os planos) e o site, gerados de
// src/data/site.ts. O FAQPage fica só na central /perguntas-frequentes, que tem
// todas as perguntas — a home não repete o bloco.
export const jsonLd = [organizationJsonLd(), websiteJsonLd()];

export default function HomePage() {
  return (
    <div className="font-sans text-text-main bg-bg-light">
      {/* O link "pular para o conteúdo" e a barra fixa do celular vêm do App. */}
      <IntroOverlay />
      <Navbar home />

      <main id="conteudo" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Differentials />
        <Plans />
        <HowItWorks />
        <About />
        <Units />
        <Testimonials />
        <Coverage />
        <FaqSection />
        <Contact />
      </main>

      <Footer home />
      <FloatingContact />
    </div>
  );
}
