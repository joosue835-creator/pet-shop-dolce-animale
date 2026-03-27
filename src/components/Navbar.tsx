import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (p: Page) => void;
}

const Navbar = ({ currentPage, setCurrentPage }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { label: string; id: Page }[] = [
    { label: 'Início', id: 'home' },
    { label: 'Serviços', id: 'services' },
    { label: 'Sobre', id: 'about' },
    { label: 'Contato', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center cursor-pointer group" onClick={() => setCurrentPage('home')}>
            <span className="text-2xl font-display font-bold text-primary transition-colors group-hover:text-accent">
              Dolce Animale
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`text-sm font-medium transition-all relative py-2 ${
                  currentPage === item.id ? 'text-primary' : 'text-contrast/60 hover:text-primary'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <a 
              href="https://wa.me/5534991196773" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary text-white px-7 py-3 rounded-full text-sm font-semibold hover:bg-contrast transition-all flex items-center gap-2 shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-primary p-2"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-primary/5 overflow-hidden shadow-2xl"
            role="dialog"
            aria-label="Menu móvel"
          >
            <div className="px-4 pt-2 pb-8 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  aria-current={currentPage === item.id ? "page" : undefined}
                  className={`block w-full text-left px-4 py-4 text-base font-medium rounded-2xl transition-colors ${
                    currentPage === item.id ? 'bg-secondary text-primary' : 'text-contrast/60 hover:bg-secondary/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a 
                href="https://wa.me/5534991196773" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Falar conosco no WhatsApp"
                className="flex items-center justify-center gap-2 w-full bg-primary text-white px-6 py-4 rounded-2xl text-base font-semibold mt-6 shadow-lg shadow-primary/20"
              >
                <MessageCircle size={20} />
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
