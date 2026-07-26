import { motion } from 'motion/react';

export function Stats() {
  const stats = [
    { value: '45+', label: 'Лет опыта' },
    { value: '120', label: 'Программ обучения' },
    { value: '94%', label: 'Трудоустройство' },
    { value: '38', label: 'Стран-партнёров' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-navy px-6 py-[40px] md:py-[64px] md:px-16 rounded-[24px] grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 relative z-20 -mt-10 md:-mt-15 mx-6 md:mx-16 lg:mx-24 shadow-xl"
    >
      {stats.map((stat, idx) => (
        <motion.div 
          key={idx} 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="text-center text-white"
        >
          <div className="font-serif text-[clamp(28px,4vw,36px)] md:text-[clamp(32px,5vw,48px)] font-bold text-gold leading-none mb-3">{stat.value}</div>
          <div className="text-[14px] opacity-80 font-normal">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}
