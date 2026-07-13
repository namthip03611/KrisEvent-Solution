import { motion } from 'motion/react';
import { Users, Store, Truck, Wrench, CheckCircle, ArrowRight } from 'lucide-react';
import { Language, ServiceId, ServiceItem } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../translations';

interface ServicesSectionProps {
  currentLang: Language;
  onSelectService: (id: ServiceId) => void;
}

export default function ServicesSection({ currentLang, onSelectService }: ServicesSectionProps) {
  const services = SERVICES_DATA[currentLang];
  const t = TRANSLATIONS[currentLang];

  // Helper to render the matching Lucide icon
  const renderIcon = (id: ServiceId) => {
    const iconClass = "w-8 h-8 transition-transform group-hover:scale-110 duration-300";
    switch (id) {
      case 'event-staffing':
        return <Users className={`${iconClass} text-primary`} />;
      case 'retail-support':
        return <Store className={`${iconClass} text-primary`} />;
      case 'roadshows':
        return <Truck className={`${iconClass} text-primary`} />;
      case 'on-site-management':
        return <Wrench className={`${iconClass} text-primary`} />;
      default:
        return <Users className={iconClass} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="services" className="max-w-[1280px] mx-auto px-5 md:px-16 py-16 md:py-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        id="services-grid-container"
      >
        {services.map((service) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            whileHover={{ 
              y: -8,
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.05)'
            }}
            onClick={() => onSelectService(service.id)}
            className="group relative overflow-hidden rounded-3xl bg-white p-8 md:p-12 border border-black/[0.06] hover:border-black/20 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-sm"
            id={`service-card-${service.id}`}
          >
            <div>
              {/* Icon Container */}
              <div className="mb-8 w-16 h-16 rounded-2xl flex items-center justify-center bg-secondary-container border border-black/[0.04]" id={`service-icon-bg-${service.id}`}>
                {renderIcon(service.id)}
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl md:text-3xl font-medium text-primary mb-4" id={`service-title-${service.id}`}>
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-on-surface-variant mb-8 text-sm md:text-base leading-relaxed font-sans" id={`service-desc-${service.id}`}>
                {service.description}
              </p>

              {/* Checklists */}
              <ul className="space-y-4 mb-8" id={`service-bullets-${service.id}`}>
                {service.bullets.map((bullet, index) => (
                  <li key={index} className="flex items-start gap-3 text-on-surface-variant text-sm md:text-base font-sans leading-snug">
                    <CheckCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* View details button at bottom */}
            <div className="flex items-center gap-2 text-secondary font-semibold text-xs uppercase tracking-wider group-hover:text-primary transition-colors mt-4">
              <span>{t.serviceModal.viewDetails}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2 duration-300" />
            </div>

            {/* Giant background faded watermark icon for elegant modern branding */}
            <div className="absolute -right-8 -bottom-8 opacity-[0.03] text-black transition-transform duration-700 group-hover:scale-125 group-hover:-rotate-12 pointer-events-none">
              {service.id === 'event-staffing' && <Users className="w-56 h-56" />}
              {service.id === 'retail-support' && <Store className="w-56 h-56" />}
              {service.id === 'roadshows' && <Truck className="w-56 h-56" />}
              {service.id === 'on-site-management' && <Wrench className="w-56 h-56" />}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
