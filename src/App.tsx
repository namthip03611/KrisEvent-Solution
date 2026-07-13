import { useState } from 'react';
import { Language, ServiceId } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import ServiceDetailModal from './components/ServiceDetailModal';
import QuotationModal from './components/QuotationModal';
import PortfolioModal from './components/PortfolioModal';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('th');
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId | null>(null);
  const [isQuotationOpen, setIsQuotationOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<ServiceId | null>(null);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);

  // Handle smooth scroll to section
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Open quotation with optional service auto-selected
  const handleStartQuotation = (serviceId: ServiceId | null = null) => {
    setPreSelectedService(serviceId);
    setSelectedServiceId(null); // Close service details if open
    setIsQuotationOpen(true);
  };

  return (
    <div className="bg-background text-on-surface font-sans min-h-screen relative selection:bg-secondary-container selection:text-on-secondary-container">
      {/* Floating Navbar */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        onRequestQuotation={() => handleStartQuotation(null)}
        onNavigate={handleScrollToSection}
      />

      {/* Main Content Area */}
      <main className="relative z-10">
        {/* Hero Area */}
        <Hero currentLang={currentLang} />

        {/* Services Showcase Grid */}
        <ServicesSection
          currentLang={currentLang}
          onSelectService={setSelectedServiceId}
        />

        {/* Standards & Process Flow */}
        <ProcessSection currentLang={currentLang} />

        {/* Call To Action */}
        <CtaSection
          currentLang={currentLang}
          onRequestQuotation={() => handleStartQuotation(null)}
          onViewPortfolio={() => setIsPortfolioOpen(true)}
        />
      </main>

      {/* Corporate Detailed Footer */}
      <Footer
        currentLang={currentLang}
        onNavigate={handleScrollToSection}
        onSelectService={setSelectedServiceId}
        onRequestQuotation={() => handleStartQuotation(null)}
      />

      {/* Interactive Overlay Modals */}
      
      {/* 1. Service Detail Modal */}
      {selectedServiceId && (
        <ServiceDetailModal
          currentLang={currentLang}
          selectedServiceId={selectedServiceId}
          onClose={() => setSelectedServiceId(null)}
          onStartQuotation={handleStartQuotation}
        />
      )}

      {/* 2. Quotation Multi-step Form Modal */}
      {isQuotationOpen && (
        <QuotationModal
          currentLang={currentLang}
          isOpen={isQuotationOpen}
          onClose={() => {
            setIsQuotationOpen(false);
            setPreSelectedService(null);
          }}
          preSelectedServiceId={preSelectedService}
        />
      )}

      {/* 3. Portfolio Showcase Modal */}
      {isPortfolioOpen && (
        <PortfolioModal
          currentLang={currentLang}
          isOpen={isPortfolioOpen}
          onClose={() => setIsPortfolioOpen(false)}
        />
      )}
    </div>
  );
}
