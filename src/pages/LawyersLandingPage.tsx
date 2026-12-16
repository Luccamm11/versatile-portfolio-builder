import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Scale } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { usePageSeo } from '@/hooks/use-page-seo';
import { trackEvent } from '@/lib/whatsapp';

const WHATSAPP_ADVOGADOS_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Tenho%20interesse%20na%20landing%20page%20para%20advogados%20de%20R%24%20297.%20Pode%20me%20explicar%20como%20funciona%3F';

const includedSections = [
  'Apresentação sóbria do advogado ou escritório, com formação e registro profissional',
  'Áreas de atuação organizadas de forma informativa e objetiva',
  'Cidade e região de atendimento, com opção de atendimento presencial ou online',
  'Botão de WhatsApp visível para contato direto e agendamento de consulta',
  'Horário de funcionamento, endereço e link para localização no mapa',
  'Perguntas frequentes informativas sobre o atendimento do escritório',
];

const faqs = [
  {
    question: 'O que é uma landing page para advogados?',
    answer:
      'É uma página única e profissional para apresentar o advogado ou escritório, as áreas de atuação, o horário de atendimento e facilitar o contato pelo WhatsApp, com discrição e tom informativo.',
  },
  {
    question: 'Quanto custa?',
    answer:
      'R$ 297 em pagamento único, sem mensalidade. Inclui domínio e hospedagem por minha conta e manutenção gratuita por 1 ano.',
  },
  {
    question: 'Qual o prazo de entrega?',
    answer:
      'Fica pronta em menos de 24 horas após a aprovação e o envio do material (logo, fotos e informações do escritório).',
  },
  {
    question: 'Preciso já ter logo e fotos?',
    answer:
      'Se você já tiver, adianta. Os textos curtos são organizados por mim a partir das informações que você enviar; criação de logo do zero e produção de fotos são combinadas à parte, antes de começar.',
  },
  {
    question: 'Atende minha cidade?',
    answer:
      'Atendo Divinópolis, região e todo o Brasil de forma online, todos os dias pelo WhatsApp.',
  },
  {
    question: 'A página promete clientes ou resultado?',
    answer:
      'Não: ela organiza a apresentação e o contato do escritório de forma clara e profissional. Nenhum profissional sério promete resultado ou posição garantida.',
  },
];

const LawyersLandingPage = () => {
  usePageSeo({
    title: 'Landing Page para Advogados por R$ 297 | Lucca Miranda',
    description:
      'Landing page para advogados por R$ 297, pagamento único e sem mensalidade. Pronta em menos de 24h após aprovação e material, com tom sóbrio, áreas de atuação e WhatsApp.',
    ogTitle: 'Landing Page para Advogados por R$ 297 | Lucca Miranda',
    ogDescription:
      'Página única, sóbria e informativa para apresentar seu escritório e facilitar o contato pelo WhatsApp. R$ 297 sem mensalidade.',
    canonicalPath: '/landing-page-para-advogados',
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
                <Scale size={15} aria-hidden="true" />
                R$ 297 · Pagamento único · Sem mensalidade · Pronta em menos de 24h
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Landing page para advogados
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Página única e profissional para apresentar o escritório, áreas de atuação e
                facilitar o contato pelo WhatsApp, com discrição e sem promessa de resultado.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={WHATSAPP_ADVOGADOS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { location: 'advogados_page_hero' })
                  }
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir orçamento gratuito no WhatsApp
                </a>
                <Link
                  to="/#portfolio"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-slate-100 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-base transition-colors"
                >
                  Ver projetos entregues
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-5">
              <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                O que entra na página do escritório
              </h2>
              <ul className="space-y-3.5">
                {includedSections.map((item) => (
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

            <div className="lg:col-span-5 rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-8 space-y-4">
              <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                Quanto custa
              </h2>
              <p className="text-2xl font-extrabold text-[#123c69] dark:text-sky-400">
                R$ 297 · pagamento único
              </p>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Sem mensalidade, com domínio e hospedagem por minha conta, manutenção gratuita por
                1 ano e entrega em menos de 24h após aprovação e envio do material. Orçamento
                gratuito e valor final confirmado antes de começar.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-sm font-semibold text-[#123c69] dark:text-sky-400">
                <Link
                  to="/quanto-custa-criar-um-site"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Ver todos os preços <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/landing-page"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Ver landing page geral <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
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
                  Respostas diretas e informativas para advogados e escritórios.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`adv-faq-${idx}`}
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
                  Quer apresentar seu escritório com clareza?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Chama no WhatsApp para alinhar as informações e pedir um orçamento gratuito.
                </p>
              </div>
              <a
                href={WHATSAPP_ADVOGADOS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: 'advogados_page_bottom' })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Pedir orçamento gratuito no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LawyersLandingPage;
