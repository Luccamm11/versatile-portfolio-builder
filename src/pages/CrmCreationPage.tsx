import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Kanban, MessageCircle } from 'lucide-react';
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

const WHATSAPP_CRM_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20saber%20mais%20sobre%20a%20cria%C3%A7%C3%A3o%20de%20um%20CRM%20sob%20medida%20para%20minha%20empresa.%20Pode%20me%20passar%20um%20or%C3%A7amento%3F';

const includedItems = [
  'Cadastro organizado de clientes e leads, com dados de contato e origem',
  'Funil de vendas visual para acompanhar em que etapa cada negociação está',
  'Tarefas e lembretes de follow-up para nenhum orçamento ficar sem retorno',
  'Registro de orçamentos e propostas enviadas com status atualizado',
  'Histórico de conversas e observações centralizado em um só lugar',
  'Relatórios simples para visualizar atendimentos, pendências e fechamentos',
];

const steps = [
  {
    number: '01',
    text: 'Conversa rápida no WhatsApp para entender como sua empresa atende hoje.',
  },
  {
    number: '02',
    text: 'Orçamento gratuito com escopo claro e valor final fechado antes de começar.',
  },
  {
    number: '03',
    text: 'Criação do CRM sob medida, adaptado ao processo real da sua equipe.',
  },
  {
    number: '04',
    text: 'Entrega no ar e treinamento simples de uso para o dia a dia.',
  },
];

const faqs = [
  {
    question: 'O que é um CRM e para que serve?',
    answer:
      'É o sistema onde sua empresa organiza clientes, orçamentos e follow-ups num lugar só: quem chamou, o que pediu, quanto foi o orçamento e quando chamar de novo. Sem CRM, orçamento esquecido vira cliente perdido.',
  },
  {
    question: 'Quanto custa um CRM para a minha empresa?',
    answer:
      'Depende do que sua empresa precisa acompanhar. O CRM do Lucca é sob medida e sob consulta: o orçamento é gratuito e o valor final é definido depois de entender sua operação, antes de começar.',
  },
  {
    question: 'Como escolher um CRM para minha empresa?',
    answer:
      'Veja se ele acompanha o seu jeito de vender: origem do cliente (Google, Instagram, indicação), etapa do orçamento, lembrete de follow-up e histórico da conversa. Sistema cheio de tela que ninguém usa não resolve; o certo é o que sua equipe abre todo dia.',
  },
  {
    question: 'Qual a diferença entre CRM e ERP?',
    answer:
      'CRM cuida do cliente e da venda (contatos, orçamentos, follow-up). ERP cuida da operação interna (estoque, financeiro, emissão). Empresa que perde cliente por falta de acompanhamento precisa primeiro de CRM.',
  },
  {
    question: 'Como implementar um CRM sem parar a empresa?',
    answer:
      'Começa pelo funil que já existe: cadastra os clientes atuais, define as etapas do orçamento e liga os lembretes de follow-up. Com site + CRM + automação integrados, quem chama pelo site já entra organizado no sistema.',
  },
];

const CrmCreationPage = () => {
  usePageSeo({
    title: 'Criação de CRM para Empresas | Lucca Miranda',
    description:
      'CRM sob medida para organizar clientes, leads, orçamentos e follow-ups da sua empresa, com WhatsApp integrado ao processo. Orçamento gratuito.',
    ogTitle: 'Criação de CRM para Empresas | Lucca Miranda',
    ogDescription:
      'CRM sob medida para organizar clientes, leads, orçamentos e follow-ups da sua empresa, com WhatsApp integrado ao processo.',
    canonicalPath: '/criacao-de-crm',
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
                <Kanban size={15} aria-hidden="true" />
                Sistema sob medida · Orçamento gratuito · Divinópolis e todo o Brasil
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Criação de CRM para sua empresa
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                CRM sob medida para organizar clientes, leads, orçamentos e follow-ups sem depender
                de planilhas soltas ou memória — com o WhatsApp integrado ao processo comercial.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <a
                  href={WHATSAPP_CRM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'crm_page_hero' })}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir orçamento gratuito no WhatsApp
                </a>
                <Link
                  to="/criacao-de-crm/exemplo"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[14px] bg-[#123c69] hover:bg-[#0f2f56] text-white font-semibold text-base shadow-sm transition-colors whitespace-nowrap"
                >
                  Ver um CRM de exemplo
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link
                  to="/#portfolio"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-slate-100 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-base transition-colors whitespace-nowrap"
                >
                  Ver projetos entregues
                </Link>
              </div>
            </div>
          </div>
        </section>

        <YouTubeFacade
          videoId="tz14NsmMchI"
          title="Veja em vídeo como funciona a Criação de CRM sob medida"
        />

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-5">
                <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  O que entra no seu CRM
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

              <div className="space-y-6">
                <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-3">
                  <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                    O que é um CRM na prática
                  </h2>
                  <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                    Em vez de procurar conversa antiga no WhatsApp ou anotar orçamento em papel e
                    planilha, o CRM reúne cada cliente, o valor da proposta, o histórico de contato
                    e a data do próximo retorno em um painel claro — inclusive no modelo que uso na
                    minha própria operação comercial.
                  </p>
                </div>

                <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-8 space-y-3">
                  <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                    Pra quem serve e investimento
                  </h2>
                  <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                    Serve para empresas de todos os tipos e tamanhos que atendem pelo WhatsApp e
                    perdem cliente por falta de organização. O investimento é sob consulta, conforme
                    o projeto: o orçamento é gratuito e o valor final é fechado antes de começar.
                  </p>
                </div>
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
              {steps.map((step) => (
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
                  Dúvidas comuns sobre a criação de CRM sob medida.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`crm-faq-${idx}`}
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
                  Quer organizar seu atendimento e orçamentos?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Me conte como funciona o comercial da sua empresa e peça um orçamento gratuito no
                  WhatsApp.
                </p>
              </div>
              <a
                href={WHATSAPP_CRM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'crm_page_bottom' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Pedir orçamento no WhatsApp
              </a>
            </div>

            <div className="pt-4 border-t border-[#d0d5dd]/70 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#123c69] dark:text-sky-400">
              <span className="text-[#475467] dark:text-slate-400">Veja também:</span>
              <Link to="/automacao" className="inline-flex items-center gap-1 hover:underline">
                Automação e IA <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/quanto-custa-criar-um-site"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Quanto custa criar um site? <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/#portfolio" className="inline-flex items-center gap-1 hover:underline">
                Projetos entregues <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CrmCreationPage;
