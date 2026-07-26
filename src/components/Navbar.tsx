import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['О нас', 'Программы', 'Кампус', 'Преподаватели', 'Преимущества', 'Отзывы'];
  
  const getNavId = (item: string) => {
    return item === 'Кампус' ? 'campus' : item === 'О нас' ? 'about' : item === 'Программы' ? 'programs' : item === 'Преподаватели' ? 'faculty' : item === 'Преимущества' ? 'features' : 'testimonials';
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-16 md:py-7 flex justify-between items-center transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? 'bg-white/95 backdrop-blur-xl py-3 md:py-5 shadow-[0_1px_0_rgba(26,54,93,0.08)]' : 'bg-transparent'}`}
      >
        <a href="#" className="flex items-center gap-4 text-navy no-underline z-50">
          <img src="/logo.png" alt="Lumina Logo" className="w-[40px] h-[40px] object-contain" />
          <div className="font-serif font-bold text-[18px] md:text-[20px] tracking-tight">
            LUMINA
            <span className="block font-sans font-medium text-[12px] tracking-[2px] uppercase text-gold-dark -mt-1">
              University
            </span>
          </div>
        </a>
        
        <ul className="hidden md:flex items-center gap-[36px] list-none">
          {navItems.map((item, idx) => {
            const id = getNavId(item);
            return (
              <motion.li 
                key={idx}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <a href={`#${id}`} className="text-navy text-[14px] font-medium relative transition-colors duration-300 hover:text-navy after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-[2px] after:bg-gold after:transition-all after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:w-full">
                  {item}
                </a>
              </motion.li>
            );
          })}
          <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <a href="#contact" className="bg-navy text-white px-6 py-4 rounded-full font-semibold text-[14px] transition-all duration-300 hover:bg-navy-light hover:-translate-y-px inline-block">
              Поступить
            </a>
          </motion.li>
        </ul>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden bg-transparent border-none p-2 cursor-pointer z-50"
        >
          {mobileMenuOpen ? <X className="w-8 h-8 text-navy" /> : <Menu className="w-8 h-8 text-navy" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden flex flex-col"
          >
            <ul className="list-none p-0 m-0 flex flex-col gap-6">
              {navItems.map((item, idx) => {
                const id = getNavId(item);
                return (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <a 
                      href={`#${id}`} 
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-navy text-[18px] md:text-[20px] md:text-[24px] font-serif font-semibold no-underline block py-2 border-b border-gray-100"
                    >
                      {item}
                    </a>
                  </motion.li>
                );
              })}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.1 }}
                className="mt-6"
              >
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-navy text-white px-8 py-4 rounded-full font-semibold text-[16px] md:text-[18px] inline-flex justify-center w-full shadow-lg"
                >
                  Поступить
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
