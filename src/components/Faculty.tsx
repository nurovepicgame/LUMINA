import { motion } from 'motion/react';
import profImg from '../assets/images/faculty_professor_1785094478000.jpg';
import sciImg from '../assets/images/faculty_scientist_1785094491701.jpg';

export function Faculty() {
  return (
    <section id="faculty" className="py-[80px] lg:py-[120px] px-6 md:px-16 bg-gray-50 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[700px] mx-auto text-center mb-12 lg:mb-20"
      >
        <div className="inline-flex items-center justify-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-gold-dark mb-7 before:content-[''] before:w-9 before:h-[1px] before:bg-gold after:content-[''] after:w-9 after:h-[1px] after:bg-gold">
          Наши преподаватели
        </div>
        <h2 className="font-serif text-[clamp(36px,6vw,56px)] font-bold leading-[1.1] tracking-[-1px] mb-7 text-navy">
          Учитесь у лучших
        </h2>
        <p className="text-[15px] md:text-[17px] leading-[1.7] text-gray-600">
          Наш профессорско-преподавательский состав объединяет выдающихся ученых, практиков из индустрии и новаторов, готовых делиться своим опытом.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px] max-w-[1200px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-33px" }}
          transition={{ duration: 0.8 }}
          className="group bg-white rounded-[24px] overflow-hidden border border-gray-200 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(26,54,93,0.08)]"
        >
          <div className="aspect-[16/10] overflow-hidden">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8 }}
              src={profImg} 
              alt="Профессор" 
              className="w-full h-full object-cover transition-transform duration-700" 
            />
          </div>
          <div className="p-[32px]">
            <div className="text-gold-dark font-semibold text-[13px] mb-3 uppercase tracking-wide">Доктор исторических наук</div>
            <h3 className="font-serif text-[26px] font-bold text-navy mb-4">Роберт Уоллес</h3>
            <p className="text-gray-600 text-[15px] leading-[1.7]">
              Ведущий специалист в области современной истории. Автор 5 книг и более 100 научных публикаций. Его лекции — это всегда глубокое погружение в контекст эпохи и интерактивный диалог со студентами.
            </p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-33px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="group bg-white rounded-[24px] overflow-hidden border border-gray-200 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(26,54,93,0.08)]"
        >
          <div className="aspect-[16/10] overflow-hidden">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8 }}
              src={sciImg} 
              alt="Ученый" 
              className="w-full h-full object-cover transition-transform duration-700" 
            />
          </div>
          <div className="p-[32px]">
            <div className="text-gold-dark font-semibold text-[13px] mb-3 uppercase tracking-wide">Профессор биоинженерии</div>
            <h3 className="font-serif text-[26px] font-bold text-navy mb-4">Элизабет Чен</h3>
            <p className="text-gray-600 text-[15px] leading-[1.7]">
              Руководитель лаборатории молекулярной биологии. Лауреат международных премий за разработку инновационных методов диагностики. Вдохновляет новое поколение ученых на открытия.
            </p>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-[60px] text-center"
      >
        <a href="#programs" className="inline-flex items-center gap-3 text-navy font-semibold text-[15px] hover:text-gold-dark transition-colors duration-300">
          Смотреть весь состав
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      </motion.div>
    </section>
  );
}
