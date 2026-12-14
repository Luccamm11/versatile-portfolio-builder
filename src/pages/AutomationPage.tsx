import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BellRing,
  Bot,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  MessageCircle,
  RefreshCw,
  Workflow,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { usePageSeo } from '@/hooks/use-page-seo';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const automationCategories = [
  {
    icon: FileSpreadsheet,
    title: 'Organização automática de pedidos e orçamentos',
    description:
      'Cada novo pedido ou formulário preenchido no seu site cai organizado em planilha, CRM ou painel, sem precisar copiar e colar dados.',
  },
  {
    icon: BellRing,
    title: 'Alertas instantâneos para sua equipe',
    description:
      'Quando uma pessoa interessada entra em contato ou solicita orçamento, você recebe aviso na hora no WhatsApp ou e-mail para responder rápido.',
  },
  {
    icon: RefreshCw,
    title: 'Integração entre ferramentas que você já usa',
    description:
      'Conectamos formulários, planilhas, agenda, e-mail, sistema de vendas e WhatsApp para evitar retrabalho e erros manuais.',
  },
  {
    icon: Bot,
    title: 'Assistentes virtuais com IA para atendimento',
    description:
      'Assistentes treinados com as informações reais da sua empresa para tirar dúvidas frequentes, qualificar pedidos e encaminhar para o atendimento humano.',
  },
  {
    icon: FileText,
    title: 'Leitura e classificação de documentos e mensagens',
    description:
      'Triagem automática de solicitações, resumo de informações e encaminhamento para a pessoa certa da sua equipe.',
  },
  {
    icon: Workflow,
    title: 'Relatórios e rotinas recorrentes',
    description:
      'Envio automático de resumos diários ou semanais com o que entrou de pedidos, atendimentos e pendências do dia.',
  },
];

const automationSteps = [
  {
    number: '01',
    title: 'Mapeamento da rotina',
    description:
      'Você me mostra qual tarefa repetitiva toma mais tempo da equipe hoje e quais ferramentas usa.',
  },
  {
    number: '02',
    title: 'Desenho do fluxo',
    description:
      'Defino o caminho mais simples e seguro, mantendo você e sua equipe no controle das decisões importantes.',
  },
  {
    number: '03',
    title: 'Implementação e testes',
    description:
      'Construo e testo a automação com casos reais antes de colocar no ar, garantindo fallback para atendimento humano.',
  },
  {
    number: '04',
    title: 'Acompanhamento',
    description:
      'Explico como funciona no dia a dia e ajusto o fluxo conforme o crescimento da sua operação.',
  },
];

const automationFaqs = [
  {
    question: 'O assistente com IA substitui minha equipe?',
    answer:
      'Não. O objetivo é tirar o peso das perguntas repetitivas e da triagem inicial, encaminhando o cliente pronto para você ou sua equipe fecharem o atendimento.',
  },
  {
    question: 'Preciso trocar as ferramentas que já uso?',
    answer:
      'Na maioria dos casos, não. A automação conecta o que você já usa no dia a dia, como formulários do site, planilhas, e-mail e WhatsApp, quando tecnicamente viável e permitido pelas plataformas.',
  },
  {
    question: 'E se o assistente não souber responder algo?',
    answer:
      'Todo assistente é configurado para admitir quando não sabe e oferecer imediatamente o caminho direto para falar com uma pessoa no WhatsApp, sem prender o cliente.',
  },
  {
    question: 'Quanto tempo leva para colocar uma automação no ar?',
    answer:
      'Depende da quantidade de integrações e regras do seu negócio. Na conversa inicial eu avalio o escopo e passo prazo e proposta claros.',
  },
];

const AutomationPage = () => {
  usePageSeo({
    title: 'Automação de Processos e IA para Empresas | Lucca Miranda',
    description:
      'Automações sob medida e assistentes com Inteligência Artificial para economizar tempo, integrar ferramentas e agilizar o atendimento da sua empresa.',
    canonicalPath: '/automacao',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappHref = getWhatsAppUrl(WHATSAPP_MESSAGES.automacao);

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        {/* Hero da página */}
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
                Automação e Inteligência Artificial
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Automatize tarefas repetitivas e ganhe tempo na sua operação.
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Desenvolvo automações e assistentes com IA para empresas que querem organizar
                pedidos, integrar ferramentas que já utilizam e responder clientes com mais rapidez —
                sempre com uma pessoa no controle do que importa.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'automation_page_hero' })}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Quero automatizar uma tarefa
                </a>
                <Link
                  to="/automacao/exemplos"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-slate-100 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-base transition-colors"
                >
                  Ver exemplos de automações na prática
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Casos de uso */}
        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            <div className="max-w-3xl mb-12">
              <h2 className="text-[28px] md:text-[38px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
                O que pode ser automatizado no seu negócio
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Começamos pelo gargalo que mais consome horas da sua equipe hoje, com soluções
                práticas e fáceis de acompanhar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {automationCategories.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-6 flex flex-col gap-3"
                >
                  <div className="h-11 w-11 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd]/70 dark:border-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center">
                    <item.icon size={21} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#101828] dark:text-white">{item.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-[#475467] dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className="section-padding bg-[#eef3f7] dark:bg-slate-950">
          <div className="container-page">
            <div className="max-w-3xl mb-12">
              <h2 className="text-[28px] md:text-[38px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
                Como funciona a implantação
              </h2>
              <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Sem complicação técnica: entendemos a rotina antes de escolher a ferramenta.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {automationSteps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6"
                >
                  <span className="text-2xl font-extrabold font-sora text-[#123c69] dark:text-sky-400 block mb-3">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold text-[#101828] dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#475467] dark:text-slate-300">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#16a34a]">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Controle humano garantido
                </div>
                <h3 className="text-xl font-bold text-[#101828] dark:text-white">
                  Quer descobrir o que vale automatizar primeiro?
                </h3>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Me conte qual tarefa hoje toma mais tempo no seu negócio e eu te mostro o caminho
                  mais simples.
                </p>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'automation_page_mid_cta' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Conversar no WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* FAQ de automação */}
        <section className="section-padding bg-white dark:bg-slate-900/40">
          <div className="container-page">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                  Dúvidas sobre automação e IA
                </h2>
                <p className="text-[16px] text-[#475467] dark:text-slate-300">
                  Respostas diretas para você decidir com segurança.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {automationFaqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`auto-faq-${idx}`}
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutomationPage;
