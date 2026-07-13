import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Users, Store, Truck, Wrench, ChevronRight } from 'lucide-react';
import { Language, ServiceId } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../translations';

interface ServiceDetailModalProps {
  currentLang: Language;
  selectedServiceId: ServiceId | null;
  onClose: () => void;
  onStartQuotation: (id: ServiceId) => void;
}

export default function ServiceDetailModal({
  currentLang,
  selectedServiceId,
  onClose,
  onStartQuotation,
}: ServiceDetailModalProps) {
  if (!selectedServiceId) return null;

  const t = TRANSLATIONS[currentLang];
  const service = SERVICES_DATA[currentLang].find((s) => s.id === selectedServiceId);

  if (!service) return null;

  // Render the matching Lucide icon
  const renderIcon = (id: ServiceId) => {
    const iconClass = "w-8 h-8 text-primary";
    switch (id) {
      case 'event-staffing':
        return <Users className={iconClass} />;
      case 'retail-support':
        return <Store className={iconClass} />;
      case 'roadshows':
        return <Truck className={iconClass} />;
      case 'on-site-management':
        return <Wrench className={iconClass} />;
      default:
        return <Users className={iconClass} />;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="service-modal-overlay">
        {/* Backdrop blur & fade */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          id="service-modal-backdrop"
        />

        {/* Modal Body */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh] border border-black/5"
          id="service-modal-content"
        >
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-black/[0.06] flex items-center justify-between bg-[#f9f9fb]">
            <div className="flex items-center gap-4">
              <div className="p-3.5 bg-[#eaeaea] rounded-xl shadow-sm border border-black/[0.04]">
                {renderIcon(service.id)}
              </div>
              <div>
                <h3 className="font-serif text-xl md:text-2xl font-normal text-primary">
                  {service.title}
                </h3>
                <span className="text-xs text-secondary font-semibold uppercase tracking-wider">
                  KRIS Professional Services
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 transition-colors text-on-surface-variant hover:text-primary cursor-pointer"
              id="service-modal-close-btn"
              title={t.serviceModal.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Scroll Area */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1 bg-white">
            {/* Extended Description */}
            <div className="space-y-4">
              <p className="text-on-surface text-base leading-relaxed font-sans font-medium">
                {service.description}
              </p>
              <p className="text-on-surface-variant text-sm md:text-base leading-relaxed font-sans">
                {service.longDescription}
              </p>
            </div>

            {/* Core Offerings List */}
            <div className="space-y-4">
              <h4 className="font-serif font-normal text-primary text-base md:text-lg">
                {currentLang === 'th' ? 'จุดเด่นของบริการ' : 'Service Offerings'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-secondary-container p-4 rounded-xl border border-black/[0.04]">
                    <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm text-on-surface font-sans font-medium">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialized Sub-services */}
            <div className="space-y-4">
              <h4 className="font-serif font-normal text-primary text-base md:text-lg">
                {t.serviceModal.subServicesTitle}
              </h4>
              <div className="space-y-4">
                {service.subServices.map((sub, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4 p-4 border border-black/[0.04] rounded-2xl hover:bg-black/[0.02] transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs font-bold font-sans shrink-0">
                        {index + 1}
                      </div>
                      <h5 className="font-serif font-normal text-primary text-sm sm:text-base md:hidden">
                        {sub.title}
                      </h5>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-serif font-normal text-primary text-sm sm:text-base hidden md:block">
                        {sub.title}
                      </h5>
                      <p className="text-on-surface-variant text-xs sm:text-sm font-sans mt-1 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-6 md:p-8 bg-[#f2f2f5] border-t border-black/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-xs text-on-surface-variant font-sans font-medium text-center sm:text-left">
              * {currentLang === 'th' ? 'ปรึกษาและออกแบบสเป็กฟรี ไม่มีค่าใช้จ่าย' : 'Free consultation and staffing structure planning.'}
            </span>
            <button
              onClick={() => onStartQuotation(service.id)}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white rounded-full hover:bg-secondary font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              id="service-modal-action-btn"
            >
              <span>{t.serviceModal.requestQuotationForThis}</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
