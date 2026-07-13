import { motion } from 'motion/react';
import { Language } from '../types';
import { PROCESS_STEPS_DATA, TRANSLATIONS } from '../translations';

interface ProcessSectionProps {
  currentLang: Language;
}

export default function ProcessSection({ currentLang }: ProcessSectionProps) {
  const t = TRANSLATIONS[currentLang];
  const steps = PROCESS_STEPS_DATA[currentLang];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section 
      id="process" 
      className="bg-secondary-container border-y border-black/[0.05] py-24 md:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-primary mb-4"
            id="process-title"
          >
            {t.process.sectionTitle}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-on-surface-variant max-w-xl mx-auto text-sm md:text-base font-sans"
            id="process-subtitle"
          >
            {t.process.sectionSubtitle}
          </motion.p>
        </div>
 
        {/* Steps Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
          id="process-steps-grid"
        >
          {steps.map((step) => (
            <motion.div 
              key={step.stepNumber}
              variants={itemVariants}
              className="text-center group flex flex-col items-center"
              id={`process-step-item-${step.stepNumber}`}
            >
              {/* Giant elegant beige-tinted step number */}
              <div className="text-6xl md:text-7xl lg:text-8xl font-normal font-serif italic text-primary/10 group-hover:text-primary/25 transition-colors duration-300 select-none">
                {step.stepNumber}
              </div>
 
               {/* Step Title */}
              <h4 className="text-xl md:text-2xl font-serif font-normal text-primary mb-3">
                {step.title}
              </h4>

              {/* Step Description */}
              <p className="text-on-surface-variant text-sm md:text-base font-sans max-w-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
