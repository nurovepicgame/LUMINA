import { motion } from 'motion/react';
import libImg from '../assets/images/library_students_1785094371271.jpg';
import labImg from '../assets/images/science_lab_1785094388412.jpg';
import campusImg from '../assets/images/campus_life_1785094404979.jpg';

export function CampusLife() {
  return (
    <section id="campus" className="py-[80px] lg:py-[120px] px-6 md:px-16 bg-white overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[700px] mx-auto text-center mb-12 lg:mb-20"
      >
        <div className="inline-flex items-center justify-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-gold-dark mb-7 before:content-[''] before:w-9 before:h-[1px] before:bg-gold after:content-[''] after:w-9 after:h-[1px] after:bg-gold">
          Студенческая жизнь
        </div>
        <h2 className="font-serif text-[clamp(36px,6vw,56px)] font-bold leading-[1.1] tracking-[-1px] mb-7 text-navy">
          Кампус, который вдохновляет
        </h2>
        <p className="text-[15px] md:text-[17px] leading-[1.7] text-gray-600">
          Инфраструктура мирового уровня для учебы, исследований и отдыха. Мы создали среду, в которой хочется развиваться каждый день.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-33px" }}
          transition={{ duration: 0.7 }}
          className="group relative rounded-[24px] overflow-hidden aspect-square lg:aspect-[3/4]"
        >
          <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/30 to-transparent z-10" />
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            src={libImg} 
            alt="Библиотека" 
            className="w-full h-full object-cover transition-transform duration-700" 
          />
          <div className="absolute bottom-0 left-0 right-0 p-[32px] z-20">
            <h3 className="text-white font-serif text-[28px] font-bold mb-4">Современная библиотека</h3>
            <p className="text-white/80 text-[15px] leading-[1.6]">Более 2 миллионов печатных изданий и доступ к крупнейшим мировым электронным базам данных.</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-33px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="group relative rounded-[24px] overflow-hidden aspect-square lg:aspect-[3/4]"
        >
          <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/30 to-transparent z-10" />
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            src={labImg} 
            alt="Лаборатории" 
            className="w-full h-full object-cover transition-transform duration-700" 
          />
          <div className="absolute bottom-0 left-0 right-0 p-[32px] z-20">
            <h3 className="text-white font-serif text-[28px] font-bold mb-4">Научные лаборатории</h3>
            <p className="text-white/80 text-[15px] leading-[1.6]">Передовое оборудование для исследований в области биотехнологий, физики и инженерии.</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-33px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="group relative rounded-[24px] overflow-hidden aspect-square lg:aspect-[3/4]"
        >
          <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/30 to-transparent z-10" />
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            src={campusImg} 
            alt="Кампус" 
            className="w-full h-full object-cover transition-transform duration-700" 
          />
          <div className="absolute bottom-0 left-0 right-0 p-[32px] z-20">
            <h3 className="text-white font-serif text-[28px] font-bold mb-4">Зеленый кампус</h3>
            <p className="text-white/80 text-[15px] leading-[1.6]">Открытые пространства для общения, спорта и творчества в самом сердце города.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
