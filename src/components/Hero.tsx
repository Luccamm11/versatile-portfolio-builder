import { ArrowRight, MessageCircle, Search, Smartphone } from 'lucide-react';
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
              Sites para pequenos negócios
            </div>

            <h1 className="text-[36px] leading-[1.1] md:text-[48px] lg:text-[54px] font-extrabold text-[#101828] dark:text-white tracking-tight">
              Seu negócio encontrado no Google, com um site que passa confiança.
            </h1>

            <p className="text-[17px] md:text-[18px] leading-[1.6] text-[#475467] dark:text-slate-300 max-w-[60ch]">
              Eu crio sites profissionais para clínicas, comércios e prestadores de serviço
              apresentarem o trabalho, aparecerem nas buscas e receberem pedidos de orçamento
              pelo WhatsApp — sem complicação e sem você precisar entender de tecnologia.
            </p>

            {/* Botões de ação */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base shadow-sm transition-colors w-full sm:w-auto"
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
                Atendimento direto comigo · Site pensado para celular · Estrutura preparada para o Google
              </p>
              <p className="text-sm text-[#475467]/90 dark:text-slate-500">
                Por Lucca Miranda, criador de sites para pequenos negócios.
              </p>
            </div>
          </div>

          {/* Coluna visual: mockup real de projeto em desktop + celular */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Mockup de navegador */}
              <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 shadow-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#eef3f7] dark:bg-slate-800/80 border-b border-[#d0d5dd] dark:border-slate-700">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d0d5dd] dark:bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d0d5dd] dark:bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d0d5dd] dark:bg-slate-600" />
                  </div>
                  <span className="text-xs font-medium text-[#475467] dark:text-slate-400 truncate">
                    jessicamm-beauty.vercel.app
                  </span>
                  <span className="w-8" />
                </div>
                <div className="aspect-[16/10] bg-[#f7f8fa] dark:bg-slate-950 overflow-hidden">
                  <img
                    src="/images/jessicamm-beauty.jpg"
                    alt="Exemplo de site profissional criado para clínica de estética com agendamento pelo WhatsApp"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-4 py-3 bg-white dark:bg-slate-900 border-t border-[#d0d5dd]/60 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#123c69] dark:text-sky-400">
                      Estética · Projeto entregue
                    </p>
                    <p className="text-sm font-bold text-[#101828] dark:text-white">
                      Jéssica Miranda Beauty
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16a34a] bg-green-50 dark:bg-green-950/50 px-2.5 py-1 rounded-full border border-green-200 dark:border-green-900">
                    <Smartphone size={13} aria-hidden="true" />
                    Mobile + WhatsApp
                  </span>
                </div>
              </div>

              {/* No máximo 2 selos pequenos e úteis */}
              <div className="mt-4 flex flex-wrap gap-2.5 justify-center lg:justify-start">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-xs font-medium text-[#101828] dark:text-slate-200 shadow-sm">
                  <MessageCircle size={14} className="text-[#16a34a]" aria-hidden="true" />
                  Botão direto para WhatsApp
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-xs font-medium text-[#101828] dark:text-slate-200 shadow-sm">
                  <Search size={14} className="text-[#123c69] dark:text-sky-400" aria-hidden="true" />
                  Pensado para aparecer no Google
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
