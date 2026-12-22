import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Smartphone,
  Sparkles,
  Zap,
  ShieldCheck,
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
import { trackEvent } from '@/lib/whatsapp';

const WHATSAPP_2027_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Vi%20a%20p%C3%A1gina%20sobre%20cria%C3%A7%C3%A3o%20de%20sites%20em%202027%20e%20quero%20pedir%20um%20or%C3%A7amento%20gratuito.';

const trends = [
  {
    icon: Sparkles,
    title: 'Busca com IA e respostas diretas',
    description:
      'Além dos resultados tradicionais do Google, ferramentas de resposta com IA leem o conteúdo do site para entender o que a empresa faz, onde atende e quanto custa. Páginas diretas, bem organizadas e sem texto genérico são compreendidas com mais facilidade.',
  },
  {
    icon: Smartphone,
    title: 'Cliente decidindo pelo celular e WhatsApp',
    description:
      'A maior parte das visitas acontece pelo telefone. Quem pesquisa quer entender o serviço em segundos, ver valores de referência e chamar no WhatsApp sem precisar preencher formulários longos.',
  },
  {
    icon: Zap,
    title: 'Velocidade e carregamento leve',
    description:
      'Páginas pesadas, cheias de animações lentas e imagens sem otimização fazem o visitante desistir no 4G. Estrutura enxuta e código rápido continuam sendo decisivos.',
  },
  {
    icon: ShieldCheck,
    title: 'Prova real e transparência',
    description:
      'Projetos entregues, endereço, horário de atendimento, dúvidas respondidas e clareza no orçamento geram confiança antes mesmo da primeira mensagem.',
  },
];

const pricingCards = [
  {
    title: 'Landing page profissional',
    price: 'R$ 297',
    note: 'Pagamento único, sem mensalidade · Pronta em menos de 24h após aprovação e material',
    description:
      'Página única focada em apresentar sua empresa ou oferta e gerar contato direto pelo WhatsApp.',
    to: '/landing-page',
    linkLabel: 'Ver detalhes da landing page',
  },
  {
    title: 'Site profissional',
    price: 'A partir de R$ 645',
    note: 'Inicialmente sem mensalidade · Prazo definido no orçamento',
    description:
      'Site completo com páginas de serviços, projetos e estrutura pensada para aparecer nas buscas do Google.',
    to: '/criacao-de-sites',
    linkLabel: 'Ver criação de sites',
  },
  {
    title: 'Loja virtual',
    price: 'A partir de R$ 1.200',
    note: 'Mensalidade conforme o projeto · Prazo definido no orçamento',
    description:
      'Catálogo organizado para vender produtos online com pedido pelo WhatsApp ou pagamento integrado.',
    to: '/loja-virtual',
    linkLabel: 'Ver loja virtual',
  },
  {
    title: 'CRM e automação',
    price: 'Sob consulta',
    note: 'Orçamento gratuito conforme o projeto',
    description:
      'Painel de clientes, funil de vendas e automação de tarefas repetitivas sob medida para a rotina da empresa.',
    to: '/quanto-custa-criar-um-site',
    linkLabel: 'Consultar tabela de preços',
  },
];

const sites2027Faqs = [
  {
    question: 'Quanto custa um site em 2027?',
    answer:
      'Os valores de referência aqui são: landing page profissional por R$ 297 (pagamento único, sem mensalidade), site profissional a partir de R$ 645 (inicialmente sem mensalidade), loja virtual a partir de R$ 1.200 (mensalidade conforme o projeto) e CRM ou automação sob consulta. O orçamento é gratuito e o valor final é fechado antes de começar.',
  },
  {
    question: 'Vale a pena fazer site em 2027?',
    answer:
      'Sim. Redes sociais ajudam na vitrine do dia a dia, mas o site é o endereço próprio da empresa: organiza serviços, preços de referência, localização e contato no WhatsApp para quem pesquisa no Google ou em ferramentas de busca com IA.',
  },
  {
    question: 'O que um site precisa ter em 2027 para funcionar bem?',
    answer:
      'Carregamento rápido no celular, textos claros que respondam o que o cliente procura, estrutura correta de títulos e metadados, informações reais de atendimento e botão de WhatsApp sempre acessível.',
  },
  {
    question: 'Tem mensalidade para manter o site no ar?',
    answer:
      'Na landing page de R$ 297, não há mensalidade (domínio e hospedagem ficam por minha conta, com manutenção gratuita por 1 ano). No site profissional, inicialmente não há mensalidade. Na loja virtual, no CRM e na automação, a mensalidade depende do projeto e é combinada antes de começar.',
  },
  {
    question: 'Como pedir um orçamento para o meu projeto?',
    answer:
      'Basta chamar no WhatsApp, contar o que sua empresa faz e qual objetivo você busca. O orçamento é gratuito e sem compromisso.',
  },
];

