import { ArrowRight, MessageCircle, Search, MonitorSmartphone, Megaphone } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const Hero = () => {
  const whatsappHref = getWhatsAppUrl(WHATSAPP_MESSAGES.geral);

  return (
    <section
      id="home"
      className="pt-28 pb-14 md:pt-36 md:pb-20 bg-[#f7f8fa] dark:bg-slate-950 transition-colors"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna de texto */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
              Criação de sites profissionais
            </div>

            <h1 className="text-[36px] leading-[1.1] md:text-[48px] lg:text-[54px] font-extrabold text-[#101828] dark:text-white tracking-tight">
              Seu negócio encontrado no Google, com um site que passa confiança.
            </h1>

            <p className="text-[17px] md:text-[18px] leading-[1.6] text-[#475467] dark:text-slate-300 max-w-[60ch]">
              Crio sites em Divinópolis e para empresas de todo o Brasil apresentarem seu trabalho,
              aparecerem nas buscas, converterem melhor quem vem de anúncios e receberem pedidos de
              orçamento pelo WhatsApp — sem complicação.
            </p>

            {/* Botões de ação */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors w-full sm:w-auto"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Pedir orçamento no WhatsApp
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-slate-100 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-base transition-colors w-full sm:w-auto"
              >
                Ver projetos
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>

            {/* Microprova + assinatura discreta */}
            <div className="space-y-2 pt-1">
              <p className="text-sm font-medium text-[#475467] dark:text-slate-400">
                Atendimento direto comigo · Responsivo para computador e celular · Preparado para o Google
              </p>
              <p className="text-sm text-[#475467] dark:text-slate-400">
                Por Lucca Miranda — Divinópolis, MG e atendimento online para todo o Brasil.
              </p>
            </div>
          </div>

          {/* Coluna visual: logo do Lucca em destaque */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[360px] flex flex-col items-center">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900 flex items-center justify-center">
                <img
                  src="/images/logo-nova.webp"
                  alt="Logo Lucca Miranda"
                  width={288}
                  height={288}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 justify-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-xs font-medium text-[#101828] dark:text-slate-200 shadow-sm">
                  <MonitorSmartphone size={14} className="text-[#123c69] dark:text-sky-400" aria-hidden="true" />
                  Computador e celular
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-xs font-medium text-[#101828] dark:text-slate-200 shadow-sm">
                  <Megaphone size={14} className="text-[#15803d] dark:text-green-400" aria-hidden="true" />
                  Pronto para Meta Ads
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-xs font-medium text-[#101828] dark:text-slate-200 shadow-sm">
                  <Search size={14} className="text-[#123c69] dark:text-sky-400" aria-hidden="true" />
                  Estrutura para buscas
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
