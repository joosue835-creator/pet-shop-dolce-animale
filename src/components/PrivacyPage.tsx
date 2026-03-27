import { motion } from 'motion/react';

const PrivacyPage = () => {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl shadow-primary/5 border border-primary/5"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-contrast mb-12">Política de Privacidades</h1>
          <div className="prose prose-primary text-contrast/70 space-y-10 leading-relaxed text-lg">
            <section>
              <p>
                A sua privacidade é fundamental para o <span className="text-primary font-bold">Pet Shop Dolce Animale</span>. Esta política explica como lidamos com suas informações e o nosso compromisso com a transparência digital.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-contrast mb-4">1. Coleta e Uso de Dados</h2>
              <p>
                No Pet Shop Dolce Animale, solicitamos informações pessoais apenas quando necessário para prestarmos um serviço de qualidade (como agendamentos e registros de filhotes). Coletamos dados por meios transparentes e com o seu pleno conhecimento e consentimento.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-contrast mb-4">2. Retenção e Segurança</h2>
              <p>
                Retemos informações coletadas apenas pelo tempo necessário para fornecer o serviço solicitado. Protegemos esses dados com tecnologias de criptografia e padrões de segurança de mercado para evitar perdas, roubos ou acessos não autorizados.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-contrast mb-4">3. Compartilhamento</h2>
              <p>
                Não compartilhamos informações de identidade pessoal publicamente ou com terceiros, exceto quando exigido por lei ou em casos estritamente necessários para a conclusão de transações bancárias.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-contrast mb-4">4. Links Externos</h2>
              <p>
                Nosso site pode conter links para sites externos (como Google Maps ou Redes Sociais). Ciente de que não temos controle sobre as políticas desses sites, recomendamos a leitura de suas respectivas diretrizes de privacidade.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold text-contrast mb-4">5. Seus Direitos</h2>
              <p>
                Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados sem tais dados.
              </p>
            </section>

            <p className="pt-12 text-sm italic text-contrast/40 font-bold tracking-widest uppercase border-t border-primary/5">
              Esta política é efetiva a partir de Março de 2026.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPage;
