import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  Info,
  Kanban,
  MessageCircle,
  Sparkles,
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
import { getNicheBySlug } from '@/data/niches';
import { getWhatsAppUrl, trackEvent } from '@/lib/whatsapp';

interface NicheDetailPageProps {
  slug: string;
}

const NicheDetailPage = ({ slug }: NicheDetailPageProps) => {
  const niche = getNicheBySlug(slug);

  usePageSeo({
    title: niche?.seoTitle ?? 'Seu Nicho, Seu Site | Lucca Miranda',
    description:
      niche?.seoDescription ??
      'Escolha seu ramo e veja o que entraria no seu site, nas opções e nos extras que agregam pro seu negócio.',
    canonicalPath: `/seu-nicho-seu-site/${slug}`,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!niche) {
    return null;
  }

  const whatsappUrl = getWhatsAppUrl(niche.whatsappMessage);

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="pt-28 pb-14 md:pt-36 md:pb-20 bg-[#f7f8fa] dark:bg-slate-950">
          <div className="container-page">
            <Link
              to="/seu-nicho-seu-site"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline mb-6"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para Seu nicho, seu site
            </Link>

            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
                <Sparkles size={15} aria-hidden="true" />
                Modelo · {niche.name}
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                {niche.h1}
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                {niche.subtitle}
              </p>

              <div className="rounded-[16px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-4 py-3 flex items-start gap-2.5 text-sm text-[#101828] dark:text-slate-200">
                <Info
                  size={17}
                  className="text-[#123c69] dark:text-sky-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Modelo do que eu criaria para o seu negócio — adaptado à sua marca, seus serviços
                  e sua cidade.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { location: `niche_${niche.slug}_hero` })
                  }
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir orçamento gratuito no WhatsApp
                </a>
                {niche.extraLink && (
                  <Link
                    to={niche.extraLink.to}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#123c69] dark:text-sky-400 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    {niche.extraLink.label}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-5">
                <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  O que teria no seu site
                </h2>
                <ul className="space-y-3.5">
                  {niche.siteSections.map((item) => (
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

              <div className="lg:col-span-6 rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-8 space-y-5">
                <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  O principal pro seu negócio
                </h2>
                <h3 className="text-lg font-bold text-[#123c69] dark:text-sky-400">
                  {niche.mainFeatureTitle}
                </h3>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  {niche.mainFeatureDescription}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {niche.mainFeatureHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-[#101828] dark:text-slate-200"
                    >
                      <Check
                        size={17}
                        className="text-[#15803d] dark:text-green-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="max-w-3xl mb-8">
                <h2 className="text-[28px] md:text-[34px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-2">
                  Opções pra você
                </h2>
                <p className="text-[16px] text-[#475467] dark:text-slate-300">
                  Valores de referência: o orçamento é gratuito e eu confirmo o valor final com você
                  antes de começar.
                </p>
              </div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  niche.options.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
                }`}
              >
                {niche.options.map((option) => (
                  <div
                    key={option.title}
                    className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold text-[#101828] dark:text-white">
                        {option.title}
                      </h3>
                      <p className="text-base font-extrabold text-[#123c69] dark:text-sky-400">
                        {option.price}
                      </p>
                      <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                        {option.description}
                      </p>
                    </div>
                    <Link
                      to={option.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline"
                    >
                      Ver detalhes dessa opção
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#eef3f7] dark:bg-slate-950">
          <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400">
                <Kanban size={18} aria-hidden="true" />
                CRM sob medida
              </div>
              <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                {niche.crmTitle}
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                {niche.crmDescription}
              </p>
              <ul className="space-y-2.5">
                {niche.crmHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] text-[#101828] dark:text-slate-200"
                  >
                    <Check
                      size={17}
                      className="text-[#15803d] dark:text-green-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <Link
                  to="/criacao-de-crm"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline"
                >
                  Saiba mais sobre criação de CRM
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400">
                <Bot size={18} aria-hidden="true" />
                Automação e IA
              </div>
              <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                {niche.automationTitle}
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                {niche.automationDescription}
              </p>
              <ul className="space-y-2.5">
                {niche.automationHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] text-[#101828] dark:text-slate-200"
                  >
                    <Check
                      size={17}
                      className="text-[#15803d] dark:text-green-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <Link
                  to="/automacao"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline"
                >
                  Ver como funcionam as automações
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {niche.extraSeoSection && (
          <section className="section-padding bg-white dark:bg-slate-900/40 border-t border-[#d0d5dd]/70 dark:border-slate-800">
            <div className="container-page">
              <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4">
                <h2 className="text-2xl md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  {niche.extraSeoSection.title}
                </h2>
                <div className="space-y-4">
                  {niche.extraSeoSection.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="section-padding bg-white dark:bg-slate-900/40">
          <div className="container-page space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                  Perguntas frequentes
                </h2>
                <p className="text-[16px] text-[#475467] dark:text-slate-300">
                  Dúvidas comuns sobre esse modelo para {niche.name.toLowerCase()}.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {niche.faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`niche-faq-${idx}`}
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
                  Quer adaptar esse modelo para o seu negócio?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Modelo do que eu criaria para o seu negócio — adaptado à sua marca, seus serviços
                  e sua cidade. Orçamento gratuito no WhatsApp.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: `niche_${niche.slug}_bottom` })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Pedir orçamento no WhatsApp
              </a>
            </div>

            <div className="pt-4 border-t border-[#d0d5dd]/70 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#123c69] dark:text-sky-400">
              <span className="text-[#475467] dark:text-slate-400">Veja também:</span>
              <Link
                to="/seu-nicho-seu-site"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Todos os nichos <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/landing-page" className="inline-flex items-center gap-1 hover:underline">
                Landing page por R$ 297 <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/criacao-de-crm"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Criação de CRM <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/quanto-custa-criar-um-site"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Quanto custa criar um site? <ArrowRight size={14} aria-hidden="true" />
              </Link>
              {niche.extraLink && (
                <Link
                  to={niche.extraLink.to}
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  {niche.extraLink.label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NicheDetailPage;
