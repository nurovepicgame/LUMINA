import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-[100px] lg:pt-[120px] pb-[60px] md:pb-[80px] px-6 md:px-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden bg-white">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity bg-navy-dark"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-navy rounded-full blur-[80px] opacity-[0.04]" />
        <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-gold rounded-full blur-[100px] opacity-[0.04]" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-white/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[80px] items-center w-full max-w-[1400px] mx-auto relative z-10">
        <div className="max-w-[600px]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 bg-[rgba(212,168,67,0.12)] text-gold-dark px-6 py-3 rounded-full text-[13px] font-semibold mb-12"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              <path d="M12 2L15 9L22 9L16 14L18 21L12 17L6 21L8 14L2 9L9 9Z"/>
            </svg>
            Набор 2026 открыт
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-[clamp(40px,9vw,80px)] font-bold leading-[1.05] tracking-tight mb-9 text-navy"
          >
            Образование, которое <span className="text-gold-dark italic">меняет</span> жизнь
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[16px] md:text-[18px] leading-[1.7] text-gray-600 mb-15 max-w-[480px]"
          >
            Lumina University — это место, где традиции академического совершенства встречаются с инновациями будущего. Открой свой путь к знаниям.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 items-center"
          >
            <a href="#programs" className="w-full sm:w-auto bg-navy text-white px-12 py-6 rounded-full font-semibold text-[15px] flex items-center justify-center gap-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-navy-light hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(26,54,93,0.2)] group">
              Выбрать программу
              <ArrowRight className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-2" />
            </a>
            <a href="#about" className="w-full sm:w-auto text-navy font-semibold text-[15px] flex items-center justify-center gap-4 px-6 py-6 transition-all duration-300 hover:text-gold-dark group">
              <span className="w-15 h-15 bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gold group-hover:text-white">
                <Play className="w-[18px] h-[18px] ml-1" fill="currentColor" />
              </span>
              Узнать больше
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="relative hidden lg:flex justify-center items-center"
        >
          <div className="relative w-full max-w-[400px]">
            <img src="/logo.png" alt="Lumina Hero Logo" className="w-full h-auto drop-shadow-2xl" />
            
            <motion.div 
              animate={{ y: [-15, 15, -15] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-[10%] -right-[20px] bg-white px-7 py-6 rounded-3xl shadow-[0_4px_20px_rgba(26,54,93,0.08)] flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-white font-bold text-[16px]">
                ✓
              </div>
              <div className="text-[13px] font-semibold text-navy">
                Аккредитация
                <span className="block text-[11px] font-normal text-gray-600 mt-1">Международный стандарт</span>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [15, -15, 15] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
              className="absolute bottom-[20%] -left-[30px] bg-white px-7 py-6 rounded-3xl shadow-[0_4px_20px_rgba(26,54,93,0.08)] flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center text-gold text-[16px]">
                ★
              </div>
              <div className="text-[13px] font-semibold text-navy">
                Топ-50
                <span className="block text-[11px] font-normal text-gray-600 mt-1">В рейтинге вузов</span>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-[5%] right-[10%] bg-white px-7 py-6 rounded-3xl shadow-[0_4px_20px_rgba(26,54,93,0.08)] flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full border-2 border-navy bg-[#e8f4f8] flex items-center justify-center text-navy font-bold text-[12px]">
                12k
              </div>
              <div className="text-[13px] font-semibold text-navy">
                12 000+
                <span className="block text-[11px] font-normal text-gray-600 mt-1">Студентов</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
