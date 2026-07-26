import { ArrowRight, Monitor, TrendingUp, Cpu, Heart, Lightbulb, Palette } from 'lucide-react';
import { motion } from 'motion/react';

export function Programs() {
  const programs = [
    { title: 'Информатика и IT', desc: 'Программирование, искусственный интеллект, кибербезопасность и data science. Готовим специалистов будущего.', icon: Monitor, duration: '4 года', degree: 'Бакалавр' },
    { title: 'Экономика и бизнес', desc: 'Финансы, менеджмент, маркетинг и предпринимательство. Практический подход к бизнес-образованию.', icon: TrendingUp, duration: '4 года', degree: 'Бакалавр' },
    { title: 'Инженерия', desc: 'Машиностроение, робототехника, энергетика и нанотехнологии. Создаём инженеров мирового уровня.', icon: Cpu, duration: '5 лет', degree: 'Специалист' },
    { title: 'Медицина', desc: 'Лечебное дело, стоматология, фармация и биомедицина. Современные лаборатории и клиническая практика.', icon: Heart, duration: '6 лет', degree: 'Специалист' },
    { title: 'Психология', desc: 'Клиническая психология, когнитивные науки, HR-психология. Понимание человека в эпоху перемен.', icon: Lightbulb, duration: '4 года', degree: 'Бакалавр' },
    { title: 'Дизайн и искусство', desc: 'Графический дизайн, архитектура, медиа-арт и UX/UI. Творчество на стыке технологий и эстетики.', icon: Palette, duration: '4 года', degree: 'Бакалавр' },
  ];

  return (
    <section id="programs" className="py-[80px] lg:py-[120px] px-6 md:px-16 bg-white overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[700px] mx-auto text-center mb-12 lg:mb-20"
      >
        <div className="inline-flex items-center justify-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-gold-dark mb-7 before:content-[''] before:w-9 before:h-[1px] before:bg-gold after:content-[''] after:w-9 after:h-[1px] after:bg-gold">
          Направления
        </div>
        <h2 className="font-serif text-[clamp(36px,6vw,56px)] font-bold leading-[1.1] tracking-[-1px] mb-7 text-navy">
          Программы обучения
        </h2>
        <p className="text-[15px] md:text-[17px] leading-[1.7] text-gray-600">
          Выберите направление, которое соответствует вашим амбициям. Каждая программа разработана ведущими экспертами индустрии.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1400px] mx-auto">
        {programs.map((prog, idx) => (
          <motion.a 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-33px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            href="#contact" 
            key={idx} 
            className="block bg-white border border-gray-200 rounded-[20px] p-[36px] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer relative overflow-hidden group hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(26,54,93,0.1)] hover:border-transparent no-underline"
          >
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold scale-x-0 origin-left transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            
            <div className="w-[56px] h-[56px] bg-gray-50 rounded-[14px] flex items-center justify-center mb-9 transition-colors duration-300 group-hover:bg-navy text-navy group-hover:text-gold">
              <prog.icon className="w-[28px] h-[28px] transition-colors duration-300" strokeWidth={1.5} />
            </div>
            
            <h3 className="font-serif text-[22px] font-bold mb-4 text-navy">
              {prog.title}
            </h3>
            
            <p className="text-[14px] leading-[1.7] text-gray-600 mb-9">
              {prog.desc}
            </p>
            
            <div className="flex justify-between items-center pt-7 border-t border-gray-100 text-[13px] text-gray-600">
              <span><strong className="text-navy font-semibold">{prog.duration}</strong> · {prog.degree}</span>
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-gold group-hover:text-white group-hover:-rotate-45 text-navy">
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
