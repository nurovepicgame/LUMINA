import { CheckCircle2, Globe, Users } from 'lucide-react';
import { motion } from 'motion/react';
import aboutImage from '../assets/images/university_campus_about_1785093690516.jpg';

export function About() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };
  
  const itemVars = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="py-[80px] md:py-[80px] lg:py-[120px] px-6 md:px-16 bg-gray-50 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-[80px] items-center max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-67px" }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] bg-gradient-to-br from-navy to-navy-light rounded-[24px] overflow-hidden flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(212,168,67,0.2)_0%,transparent_50%)] z-10" />
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            src={aboutImage} 
            alt="Lumina University Campus" 
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
        </motion.div>
        
        <motion.div
          variants={containerVars}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-67px" }}
        >
          <motion.div variants={itemVars} className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-gold-dark mb-7 before:content-[''] before:w-9 before:h-[1px] before:bg-gold after:content-[''] after:w-9 after:h-[1px] after:bg-gold justify-start">
            О университете
          </motion.div>
          
          <motion.h2 variants={itemVars} className="font-serif text-[clamp(32px,5vw,44px)] font-bold leading-[1.1] mb-9 tracking-[-1.3px] text-navy">
            Традиции excellence с 1979 года
          </motion.h2>
          
          <motion.p variants={itemVars} className="text-[16px] leading-[1.8] text-gray-600 mb-6">
            Lumina University — это не просто учебное заведение. Это сообщество мыслителей, исследователей и лидеров, которые формируют будущее.
          </motion.p>
          <motion.p variants={itemVars} className="text-[16px] leading-[1.8] text-gray-600 mb-12">
            Мы объединяем классические академические традиции с современными технологиями обучения, создавая среду, где каждый студент может раскрыть свой потенциал.
          </motion.p>
          
          <div className="grid gap-6 mt-12">
            <motion.div variants={itemVars} className="flex items-center gap-6 p-6 bg-white rounded-2xl transition-all duration-300 hover:translate-x-3 hover:shadow-[0_4px_20px_rgba(26,54,93,0.06)]">
              <div className="w-[44px] h-[44px] bg-[rgba(212,168,67,0.15)] rounded-[10px] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-[20px] h-[20px] text-gold-dark" />
              </div>
              <div className="font-semibold text-[15px] text-navy">Бакалавриат, магистратура, аспирантура</div>
            </motion.div>
            <motion.div variants={itemVars} className="flex items-center gap-6 p-6 bg-white rounded-2xl transition-all duration-300 hover:translate-x-3 hover:shadow-[0_4px_20px_rgba(26,54,93,0.06)]">
              <div className="w-[44px] h-[44px] bg-[rgba(212,168,67,0.15)] rounded-[10px] flex items-center justify-center shrink-0">
                <Globe className="w-[20px] h-[20px] text-gold-dark" />
              </div>
              <div className="font-semibold text-[15px] text-navy">Международные программы обмена</div>
            </motion.div>
            <motion.div variants={itemVars} className="flex items-center gap-6 p-6 bg-white rounded-2xl transition-all duration-300 hover:translate-x-3 hover:shadow-[0_4px_20px_rgba(26,54,93,0.06)]">
              <div className="w-[44px] h-[44px] bg-[rgba(212,168,67,0.15)] rounded-[10px] flex items-center justify-center shrink-0">
                <Users className="w-[20px] h-[20px] text-gold-dark" />
              </div>
              <div className="font-semibold text-[15px] text-navy">Сообщество из 12 000+ студентов</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
