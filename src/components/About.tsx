import { MapPin, CheckCircle2 } from 'lucide-react';

const capabilities = [
  {
    title: 'Sites rápidos e modernos',
    description: 'Páginas leves que abrem bem no celular e passam credibilidade imediata.',
  },
  {
    title: 'Estrutura pensada para o Google',
    description: 'Organização de títulos, textos e páginas para seu negócio ser encontrado.',
  },
  {
    title: 'Sistemas e integrações sob medida',
    description: 'Quando o negócio cresce, conectamos formulários, painéis e ferramentas.',
  },
  {
    title: 'Automações e assistentes com IA',
    description: 'Fluxos práticos para economizar tempo em tarefas repetitivas do dia a dia.',
  },
];

const About = () => {
  return (
    <section
      id="sobre"
      className="section-padding bg-white dark:bg-slate-950 transition-colors"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#123c69] dark:text-sky-400">
              Quem vai criar o seu site
            </p>
            <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white">
              Prazer, eu sou o Lucca
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
              Crio sites para empresas de todos os segmentos que precisam ser encontradas, passar
              confiança e facilitar o contato com o cliente. Meu trabalho junta design, tecnologia e
              linguagem simples: você entende cada etapa, sabe o que está incluído e recebe um site
              pensado para todas as plataformas (computador, tablet e celular), para o Google, para
              anúncios e para o WhatsApp.
            </p>
            <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
              Além dos sites, também desenvolvo automações e soluções com IA para empresas que
              querem economizar tempo em tarefas repetitivas. Mas o ponto de partida é sempre o
              mesmo: entender o problema antes de escolher a tecnologia.
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#eef3f7] dark:bg-slate-900 text-sm font-medium text-[#101828] dark:text-slate-200 border border-[#d0d5dd]/80 dark:border-slate-800">
              <MapPin size={17} className="text-[#123c69] dark:text-sky-400" aria-hidden="true" />
              <span>Minas Gerais, Brasil · Atendimento online para todo o Brasil</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 md:p-7 space-y-5">
              <h3 className="text-lg font-bold text-[#101828] dark:text-white">
                O que eu entrego na prática
              </h3>
              <div className="space-y-4">
                {capabilities.map((cap) => (
                  <div key={cap.title} className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-[#16a34a] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#101828] dark:text-white text-[15px]">
                        {cap.title}
                      </p>
                      <p className="text-sm text-[#475467] dark:text-slate-400">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
