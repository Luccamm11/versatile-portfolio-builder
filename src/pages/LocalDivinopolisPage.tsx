import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, MessageCircle } from 'lucide-react';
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

const WHATSAPP_SITES_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20um%20site%20profissional%20para%20minha%20empresa.%20Pode%20me%20passar%20um%20or%C3%A7amento%3F';

const faqs = [
  {
    question: 'Você é de Divinópolis mesmo?',
    answer:
      'Sim, sou de Divinópolis/MG. O atendimento é pelo WhatsApp e online, sem você precisar sair da empresa.',
  },
  {
    question: 'Minha empresa é de outra cidade. Atende?',
    answer:
      'Atendo todo o Brasil online. Divinópolis e região têm a vantagem do conhecimento local na hora de montar a página.',
  },
];

const LocalDivinopolisPage = () => {
  usePageSeo({
    title: 'Criação de Sites em Divinópolis, MG | Lucca Miranda',
    description:
      'Criação de sites em Divinópolis/MG para empresas aparecerem no Google e receberem clientes pelo WhatsApp. Landing page por R$ 297, site a partir de R$ 645.',
    ogTitle: 'Criação de Sites em Divinópolis, MG | Lucca Miranda',
    ogDescription:
      'Sites profissionais para empresas de Divinópolis e região serem encontradas no Google.',
    canonicalPath: '/criacao-de-sites-divinopolis',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="pt-28 pb-14 md:pt-36 md:pb-20">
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
                <MapPin size={15} aria-hidden="true" />
                Divinópolis, MG e atendimento online para todo o Brasil
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Criação de sites em Divinópolis, MG
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Criação de sites em Divinópolis para empresas de todos os tipos e tamanhos: site
                profissional que aparece no Google, passa confiança e gera contato pelo WhatsApp.
                Landing page a partir de R$ 297 sem mensalidade, site a partir de R$ 645 e loja
                virtual a partir de R$ 1.200 — orçamento gratuito, valor final definido depois de
                entender o que a sua empresa precisa.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={WHATSAPP_SITES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'divinopolis_page_hero' })}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base shadow-sm transition-colors"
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
          <div className="container-page grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 space-y-4">
              <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                Quanto custa um site em Divinópolis?
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Landing page por R$ 297 (pagamento único, sem mensalidade, pronta em menos de 24h),
                site profissional a partir de R$ 645 e loja virtual a partir de R$ 1.200. Valores de
                referência, orçamento gratuito e valor final confirmado antes de começar.
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-sm font-semibold text-[#123c69] dark:text-sky-400">
                <Link to="/landing-page" className="inline-flex items-center gap-1 hover:underline">
                  Landing page <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/criacao-de-sites"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Site profissional <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/loja-virtual" className="inline-flex items-center gap-1 hover:underline">
                  Loja virtual <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3">
              <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                Para quais empresas
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Clínicas e estética, barbearias e salões, restaurantes e lanchonetes, lojas de
                roupas e varejo, prestadores de serviço, escritórios e indústrias — empresas de
                todos os tipos e tamanhos de Divinópolis e região (Itaúna, Nova Serrana, Pará de
                Minas, Carmo do Cajuru e cidades vizinhas), com atendimento online.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3">
              <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                Por que ter site se já tenho Instagram?
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Porque quem procura serviço no Google encontra quem tem página própria, com horário,
                endereço e botão de WhatsApp. O Instagram continua importante — o site é o endereço
                que você controla e que o Google mostra na busca.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-t border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4">
              <h2 className="text-2xl md:text-[28px] font-bold text-[#101828] dark:text-white">
                Criador de sites em Divinópolis
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200">
                Lucca Miranda é criador de sites em Divinópolis/MG para empresas de todos os tipos
                e tamanhos, na região e online em todo o Brasil. Desenvolve landing page por R$ 297
                sem mensalidade, site profissional a partir de R$ 645, loja virtual a partir de R$
                1.200 e CRM ou automação sob consulta. Peça seu orçamento gratuito pelo WhatsApp.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm font-semibold text-[#123c69] dark:text-sky-400">
                <Link to="/landing-page" className="inline-flex items-center gap-1 hover:underline">
                  Conhecer landing page por R$ 297 <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/criacao-de-sites"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Ver criação de sites profissionais <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/quanto-custa-criar-um-site"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Consultar tabela de preços <ArrowRight size={14} aria-hidden="true" />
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
                  Atendimento local em Divinópolis/MG e online para todo o Brasil.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`divinopolis-faq-${idx}`}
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
                  Chamar o Lucca no WhatsApp
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Orçamento gratuito e atendimento direto pelo WhatsApp para empresas de
                  Divinópolis, região e todo o Brasil.
                </p>
              </div>
              <a
                href={WHATSAPP_SITES_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'divinopolis_page_cta' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Chamar o Lucca no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LocalDivinopolisPage;
