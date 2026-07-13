import { motion } from 'motion/react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface HeroProps {
  currentLang: Language;
}

export default function Hero({ currentLang }: HeroProps) {
  const t = TRANSLATIONS[currentLang];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section 
      id="home" 
      className="relative max-w-[1280px] mx-auto px-5 md:px-16 pt-36 pb-16 md:pt-48 md:pb-24 overflow-hidden bg-background"
    >
      {/* Delicate editorial ambient shadows/glows */}
      <div className="absolute top-10 right-10 w-[350px] h-[350px] bg-black/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -left-10 bottom-0 w-[250px] h-[250px] bg-black/[0.03] blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl flex flex-col items-start relative z-10"
        id="hero-content-block"
      >
        {/* Badge tag */}
        <motion.span
          variants={itemVariants}
          className="inline-block px-4 py-1.5 border border-primary/15 bg-primary/5 text-primary text-[11px] font-medium tracking-[0.2em] uppercase rounded-full mb-6"
          id="hero-badge"
        >
          {t.hero.badge}
        </motion.span>
 
        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-normal text-primary mb-8 thai-kerning leading-[1.08] tracking-tight"
          id="hero-title"
        >
          {currentLang === 'th' ? (
            <>
              ยกระดับงานกิจกรรมด้วย
              <br />
              <span className="text-secondary italic font-serif">มาตรฐานระดับสากล</span>
            </>
          ) : (
            <>
              {t.hero.title1}
              <br />
              <span className="text-secondary italic font-serif">{t.hero.title2}</span>
            </>
          )}
        </motion.h1>
 
        {/* Divider accent */}
        <motion.div 
          variants={itemVariants}
          className="h-[1px] w-24 bg-primary/20 mb-8"
        />
 
        {/* Description Paragraph */}
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base md:text-lg font-sans text-on-surface-variant max-w-2xl leading-relaxed font-normal"
          id="hero-description"
        >
          {t.hero.description}
        </motion.p>
      </motion.div>
    </section>
  );
}
