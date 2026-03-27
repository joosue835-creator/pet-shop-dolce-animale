import { motion } from 'motion/react';
import { Heart, Award, Store, CheckCircle2 } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-48">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-secondary text-primary px-4 py-2 rounded-full text-xs font-bold mb-8 uppercase tracking-widest border border-primary/5">
              📖 Nossa essência
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-contrast mb-10 leading-tight">O Amor que virou um Legado em Uberlândia</h1>
            <div className="space-y-8 text-xl text-contrast/70 leading-relaxed max-w-xl">
              <p>
                O <span className="text-primary font-bold">Pet Shop Dolce Animale</span> nasceu de um sonho compartilhado e do amor incondicional pelos animais. Localizado no coração de Uberlândia, dentro do Assaí Atacado, nossa missão sempre foi oferecer um atendimento humano e diferenciado.
              </p>
              <p>
                Somos uma empresa liderada por empreendedoras apaixonadas, que acreditam que cada pet é único e merece ser tratado com o máximo de carinho e profissionalismo.
              </p>
              <p>
                Ao longo dos anos, nos tornamos uma referência de confiança em Uberlândia, unindo a conveniência de nossa localização com a excelência em serviços.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mt-16 p-10 bg-white shadow-2xl shadow-primary/5 rounded-[2.5rem] border border-primary/5">
              <div className="text-center">
                <div className="text-5xl font-display font-bold text-primary mb-3">10+</div>
                <div className="text-xs text-contrast/40 uppercase tracking-widest font-bold">Anos de Amor</div>
              </div>
              <div className="text-center border-y md:border-y-0 md:border-x border-primary/10 py-8 md:py-0 md:px-8">
                <div className="text-5xl font-display font-bold text-primary mb-3">5k+</div>
                <div className="text-xs text-contrast/40 uppercase tracking-widest font-bold">Pets Felizes</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-display font-bold text-primary mb-3">4.5</div>
                <div className="text-xs text-contrast/40 uppercase tracking-widest font-bold">Estrelas Google</div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-accent/20 rounded-[4rem] translate-x-10 translate-y-10 -z-10 blur-3xl opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=1000" 
              alt="Equipe Dolce Animale" 
              className="rounded-[4rem] shadow-2xl w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -left-10 bg-contrast p-12 rounded-[3.5rem] shadow-2xl max-w-sm text-white"
            >
              <Heart className="text-accent mb-6" size={48} fill="currentColor" />
              <p className="text-xl font-medium leading-relaxed italic">"Nosso compromisso é com a felicidade do seu pet e a sua tranquilidade."</p>
            </motion.div>
          </motion.div>
        </div>

        <div className="bg-primary text-white rounded-[4rem] p-16 md:p-24 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-2xl -ml-32 -mb-32"></div>

          <div className="relative z-10 text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">Nossos Valores</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">O que nos guia todos os dias em cada atendimento.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
            {[
              { 
                icon: <Heart size={40} />, 
                title: 'Amor Animal', 
                desc: 'Tratamos cada pet como se fosse nosso, com paciência, carinho e dedicação incondicional.',
                features: ['Cuidado Humanizado', 'Sem estresse', 'Acolhimento']
              },
              { 
                icon: <Award size={40} />, 
                title: 'Profissionalismo', 
                desc: 'Equipe altamente qualificada e produtos de performance superior para resultados perfeitos.',
                features: ['Certificações Técnicas', 'Produtos Premium', 'Tecnologia Estética']
              },
              { 
                icon: <Store size={40} />, 
                title: 'Confiança', 
                desc: 'Transparência total em todos os processos, da venda de filhotes à estética animal.',
                features: ['Histórico Ético', 'Suporte Pós-Venda', 'Segurança total']
              }
            ].map((v, i) => (
              <div key={i} className="group">
                <div className="w-20 h-20 bg-white/10 rounded-[1.5rem] flex items-center justify-center mb-10 group-hover:bg-accent group-hover:scale-110 transition-all shadow-xl">
                  {v.icon}
                </div>
                <h3 className="text-3xl font-display font-bold mb-6">{v.title}</h3>
                <p className="text-white/70 text-lg leading-relaxed mb-10">{v.desc}</p>
                <div className="space-y-3">
                  {v.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-3 text-sm text-white/50 font-bold uppercase tracking-widest">
                      <CheckCircle2 size={16} className="text-accent" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
