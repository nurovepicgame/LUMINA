import { BookOpen, Trophy, Compass, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export function Features() {
  const features = [
    { title: 'Инновационное обучение', desc: 'Проектная работа, перевернутые классы и геймификация делают процесс учебы увлекательным.', icon: BookOpen },
    { title: 'Мировое признание', desc: 'Дипломы Lumina University котируются ведущими работодателями по всему миру.', icon: Trophy },
    { title: 'Глобальные перспективы', desc: 'Учитесь по обмену в партнерских вузах Европы, Азии и Америки без потери года.', icon: Compass },
    { title: 'Карьерный центр', desc: 'Помогаем с резюме, организуем стажировки и ярмарки вакансий с первого курса.', icon: Briefcase },
  ];

  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="features" className="py-[80px] lg:py-[120px] px-6 md:px-16 bg-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(212,168,67,0.1)_0%,transparent_60%)] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(42,74,127,0.4)_0%,transparent_60%)] translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-[1400px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[80px] items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-33px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-gold mb-7 before:content-[''] before:w-9 before:h-[1px] before:bg-gold after:content-[''] after:w-9 after:h-[1px] after:bg-gold justify-start">
            Почему мы
          </div>
          <h2 className="font-serif text-[clamp(36px,6vw,56px)] font-bold leading-[1.1] tracking-[-1px] mb-9 text-white">
            Формируем лидеров завтрашнего дня
          </h2>
          <p className="text-[15px] md:text-[17px] leading-[1.8] text-white/70 mb-12">
            Мы не просто даем знания, мы учим применять их на практике. Наша цель — подготовить вас к успешной карьере и жизни в быстро меняющемся мире.
          </p>
          
          <a href="#about" className="inline-flex items-center justify-center bg-gold text-navy font-bold text-[15px] px-12 py-6 rounded-full transition-all duration-300 hover:bg-white hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(212,168,67,0.3)]">
            История успеха
          </a>
        </motion.div>
        
        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-33px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div 
              variants={itemVars}
              whileHover={{ y: -10 }}
              key={idx} 
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[20px] p-[32px] transition-all duration-300 hover:bg-white/10"
            >
              <div className="w-[48px] h-[48px] rounded-[14px] bg-white/10 flex items-center justify-center mb-9 text-gold">
                <feature.icon className="w-[24px] h-[24px]" />
              </div>
              <h3 className="text-white font-serif text-[18px] md:text-[20px] font-bold mb-4">{feature.title}</h3>
              <p className="text-white/60 text-[14px] leading-[1.6]">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
