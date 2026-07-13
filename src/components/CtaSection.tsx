import { motion } from 'motion/react';
import { Mail, Briefcase } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface CtaSectionProps {
  currentLang: Language;
  onRequestQuotation: () => void;
  onViewPortfolio: () => void;
}

export default function CtaSection({
  currentLang,
  onRequestQuotation,
  onViewPortfolio,
}: CtaSectionProps) {
  const t = TRANSLATIONS[currentLang];

  return (
    <section id="contact" className="max-w-[1280px] mx-auto px-5 md:px-16 py-16 md:py-24">
      <div className="relative rounded-[2rem] overflow-hidden p-10 sm:p-16 md:p-24 text-center shadow-xl">
        {/* Background Image with Light Luxurious Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Cinematic luxury event space with deep navy and gold lighting accentuation"
            className="w-full h-full object-cover select-none"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbv6WJJ6xeZQLe7Y98-pjK77mqSdNqbDRa2IVJGhvWvwwkQtr2NvCwHQdAp1TkRAdWGtvYXpI9fmpCpCpCdPjhlLfotdshbtkQVybH4D4bNbNffS10b3b14g3vAS-4ldKnwNW-tvPVZv3iL19ISZx7ujjkNeqBFGgYQjswDws9TUrHMw8aFieFmbSrEYq6GeVFq6wSHYXF4UD6XYkppFAk2u2dWw2sej8dgb3tsSyQASIWsZDbLvk1fg"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-white/92 backdrop-blur-[3px]" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-primary mb-6 leading-tight thai-kerning"
            id="cta-title"
          >
            {t.cta.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-on-surface-variant text-sm sm:text-base md:text-lg mb-12 font-sans max-w-2xl mx-auto leading-relaxed"
            id="cta-subtitle"
          >
            {t.cta.subtitle}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6"
            id="cta-actions"
          >
            {/* Primary Action */}
            <button
              onClick={onRequestQuotation}
              className="flex items-center justify-center gap-2 px-8 py-4 sm:px-10 sm:py-5 bg-primary text-white hover:bg-secondary font-bold rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-md cursor-pointer text-sm sm:text-base font-sans"
              id="cta-primary-btn"
            >
              <Mail className="w-5 h-5 text-white" />
              <span>{t.cta.contactBtn}</span>
            </button>

            {/* Secondary Action */}
            <button
              onClick={onViewPortfolio}
              className="flex items-center justify-center gap-2 px-8 py-4 sm:px-10 sm:py-5 border border-primary/20 text-primary font-bold rounded-full hover:bg-black/5 active:scale-95 transition-all duration-300 cursor-pointer text-sm sm:text-base font-sans"
              id="cta-secondary-btn"
            >
              <Briefcase className="w-5 h-5 text-primary" />
              <span>{t.cta.portfolioBtn}</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
