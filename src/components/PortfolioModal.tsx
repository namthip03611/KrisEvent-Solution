import { motion, AnimatePresence } from 'motion/react';
import { X, Award, Users, CheckCircle2, MapPin } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../translations';

interface PortfolioModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
}

interface Project {
  title: string;
  category: string;
  location: string;
  stats: string;
  description: string;
  image: string;
}

const PROJECTS: Record<Language, Project[]> = {
  th: [
    {
      title: 'งานมหกรรมนวัตกรรมระดับภูมิภาค (Tech Expo 2026)',
      category: 'Event Staffing & On-site',
      location: 'BITEC Bangna, Bangkok',
      stats: 'สตาฟสนับสนุน 48 คน | ผู้ร่วมงาน 25,000+ คน',
      description: 'คัดสรรสตาฟภาษาอังกฤษ/ไทย ต้อนรับ และทีมงานอำนวยความสะดวก ควบคุมความราบรื่นตลอด 4 วันจัดแสดงเทคโนโลยีอย่างไม่มีที่ติ',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbv6WJJ6xeZQLe7Y98-pjK77mqSdNqbDRa2IVJGhvWvwwkQtr2NvCwHQdAp1TkRAdWGtvYXpI9fmpCpCdPjhlLfotdshbtkQVybH4D4bNbNffS10b3b14g3vAS-4ldKnwNW-tvPVZv3iL19ISZx7ujjkNeqBFGgYQjswDws9TUrHMw8aFieFmbSrEYq6GeVFq6wSHYXF4UD6XYkppFAk2u2dWw2sej8dgb3tsSyQASIWsZDbLvk1fg'
    },
    {
      title: 'เปิดตัวน้ำหอมแบรนด์หรู (Luxury Essence Launch)',
      category: 'Retail Support & BA',
      location: 'Siam Paragon, Bangkok',
      stats: 'สตาฟ PC & BA 12 คน | ยอดขายเติบโต +150%',
      description: 'บริการฝึกอบรมและคัดหาที่ปรึกษาความงาม (Beauty Advisor) แนะนำกลิ่นน้ำหอมลิมิเต็ดอย่างมืออาชีพ ดึงดูดและปิดการขายได้อย่างน่าทึ่ง',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbv6WJJ6xeZQLe7Y98-pjK77mqSdNqbDRa2IVJGhvWvwwkQtr2NvCwHQdAp1TkRAdWGtvYXpI9fmpCpCdPjhlLfotdshbtkQVybH4D4bNbNffS10b3b14g3vAS-4ldKnwNW-tvPVZv3iL19ISZx7ujjkNeqBFGgYQjswDws9TUrHMw8aFieFmbSrEYq6GeVFq6wSHYXF4UD6XYkppFAk2u2dWw2sej8dgb3tsSyQASIWsZDbLvk1fg'
    },
    {
      title: 'กองทัพโรดโชว์เครื่องดื่มสุขภาพ (Healthy Drink Caravan)',
      category: 'Roadshows & Troop',
      location: '18 จังหวัดทั่วภาคกลางและภาคเหนือ',
      stats: 'กระจายตัวอย่างทดลอง 80,000 ขวด | 3 ขบวนคาราวาน',
      description: 'ประสานงานสิทธิ์ใช้เสียง เส้นทางจอดกิจกรรม บูธเคลื่อนที่ และจัดทีม Troop สปอร์ตเดินสายสร้างความคึกคักแบบเข้าถึงหน้าตลาดชุมชน',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbv6WJJ6xeZQLe7Y98-pjK77mqSdNqbDRa2IVJGhvWvwwkQtr2NvCwHQdAp1TkRAdWGtvYXpI9fmpCpCdPjhlLfotdshbtkQVybH4D4bNbNffS10b3b14g3vAS-4ldKnwNW-tvPVZv3iL19ISZx7ujjkNeqBFGgYQjswDws9TUrHMw8aFieFmbSrEYq6GeVFq6wSHYXF4UD6XYkppFAk2u2dWw2sej8dgb3tsSyQASIWsZDbLvk1fg'
    }
  ],
  en: [
    {
      title: 'Tech Expo 2026 Innovation Summit',
      category: 'Event Staffing & On-site',
      location: 'BITEC Bangna, Bangkok',
      stats: '48 Multilingual Staff | 25,000+ Attendants',
      description: 'Sourced professional bilingual registration officers, VIP hosts, and security ushers. Spearheaded perfect queue flows throughout the 4-day tech conference.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbv6WJJ6xeZQLe7Y98-pjK77mqSdNqbDRa2IVJGhvWvwwkQtr2NvCwHQdAp1TkRAdWGtvYXpI9fmpCpCdPjhlLfotdshbtkQVybH4D4bNbNffS10b3b14g3vAS-4ldKnwNW-tvPVZv3iL19ISZx7ujjkNeqBFGgYQjswDws9TUrHMw8aFieFmbSrEYq6GeVFq6wSHYXF4UD6XYkppFAk2u2dWw2sej8dgb3tsSyQASIWsZDbLvk1fg'
    },
    {
      title: 'Luxury Perfume Pop-up & Launch',
      category: 'Retail Support & BA',
      location: 'Siam Paragon, Bangkok',
      stats: '12 Luxury Brand Ambassadors | +150% Sales growth',
      description: 'Recruited and fully trained certified Beauty Advisors to represent the exclusive scent portfolio. Delivered exceptional conversion metrics and customer loyalty registrations.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbv6WJJ6xeZQLe7Y98-pjK77mqSdNqbDRa2IVJGhvWvwwkQtr2NvCwHQdAp1TkRAdWGtvYXpI9fmpCpCdPjhlLfotdshbtkQVybH4D4bNbNffS10b3b14g3vAS-4ldKnwNW-tvPVZv3iL19ISZx7ujjkNeqBFGgYQjswDws9TUrHMw8aFieFmbSrEYq6GeVFq6wSHYXF4UD6XYkppFAk2u2dWw2sej8dgb3tsSyQASIWsZDbLvk1fg'
    },
    {
      title: 'Active Healthy Drink National Roadshow',
      category: 'Roadshows & Troop',
      location: '18 Central & Northern Provinces',
      stats: '80,000 Samples Distributed | 3 Caravans',
      description: 'Coordinated local permissions, vehicle wrapping branding, route navigation, and sports promotion troops, driving massive consumer trials across commercial centers.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbv6WJJ6xeZQLe7Y98-pjK77mqSdNqbDRa2IVJGhvWvwwkQtr2NvCwHQdAp1TkRAdWGtvYXpI9fmpCpCdPjhlLfotdshbtkQVybH4D4bNbNffS10b3b14g3vAS-4ldKnwNW-tvPVZv3iL19ISZx7ujjkNeqBFGgYQjswDws9TUrHMw8aFieFmbSrEYq6GeVFq6wSHYXF4UD6XYkppFAk2u2dWw2sej8dgb3tsSyQASIWsZDbLvk1fg'
    }
  ]
};