const Sites2027Page = () => {
  usePageSeo({
    title: 'Criação de Sites em 2027 | Quanto Custa e o Que Muda | Lucca Miranda',
    description:
      'O que muda na criação de sites em 2027 (busca com IA, celular, velocidade) e quanto custa: landing page R$ 297, site a partir de R$ 645 e loja R$ 1.200.',
    ogTitle: 'Criação de Sites em 2027 | Quanto Custa e o Que Muda | Lucca Miranda',
    ogDescription:
      'O que muda na criação de sites em 2027 e valores de referência: landing page R$ 297, site a partir de R$ 645 e loja virtual a partir de R$ 1.200.',
    canonicalPath: '/criacao-de-sites-2027',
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
                Guia prático · Planejamento 2027
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Criação de sites em 2027: quanto custa e o que muda
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                O que realmente importa na criação de sites em 2027 — buscas com IA, decisão rápida
                pelo celular e WhatsApp, velocidade e transparência — junto com os valores de
                referência para empresas de todos os tipos e tamanhos.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={WHATSAPP_2027_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'sites_2027_hero' })}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir orçamento gratuito no WhatsApp
                </a>
                <Link
                  to="/quanto-custa-criar-um-site"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-slate-100 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-base transition-colors"
                >
                  Ver comparativo de preços
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                O que tende a mudar em 2027
              </h2>
              <p className="text-[16px] text-[#475467] dark:text-slate-300">
                Sem exageros nem modismos: o que faz diferença prática para quem quer um site que
                apresente bem a empresa e gere contato.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trends.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 flex items-center justify-center text-[#123c69] dark:text-sky-400">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-[#101828] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#f7f8fa] dark:bg-slate-950">
          <div className="container-page space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                Quanto custa criar um site em 2027
              </h2>
              <p className="text-[16px] text-[#475467] dark:text-slate-300">
                Valores de referência para você se planejar. O orçamento é gratuito e o valor final
                é confirmado antes de começar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pricingCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold text-[#101828] dark:text-white">
                      {card.title}
                    </h3>
                    <p className="text-2xl font-extrabold text-[#123c69] dark:text-sky-400">
                      {card.price}
                    </p>
                    <p className="text-sm font-medium text-[#475467] dark:text-slate-400">
                      {card.note}
                    </p>
                    <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300 pt-1">
                      {card.description}
                    </p>
                  </div>
                  <Link
                    to={card.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline"
                  >
                    {card.linkLabel} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4">
              <h2 className="text-2xl md:text-[28px] font-bold text-[#101828] dark:text-white">
                Para quem serve
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200">
                Para empresas de todos os tipos e tamanhos — prestadores de serviço, clínicas,
                escritórios, comércios, restaurantes e indústrias — que querem presença própria na
                internet, sem depender apenas do alcance de redes sociais. Atendimento direto em
                Divinópolis/MG, região e online para todo o Brasil.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-[15px] text-[#344054] dark:text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#15803d] shrink-0" aria-hidden="true" />
                  Orçamento gratuito e valor fechado antes de começar
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#15803d] shrink-0" aria-hidden="true" />
                  Atendimento direto pelo WhatsApp, sem intermediários
                </li>
              </ul>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-semibold text-[#123c69] dark:text-sky-400">
                <Link
                  to="/criacao-de-sites-divinopolis"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Criação de sites em Divinópolis <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/landing-page" className="inline-flex items-center gap-1 hover:underline">
                  Landing page por R$ 297 <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/criacao-de-sites"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Site profissional <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  to="/quanto-custa-criar-um-site"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Quanto custa criar um site <ArrowRight size={14} aria-hidden="true" />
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
                  Dúvidas comuns sobre valores, prazos e o que esperar de um site em 2027.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {sites2027Faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`sites-2027-faq-${idx}`}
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
                  Quer tirar seu site do papel?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Chame no WhatsApp, me conte o que sua empresa precisa e receba um orçamento
                  gratuito com valor fechado antes de começar.
                </p>
              </div>
              <a
                href={WHATSAPP_2027_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'sites_2027_cta' })}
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

export default Sites2027Page;
