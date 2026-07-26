import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Cta() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-[80px] lg:py-[120px] px-6 md:px-16 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gold opacity-5 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy opacity-5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-[1200px] mx-auto bg-navy rounded-[32px] overflow-hidden relative shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-6 md:p-10 relative z-10"
          >
            <h2 className="font-serif text-[clamp(32px,5vw,48px)] font-bold text-white leading-[1.1] mb-9">
              Готовы сделать первый шаг?
            </h2>
            <p className="text-white/70 text-[16px] leading-[1.6] mb-12">
              Оставьте заявку на консультацию с приемной комиссией. Мы поможем подобрать идеальную программу и расскажем о стипендиях.
            </p>
            
            <ul className="grid gap-6 list-none p-0 mb-12 text-white">
              {[
                'Индивидуальная консультация',
                'Помощь с выбором программы',
                'Инструкция по поступлению',
                'Информация о грантах'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-[14px]">
                  <CheckCircle2 className="w-[20px] h-[20px] text-gold shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-6 md:p-10 bg-navy-dark relative z-10 flex flex-col justify-center"
          >
            <div className="bg-white rounded-[24px] p-6 md:p-10 shadow-xl relative overflow-hidden">
              <AnimatePresence>
                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 bg-white z-20 flex flex-col items-center justify-center text-center p-6"
                  >
                    <div className="w-[60px] h-[60px] bg-green-50 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-[30px] h-[30px] text-green-500" />
                    </div>
                    <h3 className="text-[20px] md:text-[24px] font-bold text-navy mb-3">Заявка отправлена!</h3>
                    <p className="text-gray-500 text-[15px]">Наш менеджер свяжется с вами в течение 24 часов.</p>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <h3 className="text-[20px] md:text-[24px] font-bold text-navy mb-9 font-serif">Оставить заявку</h3>
              
              <form onSubmit={handleSubmit} className="grid gap-6">
                <div>
                  <input type="text" required placeholder="Ваше имя" className="w-full bg-gray-50 border border-gray-200 rounded-[12px] px-7 py-6 text-[14px] outline-none transition-all duration-300 focus:border-navy focus:bg-white focus:shadow-[0_0_0_4px_rgba(26,54,93,0.05)]" />
                </div>
                <div>
                  <input type="email" required placeholder="Email адрес" className="w-full bg-gray-50 border border-gray-200 rounded-[12px] px-7 py-6 text-[14px] outline-none transition-all duration-300 focus:border-navy focus:bg-white focus:shadow-[0_0_0_4px_rgba(26,54,93,0.05)]" />
                </div>
                <div>
                  <input type="tel" required placeholder="Номер телефона" className="w-full bg-gray-50 border border-gray-200 rounded-[12px] px-7 py-6 text-[14px] outline-none transition-all duration-300 focus:border-navy focus:bg-white focus:shadow-[0_0_0_4px_rgba(26,54,93,0.05)]" />
                </div>
                
                <button type="submit" className="w-full bg-navy text-white rounded-[12px] px-7 py-6 font-bold text-[15px] flex items-center justify-center gap-3 transition-all duration-300 hover:bg-gold mt-3 group cursor-pointer border-none">
                  Получить консультацию
                  <ArrowRight className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-2" />
                </button>
                
                <div className="text-center text-gray-500 text-[14px] mt-2">
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
