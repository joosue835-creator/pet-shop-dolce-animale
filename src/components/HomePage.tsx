import { motion } from 'motion/react';
import { 
  Dog, 
  ShowerHead, 
  ShoppingBag, 
  Star, 
  MapPin, 
  MessageCircle, 
  Heart, 
  Award, 
  Store, 
  ChevronRight, 
  ArrowRight 
} from 'lucide-react';
import { Page } from '../types';

interface HomePageProps {
  setCurrentPage: (p: Page) => void;
}

const HomePage = ({ setCurrentPage }: HomePageProps) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=2000" 
            alt="Nossos amigos pets felizes e bem cuidados em Uberlândia" 
            className="w-full h-full object-cover object-[center_20%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-primary mb-8 border border-white/40 uppercase tracking-widest">
              🐾 Especialistas em felicidade animal
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-contrast leading-[1.1] mb-8">
              Cuidado que seu pet <span className="text-accent underline decoration-accent/30 underline-offset-8 italic">merece</span>.
            </h1>
            <p className="text-xl text-contrast/70 mb-12 leading-relaxed max-w-lg">
              Banho e tosa de excelência, filhotes selecionados e produtos premium em Uberlândia.
            </p>
            <div className="flex flex-wrap gap-5">
              <a 
                href="https://wa.me/5534991196773" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-primary text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-contrast transition-all flex items-center justify-center gap-2 shadow-2xl shadow-primary/20 hover:-translate-y-1"
              >
                <MessageCircle size={24} />
                WhatsApp
              </a>
              <button 
                onClick={() => setCurrentPage('services')}
                className="bg-white/80 backdrop-blur-md border border-white text-primary px-10 py-5 rounded-full text-lg font-bold hover:bg-secondary transition-all flex items-center justify-center gap-2 hover:-translate-y-1"
              >
                <Dog size={24} />
                Nossos Serviços
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Anos de Amor', value: '10+' },
              { label: 'Pets Felizes', value: '5k+' },
              { label: 'Avaliação Google', value: '4.5' },
              { label: 'Profissionais', value: '15+' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-xs text-contrast/40 uppercase tracking-widest font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        className="py-32 bg-secondary/30 relative overflow-hidden"
        aria-labelledby="services-title"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 id="services-title" className="text-4xl md:text-5xl font-display font-bold text-contrast mb-6 leading-tight">Serviços pensados para cada detalhe do seu pet</h2>
              <p className="text-contrast/60 text-lg">Unimos tecnologia, produtos de ponta e muito amor em cada atendimento.</p>
            </div>
            <button 
              onClick={() => setCurrentPage('services')}
              aria-label="Ver todos os serviços"
              className="group flex items-center gap-3 text-primary font-bold transition-all hover:gap-5"
            >
              Ver todos os serviços <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Banho e Tosa Premium',
                desc: 'Higiene profunda e cortes específicos com carinho humanizado em um ambiente de spa.',
                icon: <ShowerHead className="text-white" size={28} aria-hidden="true" />,
                img: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Venda de Filhotes',
                desc: 'Procedência ética, com filhotes de raças selecionadas criados com muito amor.',
                icon: <Dog className="text-white" size={28} aria-hidden="true" />,
                img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Pet Boutique',
                desc: 'Acessórios exclusivos e nutrição super premium para pets exigentes.',
                icon: <ShoppingBag className="text-white" size={28} aria-hidden="true" />,
                img: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&q=80&w=800'
              }
            ].map((s, i) => (
              <article 
                key={i}
                className="group glass-card rounded-[--radius-premium] overflow-hidden transition-all duration-500 hover:shadow-2xl"
              >
                <div className="h-64 overflow-hidden relative">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute top-6 left-6 w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-xl">
                    {s.icon}
                  </div>
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                  <p className="text-contrast/60 mb-8 leading-relaxed h-20">{s.desc}</p>
                  <button 
                    onClick={() => setCurrentPage('services')} 
                    aria-label={`Saber mais sobre ${s.title}`}
                    className="w-full py-4 border border-primary/10 rounded-2xl font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    Saiba mais <ChevronRight size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience - The "Diferencial" Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shimmer shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=1000" 
                  alt="Pet sendo transformado em nossa tosa premium" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="absolute -bottom-10 -right-10 bg-accent p-10 rounded-[2.5rem] shadow-2xl text-white max-w-[280px]"
              >
                <Heart className="mb-6" size={40} fill="currentColor" />
                <h4 className="text-2xl font-bold mb-4 italic leading-tight">"O amor está em cada tosa."</h4>
                <p className="text-white/80 text-sm">Equipe 100% feminina dedicada ao bem-estar animal.</p>
              </motion.div>
            </div>
            
            <div>
              <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-xs mb-6">
                ✨ Por que somos diferentes
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-contrast mb-10 leading-tight">Uma experiência premium de ponta a ponta</h2>
              <div className="space-y-10">
                {[
                  { icon: <Store size={24} />, title: 'Localização Estratégica', desc: 'Conveniência total dentro do Assaí Atacado em Uberlândia.' },
                  { icon: <Award size={24} />, title: 'Garantia de Saúde', desc: 'Nossos filhotes acompanham atestado veterinário e total suporte.' },
                  { icon: <Star size={24} />, title: 'Atendimento Consultivo', desc: 'Não vendemos apenas produtos, oferecemos soluções para o seu pet.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary shadow-sm border border-primary/5">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                      <p className="text-contrast/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setCurrentPage('about')}
                className="mt-16 bg-contrast text-white px-10 py-5 rounded-full font-bold hover:bg-primary transition-all shadow-xl"
              >
                Nossa História
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-contrast mb-6">O carinho que os donos sentem</h2>
            <div className="flex justify-center gap-1.5 text-accent mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
            </div>
            <p className="text-contrast/40 font-bold tracking-widest uppercase text-xs">Média 4.5/5.0 no Google Reviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "Mariana Silva", text: "Atendimento excelente e muito carinho com os pets. Meu cachorro adora o banho e tosa daqui!" },
              { name: "Ricardo Oliveira", text: "Sempre encontro tudo para meu cachorro. As rações são de ótima qualidade e o preço é justo." },
              { name: "Ana Paula", text: "Comprei meu filhote aqui e tive todo o suporte necessário. Empresa muito séria e acolhedora." }
            ].map((r, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-primary/5 relative"
              >
                <span className="absolute top-10 right-10 text-accent/10 text-7xl font-serif">"</span>
                <p className="relative z-10 mb-10 text-contrast/70 italic text-lg leading-relaxed">"{r.text}"</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center font-bold text-primary text-xl">
                    {r.name[0]}
                  </div>
                  <div>
                    <span className="font-bold text-contrast block">{r.name}</span>
                    <span className="text-xs text-contrast/40">Cliente Verificado</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-contrast rounded-[4rem] p-12 md:p-24 overflow-hidden relative shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)]">
             {/* Abstract background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-2xl -ml-20 -mb-20"></div>

            <div className="grid items-center lg:grid-cols-2 gap-20 relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-xs font-bold mb-8 uppercase tracking-widest border border-white/5">
                  📍 Visite-nos hoje
                </div>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">Estamos dentro do Assaí Atacado</h2>
                <p className="text-xl text-white/60 mb-12 leading-relaxed">
                  Traga seu pet para um dia especial enquanto você faz suas compras. Estacionamento gratuito e conveniência total.
                </p>
                <div className="space-y-6 mb-12">
                  <div className="flex items-center gap-4 text-white/90">
                    <MapPin className="text-accent" />
                    <span className="text-lg">Av. Rondon Pacheco, 755 - Tabajaras, Uberlândia</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/90">
                    <Store className="text-accent" />
                    <span className="text-lg">Loja 10 e 11</span>
                  </div>
                </div>
                <a 
                  href="https://maps.google.com/?q=Pet+Shop+Dolce+Animale+Assai+Uberlandia" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-accent text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-contrast transition-all shadow-2xl shadow-accent/20"
                >
                  <MapPin size={24} />
                  Abrir no Google Maps
                </a>
              </div>
              <div className="hidden lg:block">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1524508767248-df1440464859?auto=format&fit=crop&q=80&w=1000" 
                    alt="Interior profissional do Pet Shop Dolce Animale" 
                    className="rounded-[3rem] w-full h-[500px] object-cover grayscale opacity-40 border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 bg-accent text-white rounded-full flex items-center justify-center animate-bounce shadow-2xl">
                      <MapPin size={48} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp for mobile/all */}
      <a 
        href="https://wa.me/5534991196773" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center group"
      >
        <MessageCircle size={36} />
        <span className="absolute right-full mr-6 bg-white text-contrast px-6 py-3 rounded-2xl text-sm font-bold shadow-2xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none translate-x-4 group-hover:translate-x-0">
          Como podemos ajudar seu pet?
        </span>
      </a>
    </div>
  );
};

export default HomePage;
