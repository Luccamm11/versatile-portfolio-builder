import { useEffect } from 'react';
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