export default function PortfolioModal({ currentLang, isOpen, onClose }: PortfolioModalProps) {
  if (!isOpen) return null;

  const projects = PROJECTS[currentLang];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" id="portfolio-modal-overlay">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          id="portfolio-modal-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[85vh] border border-black/5"
          id="portfolio-modal-window"
        >
          {/* Header */}
          <div className="p-6 border-b border-black/[0.06] flex items-center justify-between bg-[#f9f9fb]">
            <div className="flex items-center gap-2.5">
              <Award className="w-5.5 h-5.5 text-primary" />
              <h3 className="font-serif text-lg md:text-xl font-normal text-primary">
                {currentLang === 'th' ? 'ผลงานความสำเร็จของเรา' : 'Our Success Portfolio'}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 transition-colors text-on-surface-variant hover:text-primary cursor-pointer"
              id="portfolio-modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Portfolio List Scroll area */}
          <div className="p-6 overflow-y-auto space-y-8 flex-1 bg-white">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-[#fcfcfd] rounded-2xl border border-black/[0.05] overflow-hidden shadow-md hover:border-primary/20 transition-all flex flex-col md:flex-row group"
              >
                {/* Visual Thumbnail */}
                <div className="relative w-full md:w-44 h-40 md:h-auto shrink-0 bg-[#f5f5f7]">
                  <img
                    alt={project.title}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    src={project.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#fcfcfd] via-transparent to-transparent" />
                </div>

                {/* Text Summary Info */}
                <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div className="space-y-1.5 flex flex-col items-start">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 border border-primary/15 px-2 py-0.5 rounded">
                      {project.category}
                    </span>
                    <h4 className="font-serif font-normal text-primary text-sm sm:text-base leading-snug">
                      {project.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-on-surface-variant text-xs">
                      <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <p className="text-on-surface-variant text-xs sm:text-sm font-sans leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-[11px] text-primary font-semibold font-sans pt-2 border-t border-black/[0.05]">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>{project.stats}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
