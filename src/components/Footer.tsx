import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="bg-navy-dark pt-[80px] pb-9 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[60px] max-w-[1400px] mx-auto mb-[60px]">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-4 text-white mb-9">
            <img src="/logo.png" alt="Lumina Logo" className="w-[50px] h-[50px] object-contain" />
            <div className="font-serif font-bold text-[20px] md:text-[24px] tracking-tight">
              LUMINA
              <span className="block font-sans font-medium text-[11px] tracking-[2px] uppercase text-gold-dark -mt-2">
                University
              </span>
            </div>
          </div>
          <p className="text-white/60 text-[14px] leading-[1.7] mb-9">
            Образование, которое меняет жизни. С 1979 года мы готовим лидеров будущего.
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-[40px] h-[40px] bg-white/10 rounded-[10px] flex items-center justify-center transition-all duration-300 hover:bg-gold hover:-translate-y-1 text-white">
              <Facebook className="w-[18px] h-[18px]" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-[40px] h-[40px] bg-white/10 rounded-[10px] flex items-center justify-center transition-all duration-300 hover:bg-gold hover:-translate-y-1 text-white">
              <Instagram className="w-[18px] h-[18px]" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-[40px] h-[40px] bg-white/10 rounded-[10px] flex items-center justify-center transition-all duration-300 hover:bg-gold hover:-translate-y-1 text-white">
              <Twitter className="w-[18px] h-[18px]" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-[40px] h-[40px] bg-white/10 rounded-[10px] flex items-center justify-center transition-all duration-300 hover:bg-gold hover:-translate-y-1 text-white">
              <Linkedin className="w-[18px] h-[18px]" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-[16px] font-semibold mb-9 text-white">Университет</h4>
          <ul className="grid gap-4 list-none p-0 m-0">
            <li><a href="#about" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">О нас</a></li>
            <li><a href="#about" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">История</a></li>
            <li><a href="#campus" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Кампус</a></li>
            <li><a href="#features" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Преимущества</a></li>
            <li><a href="#testimonials" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Отзывы</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[16px] font-semibold mb-9 text-white">Обучение</h4>
          <ul className="grid gap-4 list-none p-0 m-0">
            <li><a href="#programs" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Бакалавриат</a></li>
            <li><a href="#programs" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Магистратура</a></li>
            <li><a href="#programs" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Аспирантура</a></li>
            <li><a href="#campus" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Библиотека</a></li>
            <li><a href="#contact" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">Поступление</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[16px] font-semibold mb-9 text-white">Контакты</h4>
          <ul className="grid gap-4 list-none p-0 m-0">
            <li><a href="mailto:info@lumina.edu" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">info@lumina.edu</a></li>
            <li><a href="tel:+74951234567" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">+7 (495) 123-45-67</a></li>
            <li><a href="#contact" className="text-white/60 text-[14px] no-underline transition-colors duration-300 hover:text-gold">ул. Академическая, 1</a></li>
            <li><span className="text-white/60 text-[14px]">Пн-Пт: 9:00 - 18:00</span></li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/10 pt-9 flex flex-col md:flex-row justify-between items-center max-w-[1400px] mx-auto text-[13px] text-white/50 gap-6 md:gap-0">
        <div>© 2026 Lumina University. Все права защищены.</div>
        <div className="flex gap-6 text-center">
          <a href="#about" className="text-white/50 no-underline hover:text-gold transition-colors duration-300">Политика конфиденциальности</a>
          <a href="#about" className="text-white/50 no-underline hover:text-gold transition-colors duration-300">Условия использования</a>
        </div>
      </div>
    </footer>
  );
}
