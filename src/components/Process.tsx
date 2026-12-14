import { CheckCircle2, FileText, FolderKanban, MessageSquare, Rocket, Eye } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Conversa rápida',
    description:
      'Você me conta o que vende, quem é seu cliente e o que espera do site. Pode ser pelo WhatsApp, sem formulário longo.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Proposta clara',
    description:
      'Eu indico o tipo de site ideal, o que está incluído, prazo estimado e investimento. Sem pacote empurrado e sem surpresa depois.',
  },
  {
    number: '03',
    icon: FolderKanban,
    title: 'Conteúdo e direção visual',
    description:
      'Organizamos textos, fotos, serviços e referências. Se você não tiver tudo pronto, eu te ajudo a priorizar o essencial.',
  },
  {
    number: '04',
    icon: Eye,
    title: 'Criação e revisão',
    description:
      'Você acompanha a primeira versão, pede ajustes combinados e valida se o site representa bem o seu negócio.',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Publicação e orientação',
    description:
      'Colocamos o site no ar, conferimos celular, links e WhatsApp, e eu te explico os próximos passos para divulgar.',
  },
];

const includedItems = [
  'Visual profissional adaptado para todas as plataformas (computador, tablet e celular)',
  'Botão direto para WhatsApp com mensagem pronta',
  'Estrutura organizada para o Google e campanhas no Meta Ads',
  'Revisão com você antes da publicação oficial',
  'Hospedagem incluída e duas opções de domínio: gratuito (suaempresa.luccam.com.br) ou pago (suaempresa.com.br)',
  'Suporte combinado após a publicação, conforme proposta',
];

const Process = () => {
  return (
    <section
      id="como-funciona"
      className="section-padding bg-white dark:bg-slate-950 transition-colors"
    >
      <div className="container-page">
        <div className="max-w-3xl mb-12">
          <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
            Como funciona, sem complicação
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
            Um passo a passo simples para você saber o que acontece em cada etapa, do primeiro
            contato até o site no ar.
          </p>
        </div>

        {/* Linha do tempo horizontal no desktop, vertical no mobile */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-extrabold font-sora text-[#123c69] dark:text-sky-400">
                  {step.number}
                </span>
                <div className="h-9 w-9 rounded-xl bg-white dark:bg-slate-800 border border-[#d0d5dd]/70 dark:border-slate-700 text-[#123c69] dark:text-sky-400 flex items-center justify-center">
                  <step.icon size={18} aria-hidden="true" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#101828] dark:text-white mb-2">
                {step.title}
              </h3>
              <p className="text-[14.5px] leading-[1.6] text-[#475467] dark:text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* O que está incluído */}
        <div className="mt-12 rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9">
          <h3 className="text-xl md:text-2xl font-bold text-[#101828] dark:text-white mb-5">
            O que você recebe no seu projeto
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {includedItems.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="text-[#16a34a] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-[15.5px] text-[#101828] dark:text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
