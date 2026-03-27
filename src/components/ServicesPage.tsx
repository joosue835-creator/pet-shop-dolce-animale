import { motion } from 'motion/react';
import { MessageCircle, ChevronRight, CheckCircle2 } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      title: 'Venda de Filhotes',
      desc: 'Trabalhamos com filhotes de diversas raças, todos com garantia de saúde, suporte pós-venda e procedência ética. Nossa equipe está pronta para ajudar você a escolher o novo membro da sua família.',
      img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000',
      features: ['Garantia de saúde e pureza', 'Suporte especializado vitalício', 'Procedência ética certificada', 'Primeiras vacinas inclusas']
    },
    {
      title: 'Banho e Tosa Estética',
      desc: 'Nosso centro de estética pet conta com profissionais experientes que tratam seu pet com todo o carinho. Utilizamos produtos super premium para garantir a saúde da pele e do pelo.',
      img: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=1000',
      features: ['Tosa artística e higiênica', 'Hidratação profunda com ozônio', 'Cuidado humanizado e sem estresse', 'Ambiente climatizado e seguro']
    },
    {
      title: 'Pet Boutique & Nutrição',
      desc: 'Uma seleção rigorosa das melhores rações, petiscos, brinquedos e acessórios do mercado. Tudo o que seu pet precisa para uma vida saudável e divertida você encontra aqui.',
      img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=1000',
      features: ['Rações Super Premium e Naturais', 'Brinquedos educativos de alta durabilidade', 'Acessórios exclusivos e luxuosos', 'Farmácia pet completa']
    }
  ];

  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-secondary text-primary px-4 py-2 rounded-full text-xs font-bold mb-6 uppercase tracking-widest"
          >
            📋 O que fazemos de melhor
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold text-contrast mb-8 leading-tight"
          >
            Nossos Serviços
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-contrast/60 max-w-3xl mx-auto leading-relaxed"
          >
            Soluções completas para o bem-estar, beleza e saúde do seu animal de estimação com padrão ouro de qualidade.
          </motion.p>
        </div>

        <div className="space-y-48">
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col lg:items-center gap-16 md:gap-24 ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
            >
              <div className="lg:w-1/2 relative group">
                <div className={`absolute inset-0 bg-accent/20 rounded-[4rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500 -z-10`}></div>
                <img 
                  src={s.img} 
                  alt={s.title} 
                  className="rounded-[4rem] shadow-2xl w-full h-[500px] md:h-[600px] object-cover group-hover:-translate-y-4 transition-transform duration-500" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div className="lg:w-1/2">
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-12 h-1 px-0 bg-accent rounded-full"></div>
                   <span className="text-accent font-bold uppercase tracking-widest text-sm">Serviço {i + 1}</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-contrast mb-8 leading-tight">{s.title}</h2>
                <p className="text-lg text-contrast/70 mb-12 leading-relaxed">{s.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                  {s.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-4 group">
                      <div className="w-8 h-8 bg-secondary rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <CheckCircle2 size={18} />
                      </div>
                      <span className="font-semibold text-contrast/80">{f}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-6">
                  <a 
                    href="https://wa.me/5534991196773" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-contrast transition-all shadow-xl shadow-primary/10"
                  >
                    <MessageCircle size={24} />
                    Agendar / Consultar
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
