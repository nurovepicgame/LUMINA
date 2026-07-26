import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Анна Смирнова',
      role: 'Выпускница 2024, Data Scientist в Yandex',
      text: 'Обучение в Lumina дало мне не только сильную техническую базу, но и навыки решения реальных бизнес-задач. Практика началась с первого курса, и к моменту выпуска у меня уже был оффер.',
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      name: 'Михаил Чен',
      role: 'Студент 3 курса, Экономика',
      text: 'Что меня больше всего впечатляет здесь — это открытость преподавателей. Можно подойти после лекции с любой безумной идеей стартапа, и тебе помогут её структурировать.',
      avatar: 'https://i.pravatar.cc/150?img=11'
    },
    {
      name: 'Елена Коваль',
      role: 'Выпускница 2022, Архитектор',
      text: 'Программа обмена с Миланским политехом, которую организовал университет, полностью перевернула мое видение дизайна. Это бесценный опыт, который сформировал меня как профессионала.',
      avatar: 'https://i.pravatar.cc/150?img=5'
    }
  ];

  return (
    <section id="testimonials" className="py-[80px] lg:py-[120px] px-6 md:px-16 bg-gray-50 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-[700px] mx-auto text-center mb-12 lg:mb-20"
      >
        <div className="inline-flex items-center justify-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-gold-dark mb-7 before:content-[''] before:w-9 before:h-[1px] before:bg-gold after:content-[''] after:w-9 after:h-[1px] after:bg-gold">
          Отзывы
        </div>
        <h2 className="font-serif text-[clamp(36px,6vw,56px)] font-bold leading-[1.1] tracking-[-1px] mb-7 text-navy">
          Истории наших студентов
        </h2>
        <p className="text-[15px] md:text-[17px] leading-[1.7] text-gray-600">
          Узнайте, как обучение в Lumina University повлияло на карьеру и жизнь наших выпускников.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] max-w-[1400px] mx-auto">
        {testimonials.map((t, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-33px" }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            whileHover={{ y: -10 }}
            key={idx} 
            className="bg-white rounded-[24px] p-[40px] shadow-[0_10px_30px_rgba(26,54,93,0.04)] relative transition-all duration-300 hover:shadow-[0_20px_40px_rgba(26,54,93,0.08)]"
          >
            <Quote className="absolute top-[30px] right-[30px] w-[60px] h-[60px] text-gray-50 rotate-180" />
            <div className="flex gap-1 mb-9 text-gold">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-[16px] h-[16px] fill-current" />
              ))}
            </div>
            <p className="text-gray-600 text-[15px] leading-[1.7] mb-12 relative z-10 font-serif italic">
              "{t.text}"
            </p>
            <div className="flex items-center gap-6">
              <img src={t.avatar} referrerPolicy="no-referrer" alt={t.name} className="w-[56px] h-[56px] rounded-full object-cover border-4 border-gray-50" />
              <div>
                <h4 className="font-bold text-navy text-[16px]">{t.name}</h4>
                <div className="text-[14px] text-gray-500 mt-1">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
