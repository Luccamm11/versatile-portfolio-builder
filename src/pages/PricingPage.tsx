import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  HelpCircle,
  MessageCircle,
  MousePointerClick,
  ShoppingBag,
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
import { WHATSAPP_MESSAGES, getWhatsAppUrl, trackEvent } from '@/lib/whatsapp';

const WHATSAPP_LANDING_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20a%20landing%20page%20de%20R%24%20297.%20Pode%20me%20explicar%20como%20funciona%3F';
const WHATSAPP_SITES_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20um%20site%20profissional%20para%20minha%20empresa.%20Pode%20me%20passar%20um%20or%C3%A7amento%3F';
const WHATSAPP_LOJA_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20uma%20loja%20virtual%20para%20minha%20empresa.%20Pode%20me%20explicar%20como%20funciona%3F';

const priceCards = [
  {
    id: 'landing-page',
    icon: MousePointerClick,
    title: 'Landing page profissional',
    price: 'R$ 297',
    priceNote: 'pagamento único, sem mensalidade',
    description:
      'Página única pra divulgar sua empresa ou oferta e receber pedidos pelo WhatsApp. Domínio e hospedagem por minha conta, manutenção gratuita por 1 ano e entrega em menos de 24 horas após a aprovação e o envio do material.',
    whatsappLabel: 'Quero minha landing page',
    whatsappUrl: WHATSAPP_LANDING_URL,
    detailsPath: '/landing-page',
    detailsLabel: 'Ver detalhes',
    featured: false,
  },
  {
    id: 'site-profissional',
    icon: Globe,
    title: 'Site profissional',
    price: 'a partir de R$ 645',
    priceNote: 'inicialmente sem mensalidade',
    description:
      'Site completo pra sua empresa aparecer no Google, apresentar serviços e projetos e gerar contato pelo WhatsApp.',
    whatsappLabel: 'Pedir orçamento gratuito',
    whatsappUrl: WHATSAPP_SITES_URL,
    detailsPath: '/criacao-de-sites',
    detailsLabel: 'Ver detalhes',
    featured: true,
  },
  {
    id: 'loja-virtual',
    icon: ShoppingBag,
    title: 'Loja virtual',
    price: 'a partir de R$ 1.200',
    priceNote: 'mensalidade conforme o projeto',
    description:
      'Loja online pra vender seus produtos com catálogo organizado e pedido pelo WhatsApp ou pagamento online, conforme o projeto.',
    whatsappLabel: 'Pedir orçamento gratuito',
    whatsappUrl: WHATSAPP_LOJA_URL,
    detailsPath: '/loja-virtual',
    detailsLabel: 'Ver detalhes',
    featured: false,
  },
];

const priceFactors = [
  'Número de páginas e seções',
  'Loja com pagamento online, cadastro de produtos e integrações',
  'Textos, logo e fotos: se você já tem o material, adianta; criar do zero é cobrado à parte e combinado antes',
  'Automações e recursos sob medida',
];

const faqs = [
  {
    question: 'Quanto custa um site para uma empresa?',
    answer:
      'Com Lucca Miranda, em Divinópolis e online para todo o Brasil, uma landing page custa R$ 297 em pagamento único, sem mensalidade. Um site profissional parte de R$ 645, inicialmente sem mensalidade, e uma loja virtual parte de R$ 1.200, com mensalidade conforme o projeto. O orçamento é gratuito e o valor final é confirmado antes de começar.',
  },
  {
    question: 'Tem mensalidade?',
    answer:
      'Na landing page, não. No site profissional, inicialmente não. Na loja virtual, a mensalidade depende do projeto e é combinada no orçamento.',
  },
  {
    question: 'Quanto tempo demora?',
    answer:
      'A landing page fica pronta em menos de 24 horas após a aprovação e o envio do material. Site e loja têm prazo definido no orçamento, antes de começar.',
  },
  {
    question: 'O que está incluído no preço?',
    answer:
      'Domínio e hospedagem da landing page por minha conta, manutenção gratuita por 1 ano nela (ajustes de texto, foto e horário), botão de WhatsApp e página pronta pra aparecer no Google.',
  },
  {
    question: 'Como peço o orçamento?',
    answer:
      'Chama no WhatsApp, me conta o que sua empresa precisa e eu te passo o valor fechado, sem compromisso.',
  },
  {
    question: 'Quanto custa a criação de um site?',
    answer:
      'Na Luccam, a landing page custa a partir de R$ 297 em pagamento único, sem mensalidade, o site profissional parte de R$ 645 e a loja virtual parte de R$ 1.200. CRM e automação são sob consulta, com orçamento gratuito.',
  },
  {
    question: 'Quanto custa um site completo?',
    answer:
      'Um site profissional completo parte de R$ 645, inicialmente sem mensalidade, e uma loja virtual parte de R$ 1.200. O valor final é definido no orçamento gratuito, conforme o que a empresa precisa.',
  },
  {
    question: 'Quanto custa ter um site por mês?',
    answer:
      'Na landing page de R$ 297 não há mensalidade: domínio e hospedagem ficam por conta do Lucca, com manutenção gratuita por 1 ano. No site profissional, inicialmente não há mensalidade; na loja virtual, a mensalidade depende do projeto.',
  },
  {
    question: 'Quanto custa para manter um site?',
    answer:
      'A landing page já inclui domínio, hospedagem e manutenção gratuita por 1 ano, sem mensalidade. No site profissional e na loja virtual, eventuais custos de manutenção ou mensalidade são combinados no orçamento antes de começar.',
  },
  {
    question: 'Site simples e barato aparece no Google?',
    answer:
      'Um site simples, rápido e bem estruturado — como a landing page a partir de R$ 297 sem mensalidade e com manutenção de 1 ano inclusa — já nasce preparado para as buscas no Google e no Perfil da Empresa. Ninguém pode prometer posição no Google.',
  },
];

