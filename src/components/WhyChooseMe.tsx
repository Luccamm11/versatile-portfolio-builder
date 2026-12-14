import { UserCheck, MessageSquareText, PhoneCall, Search, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const commitments = [
  {
    icon: UserCheck,
    title: 'Atendimento direto comigo',
    description:
      'Você fala com quem cria o site, sem passar por vendedor, suporte genérico ou intermediário.',
  },
  {
    icon: MessageSquareText,
    title: 'Linguagem simples',
    description:
      'Eu explico opções, custos e prazos sem jargão. Você decide sabendo exatamente o que está contratando.',
  },
  {
    icon: PhoneCall,
    title: 'Feito para gerar contato e apoiar anúncios',
    description:
      'Serviços claros, leitura fácil em todas as telas e estrutura ideal para quem anuncia no Meta Ads ou Google Ads.',
  },
  {
    icon: Search,
    title: 'Base preparada para o Google',
    description:
      'Estrutura, títulos e informações do negócio organizados para buscadores entenderem o que você oferece.',
  },
];

const WhyChooseMe = () => {
  return (
    <section className="section-padding bg-[#f7f8fa] dark:bg-slate-950 transition-colors">
      <div className="container-page">
        <div className="max-w-3xl mb-12">
          <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
            Por que trabalhar comigo
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
            Compromissos práticos para você ter tranquilidade durante a criação e um site útil no
            dia a dia do seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {commitments.map((item) => (
            <div
              key={item.title}
              className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 flex flex-col gap-3 shadow-sm"
            >
              <div className="h-11 w-11 rounded-xl bg-[#eef3f7] dark:bg-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center">
                <item.icon size={22} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#101828] dark:text-white">{item.title}</h3>
              <p className="text-[15px] leading-[1.6] text-[#475467] dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Banner intermediário de clareza */}
        <div className="mt-12 rounded-[20px] bg-[#123c69] dark:bg-slate-900 border border-[#123c69] dark:border-slate-800 p-7 md:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold mb-2">Não sabe por onde começar?</h3>
            <p className="text-white/85 text-[16px] leading-relaxed">
              Me conte o que seu negócio vende. Eu te ajudo a entender se você precisa de um site
              completo, uma landing page ou só organizar sua presença online.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'differentials_banner' })}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto shadow-sm"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Conversar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
