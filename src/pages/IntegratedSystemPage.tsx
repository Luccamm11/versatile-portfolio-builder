import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Globe,
  Info,
  Kanban,
  Layers,
  MessageCircle,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import YouTubeFacade from '@/components/YouTubeFacade';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { usePageSeo } from '@/hooks/use-page-seo';
import { trackEvent } from '@/lib/whatsapp';

const WHATSAPP_INTEGRATED_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20saber%20mais%20sobre%20o%20servi%C3%A7o%20completo%20integrado%20(Site%20%2B%20CRM%20%2B%20Automa%C3%A7%C3%A3o).%20Pode%20me%20explicar%20como%20funciona%3F';

const journeySteps = [
  {
    icon: Globe,
    step: '1. O site atrai e recebe o cliente',
    description:
      'O cliente encontra a sua empresa no Google ou chega por anúncio/Instagram, entende o serviço com clareza e clica no botão de WhatsApp ou preenche o formulário.',
  },
  {
    icon: Kanban,
    step: '2. O CRM organiza quem chegou',
    description:
      'O contato entra no funil comercial com origem, serviço de interesse, histórico de conversa e data do próximo follow-up — sem nada perdido em planilhas.',
  },
  {
    icon: Bot,
    step: '3. A automação cuida das rotinas e do retorno',
    description:
      'Fluxos automatizam tarefas repetitivas: conferência de formulários, organização de dados, relatórios, lembretes, follow-ups, cobranças gentis, posts e atendimento.',
  },
];

const includedItems = [
  'Site profissional ou landing page estruturada para buscas no Google e conversão no WhatsApp',
  'CRM sob medida com funil de vendas, cadastro de leads, orçamentos e tarefas de follow-up',
  'Automações integradas para rotinas repetitivas, formulários, relatórios, lembretes, follow-ups, cobranças gentis e atendimento',
  'Conexão entre o site, o WhatsApp e o painel comercial em um sistema só',
  'Treinamento simples para você e sua equipe operarem tudo no dia a dia',
];

const processSteps = [
  {
    number: '01',
    text: 'Conversa inicial no WhatsApp para mapear a jornada do seu cliente do clique ao pós-venda.',
  },
  {
    number: '02',
    text: 'Orçamento gratuito com escopo detalhado, prazo e investimento fechado antes de começar.',
  },
  {
    number: '03',
    text: 'Criação sob medida integrando site, CRM e fluxos de automação para a sua operação.',
  },
  {
    number: '04',
    text: 'Entrega no ar com testes práticos e treinamento de uso para sua equipe.',
  },
];

const faqs = [
  {
    question: 'Quanto custa o serviço integrado (Site + CRM + Automação)?',
    answer:
      'Por ser o serviço mais completo, o investimento é mais elevado que os serviços contratados separadamente e o valor é definido no orçamento gratuito, conforme o tamanho da operação da sua empresa.',
  },
  {
    question: 'Para quais empresas faz sentido contratar tudo integrado?',
    answer:
      'Para empresas de todos os tipos e tamanhos que já recebem ou querem estruturar fluxo constante de pedidos pelo WhatsApp e precisam de um único sistema conectando captação, organização comercial e acompanhamento.',
  },
  {
    question: 'Posso começar por uma parte e integrar o restante depois?',
    answer:
      'Sim. Você pode começar pelo site ou landing page e evoluir para CRM e automação conforme a necessidade da sua operação.',
  },
  {
    question: 'Em quanto tempo fica pronto?',
    answer:
      'O prazo é definido no orçamento, antes de começar, de acordo com o escopo do site, módulos do CRM e número de automações.',
  },
  {
    question: 'Vocês dão treinamento para usar o sistema?',
    answer:
      'Sim. Entrego tudo funcionando e faço orientação prática para você e sua equipe usarem o painel e as automações no dia a dia.',
  },
];

