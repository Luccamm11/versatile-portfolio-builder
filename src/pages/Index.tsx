import { useEffect } from 'react';
import { usePageSeo } from '@/hooks/use-page-seo';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import QuickProofStrip from '../components/QuickProofStrip';
import PainPoints from '../components/PainPoints';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Process from '../components/Process';
import WhyChooseMe from '../components/WhyChooseMe';
import About from '../components/About';
import AutomationSection from '../components/AutomationSection';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { Toaster } from '@/components/ui/toaster';

const Index = () => {
  usePageSeo({
    title: 'Lucca Miranda | Criação de Sites em Divinópolis e Brasil',
    description:
      'Criação de sites profissionais, landing pages e lojas virtuais para empresas aparecerem no Google e receberem pedidos pelo WhatsApp. Divinópolis/MG e online para todo o Brasil.',
    ogTitle: 'Lucca Miranda | Criação de Sites em Divinópolis e Brasil',
    ogDescription:
      'Sites profissionais para sua empresa ser encontrada no Google, passar confiança e receber contato pelo WhatsApp. Landing page por R$ 297.',
    canonicalPath: '/',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <Hero />
        <QuickProofStrip />
        <PainPoints />
        <Services />
        <Portfolio />
        <Process />
        <WhyChooseMe />
        <About />
        <AutomationSection />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default Index;
