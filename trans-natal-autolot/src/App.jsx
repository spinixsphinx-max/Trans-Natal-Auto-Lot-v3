import React, { useState, useEffect } from 'react';
import { IntroScreen, shouldShowIntro } from './components/IntroScreen.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Products } from './components/Products.jsx';
import { Gallery } from './components/Gallery.jsx';
import { EnquiryBuilder } from './components/EnquiryBuilder.jsx';
import { FAQSection } from './components/FAQSection.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';
import { FloatingContactBar } from './components/FloatingContactBar.jsx';
import { WhatsAppModal } from './components/WhatsAppModal.jsx';

export function App() {
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro());
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState(false);
  const [prefilledMessage, setPrefilledMessage] = useState("");
  const [activeProductFilter, setActiveProductFilter] = useState("all");

  // Scroll-triggered selective section reveal
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    if (!sections.length) return;

    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -20px 0px' }
    );

    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleOpenWhatsApp = (message = "") => {
    setPrefilledMessage(message);
    setWhatsAppModalOpen(true);
  };

  const handleCloseWhatsApp = () => {
    setWhatsAppModalOpen(false);
    setPrefilledMessage("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07080b] text-slate-100 selection:bg-yellow-400 selection:text-black">
      {/* Navrik-inspired First-Visit Session Intro Screen (automatic + Enter button) */}
      {showIntro && (
        <IntroScreen
          onEnter={() => {
            document.body.style.overflow = '';
            setShowIntro(false);
          }}
        />
      )}

      {/* Navigation Header */}
      <Header onOpenWhatsApp={handleOpenWhatsApp} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onOpenWhatsApp={handleOpenWhatsApp}
          onSelectCategoryFilter={setActiveProductFilter}
        />
        <About onOpenWhatsApp={handleOpenWhatsApp} />
        <Products
          onOpenWhatsApp={handleOpenWhatsApp}
          activeFilter={activeProductFilter}
          onFilterChange={setActiveProductFilter}
        />
        <Gallery onOpenWhatsApp={handleOpenWhatsApp} />
        <EnquiryBuilder onOpenWhatsApp={handleOpenWhatsApp} />
        <FAQSection onOpenWhatsApp={handleOpenWhatsApp} />
        <Contact onOpenWhatsApp={handleOpenWhatsApp} />
      </main>

      {/* Footer */}
      <Footer onOpenWhatsApp={handleOpenWhatsApp} />

      {/* Mobile Sticky Contact Bar & Desktop Speed Dial */}
      <FloatingContactBar onOpenWhatsApp={handleOpenWhatsApp} />

      {/* WhatsApp Line Selector Modal (083 233 5420 / 081 7444 583) */}
      <WhatsAppModal
        isOpen={whatsAppModalOpen}
        onClose={handleCloseWhatsApp}
        prefilledMessage={prefilledMessage}
      />
    </div>
  );
}

export default App;