const PricingPage = () => {
  usePageSeo({
    title: 'Quanto custa criar um site? | Lucca Miranda',
    description:
      'Landing page R$ 297 sem mensalidade, site profissional a partir de R$ 645 e loja virtual a partir de R$ 1.200. Orçamento gratuito antes de começar.',
    canonicalPath: '/quanto-custa-criar-um-site',
  });

  useEffect(() => {
    window.scrollTo(0, 0);

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema-pricing';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  const generalWhatsappUrl = getWhatsAppUrl(WHATSAPP_MESSAGES.geral);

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
                <HelpCircle size={15} aria-hidden="true" />
                Valores de referência · Orçamento gratuito
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Quanto custa criar um site para sua empresa?
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                O preço de um site depende do que a sua empresa precisa: divulgar uma oferta, ser
                encontrada no Google ou vender online. Aqui estão os valores de referência do meu
                trabalho, sem letra miúda. O orçamento é gratuito e o valor final é fechado antes de
                começar — sem surpresa no meio do caminho.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            <div className="max-w-3xl mb-10">
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                Valores de referência
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {priceCards.map((card) => (
                <div
                  key={card.id}
                  className={`rounded-[20px] p-7 flex flex-col transition-all ${
                    card.featured
                      ? 'bg-[#f7f8fa] dark:bg-slate-900 border-2 border-[#123c69] dark:border-sky-500 shadow-md'
                      : 'bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 shadow-sm'
                  }`}
                >
                  <div className="h-11 w-11 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd]/70 dark:border-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center mb-5">
                    <card.icon size={22} aria-hidden="true" />
                  </div>

                  <h3 className="text-[22px] font-bold text-[#101828] dark:text-white mb-2">
                    {card.title}
                  </h3>

                  <div className="mb-4 rounded-xl bg-[#eef3f7] dark:bg-slate-800/80 px-3.5 py-2.5 border border-[#d0d5dd]/60 dark:border-slate-700/70">
                    <p className="text-lg font-extrabold text-[#123c69] dark:text-sky-400 leading-tight">
                      {card.price}
                    </p>
                    <p className="text-xs font-medium text-[#475467] dark:text-slate-300 mt-0.5">
                      {card.priceNote}
                    </p>
                  </div>

                  <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300 mb-6 flex-1">
                    {card.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    <a
                      href={card.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('whatsapp_click', { location: `pricing_${card.id}` })
                      }
                      className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm transition-colors w-full shadow-sm"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      {card.whatsappLabel}
                    </a>
                    <Link
                      to={card.detailsPath}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-[12px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#123c69] dark:text-sky-400 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-sm transition-colors w-full"
                    >
                      {card.detailsLabel}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#f7f8fa] dark:bg-slate-950 border-b border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-6">
            <div className="max-w-3xl">
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                Landing page, site ou loja: qual é o seu caso?
              </h2>
            </div>

            <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 shadow-sm overflow-x-auto">
              <table className="w-full min-w-[720px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#d0d5dd] dark:border-slate-800 bg-[#eef3f7] dark:bg-slate-800/70 text-sm font-bold text-[#101828] dark:text-white">
                    <th className="p-4 w-44">Comparativo</th>
                    <th className="p-4">Landing page</th>
                    <th className="p-4">Site profissional</th>
                    <th className="p-4">Loja virtual</th>
                    <th className="p-4">CRM / Automação / Integrado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d0d5dd]/70 dark:divide-slate-800 text-sm text-[#475467] dark:text-slate-300">
                  <tr>
                    <th scope="row" className="p-4 font-semibold text-[#101828] dark:text-white">
                      Para quem
                    </th>
                    <td className="p-4">divulgar uma oferta ou serviço</td>
                    <td className="p-4">apresentar a empresa inteira</td>
                    <td className="p-4">vender produtos online</td>
                    <td className="p-4">organizar clientes e tarefas repetitivas</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold text-[#101828] dark:text-white">
                      Estrutura
                    </th>
                    <td className="p-4">página única focada em uma ação</td>
                    <td className="p-4">páginas de serviços, projetos e contato</td>
                    <td className="p-4">catálogo, carrinho e painel de gestão</td>
                    <td className="p-4">painel sob medida, funil e rotinas automatizadas</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold text-[#101828] dark:text-white">
                      Investimento de referência
                    </th>
                    <td className="p-4 font-bold text-[#123c69] dark:text-sky-400">R$ 297</td>
                    <td className="p-4 font-bold text-[#123c69] dark:text-sky-400">
                      a partir de R$ 645
                    </td>
                    <td className="p-4 font-bold text-[#123c69] dark:text-sky-400">
                      a partir de R$ 1.200
                    </td>
                    <td className="p-4 font-bold text-[#123c69] dark:text-sky-400">sob consulta</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold text-[#101828] dark:text-white">
                      Mensalidade
                    </th>
                    <td className="p-4">não</td>
                    <td className="p-4">inicialmente não</td>
                    <td className="p-4">conforme o projeto</td>
                    <td className="p-4">conforme o projeto</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold text-[#101828] dark:text-white">
                      Prazo
                    </th>
                    <td className="p-4">menos de 24h após aprovação e material</td>
                    <td className="p-4">definido no orçamento</td>
                    <td className="p-4">definido no orçamento</td>
                    <td className="p-4">definido no orçamento</td>
                  </tr>
                  <tr>
                    <th scope="row" className="p-4 font-semibold text-[#101828] dark:text-white">
                      Melhor para
                    </th>
                    <td className="p-4">anúncios e WhatsApp rápido</td>
                    <td className="p-4">aparecer no Google e passar confiança</td>
                    <td className="p-4">vender com autonomia</td>
                    <td className="p-4">não perder lead nem tempo com tarefa repetitiva</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <p className="text-[15px] text-[#475467] dark:text-slate-300">
                Valores de referência. Orçamento gratuito e valor final confirmado antes de começar.
              </p>
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'pricing_table_cta' })}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm transition-colors shrink-0"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Pedir orçamento no WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#eef3f7] dark:bg-slate-950">
          <div className="container-page grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-5">
              <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                O que faz o preço mudar?
              </h2>
              <ul className="space-y-3.5">
                {priceFactors.map((factor) => (
                  <li
                    key={factor}
                    className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-[#101828] dark:text-slate-200"
                  >
                    <Check
                      size={18}
                      className="text-[#15803d] dark:text-green-400 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-4">
              <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                Dá pra fazer um site grátis?
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Dá pra montar uma página gratuita em construtores online, mas ela costuma vir com
                endereço emprestado, anúncios da plataforma e pouca chance de aparecer no Google da
                sua cidade. Pra empresa que quer receber pedido pelo WhatsApp, o custo de não ser
                encontrado sai mais caro. Por isso a landing page aqui é pagamento único, sem
                mensalidade: você paga uma vez e a página é sua.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-t border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4">
              <h2 className="text-2xl md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                Quanto custa um site em 2027? Preço claro, sem mensalidade escondida
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200">
                Quem pesquisa 'quanto custa um site' quer um número pra decidir — e a resposta
                honesta é: depende do que a empresa precisa, mas dá pra ter referência clara antes
                de pedir orçamento. Na Luccam, landing page a partir de R$ 297 sem mensalidade
                (domínio e hospedagem por conta do Lucca, manutenção gratuita por 1 ano, entrega em
                menos de 24 horas), site profissional a partir de R$ 645 e loja virtual a partir de
                R$ 1.200. CRM e automação são sob consulta. Orçamento gratuito, valor final definido
                antes de começar — sem surpresa depois.
              </p>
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
                  Respostas diretas sobre preços, mensalidade, prazos e orçamento.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`pricing-faq-${idx}`}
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
                  Quer saber o valor pro seu caso?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Chama no WhatsApp e pede o orçamento gratuito.
                </p>
              </div>
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'pricing_page_bottom' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Pedir orçamento no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PricingPage;
