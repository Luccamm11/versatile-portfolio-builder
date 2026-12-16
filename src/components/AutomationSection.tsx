import { Link } from 'react-router-dom';
import { Workflow, MessageCircle, BellRing, FileSpreadsheet, Bot, BarChart3, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const useCases = [
  {
    icon: FileSpreadsheet,
    text: 'Organizar pedidos e orçamentos automaticamente',
  },
  {
    icon: BellRing,
    text: 'Avisar a equipe quando uma nova pessoa interessada chega',
  },
  {
    icon: Workflow,
    text: 'Sincronizar planilhas e ferramentas que você já usa',
  },
  {
    icon: Bot,
    text: 'Responder dúvidas frequentes com apoio de assistente virtual',
  },
  {
    icon: BarChart3,
    text: 'Classificar documentos e gerar relatórios e alertas',
  },
];

const AutomationSection = () => {
  return (
    <section
      id="automacao"
      className="section-padding bg-[#eef3f7] dark:bg-slate-900/60 transition-colors"
    >
      <div className="container-page">
        <div className="rounded-[24px] bg-white dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-11 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#eef3f7] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 border border-[#d0d5dd]/70 dark:border-slate-800">
                Para operações que querem ganhar tempo
              </span>
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                Seu negócio cresceu? Automatize o que toma seu tempo.
              </h2>
              <p className="text-[16.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Além de sites, automatizo tarefas repetitivas do trabalho em geral — posts em redes
                sociais, conferência de formulários, organização de leads, relatórios, lembretes,
                follow-ups, cobranças gentis e também atendimento, sempre com você no controle.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.automacao)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'automation_section' })}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-[14px] bg-[#123c69] hover:bg-[#0f2f56] text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Quero automatizar uma tarefa
                </a>
                <Link
                  to="/automacao"
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-[14px] border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-slate-100 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-sm transition-colors"
                >
                  Ver como funciona
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/automacao/exemplos"
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-[14px] text-[#123c69] dark:text-sky-400 hover:underline font-semibold text-sm transition-colors"
                >
                  Ver exemplos na prática
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {useCases.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd]/70 dark:border-slate-800 p-4"
                >
                  <div className="h-9 w-9 rounded-xl bg-white dark:bg-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center shrink-0 border border-[#d0d5dd]/60 dark:border-slate-700">
                    <item.icon size={18} aria-hidden="true" />
                  </div>
                  <p className="text-[14.5px] font-medium text-[#101828] dark:text-slate-200">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomationSection;
