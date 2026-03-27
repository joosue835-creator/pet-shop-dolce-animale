import { motion } from 'motion/react';
import { Phone, MessageCircle, MapPin, Clock, ExternalLink } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-xs font-bold mb-6 uppercase tracking-widest border border-accent/10"
          >
            👋 Estamos aqui para você
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold text-contrast mb-8 leading-tight"
          >
            Fale Conosco
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-contrast/60 max-w-2xl mx-auto leading-relaxed"
          >
            Dúvidas sobre filhotes ou quer agendar um banho? Nossa equipe está pronta para atender você e seu pet.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="bg-white p-16 rounded-[4rem] shadow-2xl shadow-primary/5 border border-primary/5">
              <h2 className="text-3xl font-display font-bold mb-12">Canais de Atendimento</h2>
              <div className="space-y-12">
                {[
                  { icon: <Phone size={28} />, title: 'Telefone e WhatsApp', info: '(34) 99119-6773', detail: 'Atendimento via ligação ou mensagem' },
                  { icon: <MessageCircle size={28} />, title: 'WhatsApp Direto', info: '(34) 99119-6773', detail: 'Resposta rápida para agendamentos' },
                  { icon: <MapPin size={28} />, title: 'Endereço Social', info: 'Av. Rondon Pacheco, 755', detail: 'Uberlândia - MG | Assaí Atacado' }
                ].map((c, i) => (
                  <div key={i} className="flex items-start gap-8 group">
                    <div className="w-16 h-16 bg-secondary rounded-[1.5rem] flex items-center justify-center flex-shrink-0 text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      {c.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1 text-contrast">{c.title}</h4>
                      <p className="text-2xl font-display font-bold text-primary mb-1">{c.info}</p>
                      <p className="text-sm text-contrast/40 uppercase tracking-widest font-bold">{c.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a 
                href="https://wa.me/5534991196773" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-primary text-white py-6 rounded-[2rem] font-bold text-xl flex items-center justify-center gap-4 mt-20 hover:bg-contrast transition-all shadow-2xl shadow-primary/20 hover:-translate-y-1"
              >
                <MessageCircle size={28} />
                Iniciar Conversa Agora
              </a>
            </div>

            <div className="bg-secondary/30 p-12 rounded-[3.5rem] flex items-start gap-6 border border-primary/5 self-start">
              <Clock size={32} className="text-primary mt-1" />
              <div>
                <h4 className="font-bold text-2xl mb-4">Horário de Funcionamento</h4>
                <div className="space-y-3 text-lg text-contrast/70">
                  <p className="flex justify-between gap-10"><span>Segunda a Sábado</span> <span className="font-bold text-contrast">08h às 20h</span></p>
                  <p className="flex justify-between gap-10"><span>Domingos</span> <span className="font-bold text-contrast">08h às 14h</span></p>
                  <p className="text-sm italic mt-4">*Feriados consultar no WhatsApp</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-12"
          >
            <div className="bg-contrast rounded-[4rem] overflow-hidden relative min-h-[600px] shadow-2xl group flex-grow">
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply transition-opacity group-hover:opacity-40"></div>
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                alt="Mapa" 
                className="w-full h-full object-cover grayscale opacity-50 transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-16 text-center text-white">
                <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center shadow-2xl mb-8 animate-pulse">
                  <MapPin size={48} />
                </div>
                <h3 className="text-4xl font-display font-bold mb-6">Estamos te esperando</h3>
                <p className="text-xl text-white/70 mb-12 max-w-sm leading-relaxed text-balance">
                  Dentro do Assaí Atacado, Lojas 10 e 11. Estacionamento fácil e seguro.
                </p>
                <a 
                  href="https://maps.google.com/?q=Pet+Shop+Dolce+Animale+Assai+Uberlandia" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white text-contrast px-10 py-5 rounded-full font-bold text-lg hover:bg-accent hover:text-white transition-all shadow-xl flex items-center gap-3"
                >
                  Ver no Maps <ExternalLink size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
