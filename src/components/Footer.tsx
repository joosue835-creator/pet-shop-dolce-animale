import { Instagram, Facebook, Phone, MessageCircle, MapPin } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (p: Page) => void;
}

const Footer = ({ setCurrentPage }: FooterProps) => {
  return (
    <footer className="bg-contrast text-background pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-display font-bold mb-8 text-white">Dolce Animale</h3>
            <p className="text-background/60 text-sm leading-relaxed mb-8 max-w-xs">
              Cuidado, carinho e excelência para o seu pet em Uberlândia. Sua loja de confiança dentro do Assaí Atacado.
            </p>
            <div className="flex space-x-5">
              <a 
                href="#" 
                aria-label="Instagram da Dolce Animale"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all text-white/80 hover:text-white"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="#" 
                aria-label="Facebook da Dolce Animale"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all text-white/80 hover:text-white"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-8 text-white uppercase text-xs tracking-widest">Navegação</h4>
            <nav aria-label="Navegação secundária do rodapé">
              <ul className="space-y-4 text-sm text-background/60">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">Início</button></li>
                <li><button onClick={() => setCurrentPage('services')} className="hover:text-white transition-colors">Serviços</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors">Sobre Nós</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition-colors">Contato</button></li>
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-8 text-white uppercase text-xs tracking-widest">Contato</h4>
            <ul className="space-y-5 text-sm text-background/60">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-accent">
                  <Phone size={14} />
                </div>
                (34) 99119-6773
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-accent">
                  <MessageCircle size={14} />
                </div>
                (34) 99119-6773
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-accent mt-0.5">
                  <MapPin size={14} />
                </div>
                <span>Av. Rondon Pacheco, 755<br />Loja 10 e 11, Uberlândia - MG</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-8 text-white uppercase text-xs tracking-widest">Funcionamento</h4>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
              <ul className="space-y-4 text-sm text-background/60">
                <li className="flex justify-between">
                  <span>Seg - Sab:</span>
                  <span className="text-white font-medium">08h às 20h</span>
                </li>
                <li className="flex justify-between">
                  <span>Domingo:</span>
                  <span className="text-white font-medium">08h às 14h</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-background/30 uppercase tracking-[0.2em]">
          <p>© 2026 Pet Shop Dolce Animale. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <button onClick={() => setCurrentPage('privacy')} className="hover:text-white transition-colors">Privacidade</button>
            <span>-</span>
            <span>Desenvolvido com carinho</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
