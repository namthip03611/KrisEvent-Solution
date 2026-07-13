import { Language, ServiceId } from '../types';
import { TRANSLATIONS } from '../translations';

interface FooterProps {
  currentLang: Language;
  onNavigate: (sectionId: string) => void;
  onSelectService: (id: ServiceId) => void;
  onRequestQuotation: () => void;
}

export default function Footer({
  currentLang,
  onNavigate,
  onSelectService,
  onRequestQuotation,
}: FooterProps) {
  const t = TRANSLATIONS[currentLang];

  return (
    <footer className="w-full border-t border-black/[0.06] bg-[#f2f2f5] py-16 font-sans relative z-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-12" id="footer-container">
        {/* Brand Column */}
        <div className="col-span-1" id="footer-col-brand">
          <div className="flex items-center gap-3 mb-6 cursor-pointer" onClick={() => onNavigate('home')}>
            <img
              alt="KRIS Logo"
              className="h-8 w-8 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCg9g8HxhzAITAC_uka5cfOy4Tp4kzcbIim5QBvj1ypHUQs1fnGEuiGvdLwI1Y95mhckObxcCkS3nPKuHNudFJLwC3hxrpJvM1258hW2WZmmCzBJJa-81Xcryv0EZTDx_g9jY9i22pDakZeZwClt5K7FBin38BthusGZw7VyJ4bdzYeQSJh6dlGZqLEtq-sCAiJe7dXctVGZnqa2XYYDlCxfNTkKoHu1y62QGwlKV77QwysxVWCQe2RAjq2-pSXw-GkHw"
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-bold font-serif text-primary tracking-tight">
              KRIS
            </span>
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            {t.footer.description}
          </p>
        </div>

        {/* Services Column */}
        <div className="flex flex-col gap-4" id="footer-col-services">
          <h5 className="text-primary font-serif italic font-normal text-sm tracking-wider uppercase">
            {t.footer.servicesTitle}
          </h5>
          <button
            onClick={() => onSelectService('event-staffing')}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            Event Staffing
          </button>
          <button
            onClick={() => onSelectService('retail-support')}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            Retail Support
          </button>
          <button
            onClick={() => onSelectService('roadshows')}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            Roadshows
          </button>
          <button
            onClick={() => onSelectService('on-site-management')}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            On-site Management
          </button>
        </div>

        {/* Company Column */}
        <div className="flex flex-col gap-4" id="footer-col-company">
          <h5 className="text-primary font-serif italic font-normal text-sm tracking-wider uppercase">
            {t.footer.companyTitle}
          </h5>
          <button
            onClick={() => onNavigate('process')}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            {t.footer.links.aboutUs}
          </button>
          <button
            onClick={onViewPortfolioMock}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            {t.footer.links.portfolio}
          </button>
          <button
            onClick={onRequestQuotation}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            {t.nav.requestQuotation}
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="text-left text-on-surface-variant text-sm hover:text-primary transition-colors cursor-pointer"
          >
            {t.footer.links.contact}
          </button>
        </div>

        {/* Legal Column */}
        <div className="flex flex-col gap-4" id="footer-col-legal">
          <h5 className="text-primary font-serif italic font-normal text-sm tracking-wider uppercase">
            {t.footer.legalTitle}
          </h5>
          <a
            href="#"
            className="text-on-surface-variant text-sm hover:text-primary transition-colors"
          >
            {t.footer.privacyPolicy}
          </a>
          <a
            href="#"
            className="text-on-surface-variant text-sm hover:text-primary transition-colors"
          >
            {t.footer.termsOfService}
          </a>
          <div className="mt-4 pt-4 border-t border-black/[0.08]">
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );

  // Fallback handler for portfolio click
  function onViewPortfolioMock() {
    onNavigate('services');
  }
}
