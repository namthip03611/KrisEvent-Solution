import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onRequestQuotation: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({
  currentLang,
  onLanguageChange,
  onRequestQuotation,
  onNavigate
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, id: 'home' },
    { label: t.nav.services, id: 'services' },
    { label: t.nav.about, id: 'process' },
    { label: t.nav.contact, id: 'contact' }
  ];

  const handleItemClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-sm py-3 border-b border-black/5'
          : 'bg-transparent py-5'
      }`}
      id="main-navbar"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 flex items-center justify-between">
        {/* Logo & Brand */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => handleItemClick('home')}
          id="brand-logo-container"
        >
          <img
            alt="KRIS Logo"
            className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuAEEbr9PCBbnBlNX5aC9xQ7sOYj7Fu7EYnYwqdK_ZltJc51ovUASi5zSiM4zDjaLXRW-P73zEm4l-rQ56K-XLrKtJzaZ2VkyRaxDPov8kpPogJfizreS0Iagt-opaLr3p2XSZWQfFkrDtWVBFre17-2TD87TpkfLc58YCnTil5WPSgY41mb5InhLNSQqhMvdUl-SGG-l-JKy72KHPLRxLVyRkn3m4lj1rrWt-7QzZtn8cpAs9nV9YbV0hSDvlggrW6w"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="text-lg font-bold font-serif tracking-tight text-primary leading-none">
              KRIS
            </span>
            <span className="text-[10px] font-semibold text-secondary uppercase tracking-[0.15em] leading-none mt-1">
              Event Solutions
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8" id="desktop-nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium relative group py-2"
              id={`nav-link-${item.id}`}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* CTAs & Utilities */}
        <div className="hidden md:flex items-center gap-4" id="desktop-actions">
          {/* Language Switcher */}
          <button
            onClick={() => onLanguageChange(currentLang === 'th' ? 'en' : 'th')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 text-xs font-semibold text-secondary hover:bg-black/5 transition-all cursor-pointer"
            id="lang-toggle-btn"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-secondary" />
            <span>{currentLang === 'th' ? 'EN' : 'TH'}</span>
          </button>

          {/* Quotation Button */}
          <button
            onClick={onRequestQuotation}
            className="bg-primary text-white px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-secondary hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
            id="nav-quotation-btn"
          >
            {t.nav.requestQuotation}
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="flex md:hidden items-center gap-3" id="mobile-utils">
          <button
            onClick={() => onLanguageChange(currentLang === 'th' ? 'en' : 'th')}
            className="flex items-center justify-center p-2 rounded-full border border-black/10 text-xs font-semibold text-secondary"
            id="mobile-lang-btn"
          >
            <Globe className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-primary hover:bg-black/5 rounded-full"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b border-black/10 overflow-hidden"
            id="mobile-nav-drawer"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="text-left py-2.5 text-on-surface-variant hover:text-primary font-medium text-sm border-b border-black/5"
                  id={`mobile-nav-link-${item.id}`}
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onRequestQuotation();
                }}
                className="w-full mt-2 bg-primary text-white text-center py-3 rounded-full text-sm font-semibold hover:bg-secondary transition-colors shadow-sm"
                id="mobile-nav-quotation-btn"
              >
                {t.nav.requestQuotation}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
