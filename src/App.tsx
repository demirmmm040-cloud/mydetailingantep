import {MotionConfig} from 'motion/react';
import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {CtaBannerSection} from './components/CtaBannerSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {KonumumuzSection} from './components/KonumumuzSection';
import {MobileWhatsAppButton} from './components/MobileWhatsAppButton';
import {Navbar} from './components/Navbar';
import {QuoteModal} from './components/QuoteModal';
import {ReviewsSection} from './components/ReviewsSection';
import {ServicesSection} from './components/ServicesSection';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (serviceName?: string) => {
    setQuoteService(serviceName);
    setQuoteModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0B0D]">
      <Navbar onOpenQuote={handleOpenQuote} />

      <main>
        <HeroSection onOpenQuote={handleOpenQuote} />
        <GallerySection onSelectServiceQuote={handleOpenQuote} />
        <ServicesSection onSelectServiceQuote={handleOpenQuote} />
        <AboutSection />
        <ReviewsSection />
        <CtaBannerSection />
        <KonumumuzSection />
        <ContactSection />
      </main>

      <Footer />
      <MobileWhatsAppButton />

      <QuoteModal
        isOpen={quoteModalOpen}
        defaultService={quoteService}
        onClose={() => setQuoteModalOpen(false)}
      />
      </div>
    </MotionConfig>
  );
}