const IntegratedSystemPage = () => {
  usePageSeo({
    title: 'Site, CRM e Automação Integrados | Lucca Miranda',
    description:
      'Serviço completo e sob medida: site profissional para atrair no Google, CRM para organizar leads e orçamentos e automação para cuidar do retorno. Orçamento gratuito.',
    ogTitle: 'Site, CRM e Automação Integrados | Lucca Miranda',
    ogDescription:
      'O site atrai e recebe o cliente, o CRM organiza quem chegou e a automação cuida do retorno. Um sistema só para a operação da sua empresa.',
    canonicalPath: '/site-crm-automacao-integrado',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 bg-[#f7f8fa] dark:bg-slate-950">
          <div className="container-page">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline mb-6"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para a página inicial
            </Link>

            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
                <Layers size={15} aria-hidden="true" />
                Serviço completo sob medida · Orçamento gratuito
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Site, CRM e automação, tudo integrado
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                O site atrai e recebe o cliente, o CRM organiza quem chegou e a automação cuida das
                tarefas repetitivas do dia a dia (formulários, relatórios, lembretes, follow-ups,
                cobranças gentis, posts e atendimento). Um sistema só, feito sob medida para a
                operação da sua empresa.
              </p>

              <div className="rounded-[16px] bg-[#eef3f7] dark:bg-slate-900 border border-[#123c69]/25 dark:border-slate-700 px-4 py-3.5 flex items-start gap-2.5 text-sm text-[#101828] dark:text-slate-200">
                <Info
                  size={18}
                  className="text-[#123c69] dark:text-sky-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Transparência: por ser o serviço mais completo, o investimento é mais elevado que
                  os serviços separados e o valor é definido no orçamento gratuito, conforme o
                  tamanho da operação.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={WHATSAPP_INTEGRATED_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { location: 'integrated_page_hero' })
                  }
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir orçamento do sistema integrado
                </a>
                <Link
                  to="/criacao-de-crm/exemplo"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-slate-100 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-base transition-colors"
                >
                  Ver exemplo de CRM
                </Link>
              </div>
            </div>
          </div>
        </section>

        <YouTubeFacade
          videoId="mh0hJVbHQg8"
          title="Veja em vídeo como funciona o Site, CRM e Automação Integrados"
        />

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-12">
            <div>
              <div className="max-w-3xl mb-8">
                <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-3">
                  Como as três peças conversam
                </h2>
                <p className="text-[16px] text-[#475467] dark:text-slate-300">
                  Exemplo da jornada do cliente do clique até o retorno, tudo conectado sem
                  retrabalho manual.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {journeySteps.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3"
                  >
                    <div className="h-11 w-11 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd]/70 dark:border-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center">
                      <item.icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-[#101828] dark:text-white">{item.step}</h3>
                    <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-5">
                <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  O que entra no projeto integrado
                </h2>
                <ul className="space-y-3.5">
                  {includedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-[#101828] dark:text-slate-200"
                    >
                      <Check
                        size={18}
                        className="text-[#15803d] dark:text-green-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-8 space-y-3">
                <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  Pra quem serve
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  Para empresas de todos os tipos e tamanhos que querem parar de operar com
                  ferramentas soltas — conectando presença no Google, atendimento pelo WhatsApp,
                  organização comercial no CRM e rotinas automáticas em um único fluxo.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#eef3f7] dark:bg-slate-950">
          <div className="container-page">
            <div className="max-w-3xl mb-10">
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                Como funciona
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6"
                >
                  <span className="text-2xl font-extrabold font-sora text-[#123c69] dark:text-sky-400 block mb-3">
                    {step.number}
                  </span>
                  <p className="text-[15.5px] leading-[1.6] text-[#101828] dark:text-slate-200">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40">
          <div className="container-page space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                  Perguntas frequentes
                </h2>
                <p className="text-[16px] text-[#475467] dark:text-slate-300">
                  Dúvidas comuns sobre o projeto integrado sob medida.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`int-faq-${idx}`}
                      className="border-[#d0d5dd]/70 dark:border-slate-800 last:border-b-0"
                    >
                      <AccordionTrigger className="text-left text-base md:text-[17px] font-semibold text-[#101828] dark:text-white hover:no-underline py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300 pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl font-bold text-[#101828] dark:text-white">
                  Quer estruturar site, CRM e automação juntos?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Me conte como funciona sua operação hoje e peça um orçamento gratuito no WhatsApp.
                </p>
              </div>
              <a
                href={WHATSAPP_INTEGRATED_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: 'integrated_page_bottom' })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Pedir orçamento no WhatsApp
              </a>
            </div>

            <div className="pt-4 border-t border-[#d0d5dd]/70 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#123c69] dark:text-sky-400">
              <span className="text-[#475467] dark:text-slate-400">Veja cada serviço:</span>
              <Link to="/criacao-de-sites" className="inline-flex items-center gap-1 hover:underline">
                Criação de sites <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/criacao-de-crm" className="inline-flex items-center gap-1 hover:underline">
                Criação de CRM <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/criacao-de-crm/exemplo"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Exemplo de CRM <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/automacao" className="inline-flex items-center gap-1 hover:underline">
                Automação <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default IntegratedSystemPage;
