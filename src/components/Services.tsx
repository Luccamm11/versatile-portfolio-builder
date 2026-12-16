import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Check, Globe, Kanban, Layers, MousePointerClick, ShoppingBag, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const offers = [
  {
    id: 'site-profissional',
    icon: Globe,
    title: 'Site profissional',
    price: 'a partir de R$ 645',
    priceNote: 'sem mensalidade',
    audience: 'Para empresas de todos os tipos e tamanhos, autônomos e prestadores de serviço',
    promise:
      'Uma página completa para apresentar sua empresa, mostrar serviços, responder dúvidas e receber contatos pelo WhatsApp.',
    includes: [
      'Página inicial profissional e responsiva',
      'Seção de serviços e sobre o negócio',
      'Fotos e depoimentos, quando houver',
      'Localização, horários e botão de WhatsApp',
      'Estrutura preparada para o Google (SEO)',
      'Hospedagem incluída e orientação de domínio',
    ],
    ctaLabel: 'Ver site profissional',
    pagePath: '/criacao-de-sites',
    featured: true,
  },
  {
    id: 'landing-page',
    icon: MousePointerClick,
    title: 'Landing page',
    price: 'R$ 297',
    priceNote: 'pagamento único, sem mensalidade · pronta em menos de 24h',
    audience: 'Para campanhas de Meta Ads, Google Ads, lançamentos ou serviço específico',
    promise:
      'Uma página focada em uma única ação: transformar cliques de anúncios e buscas em conversas no WhatsApp, agendamentos ou vendas.',
    includes: [
      'Mensagem principal direta e clara',
      'Benefícios e prova do serviço ou oferta',
      'Perguntas frequentes objetivas',
      'Chamada para WhatsApp ou formulário',
      'Carregamento rápido no computador e celular',
      'Manutenção gratuita por 1 ano',
    ],
    ctaLabel: 'Ver landing page',
    pagePath: '/landing-page',
    featured: false,
  },
  {
    id: 'loja-virtual',
    icon: ShoppingBag,
    title: 'Loja virtual',
    price: 'a partir de R$ 1.200',
    priceNote: 'mensalidade conforme o projeto',
    audience: 'Para empresas que querem vender produtos online com autonomia e gestão completa',
    promise:
      'Uma loja clara e segura para apresentar produtos, receber pedidos e gerenciar tudo em um painel completo.',
    includes: [
      'Catálogo organizado e páginas de produto',
      'Sistema de gestão (CRM) para produtos, fotos, clientes e métricas',
      'Carrinho e fluxo de checkout',
      'Meios de pagamento combinados (Pix e cartão)',
      'Experiência fluida em computador, tablet e celular',
      'Orientação inicial de uso',
    ],
    ctaLabel: 'Ver loja virtual',
    pagePath: '/loja-virtual',
    featured: false,
  },
  {
    id: 'criacao-de-crm',
    icon: Kanban,
    title: 'Criação de CRM',
    price: 'Sob consulta',
    priceNote: 'conforme o projeto · orçamento gratuito',
    audience: 'Para empresas que atendem pelo WhatsApp e querem organizar clientes e orçamentos',
    promise:
      'Sistema sob medida para acompanhar leads, funil de vendas, follow-ups e histórico em um só painel.',
    includes: [
      'Cadastro de clientes, leads e histórico de conversas',
      'Funil de vendas visual e status de orçamentos',
      'Tarefas e lembretes de follow-up',
      'WhatsApp integrado ao processo comercial',
      'Relatórios simples de atendimentos e vendas',
      'Treinamento inicial de uso para a equipe',
    ],
    ctaLabel: 'Ver criação de CRM',
    pagePath: '/criacao-de-crm',
    featured: false,
  },
  {
    id: 'automacao',
    icon: Bot,
    title: 'Automação',
    price: 'Sob consulta',
    priceNote: 'conforme o projeto · orçamento gratuito',
    audience: 'Para empresas que querem eliminar tarefas repetitivas no trabalho em geral',
    promise:
      'Posts em redes sociais, conferência de formulários, organização de leads, relatórios, lembretes, follow-ups, cobranças gentis e atendimento.',
    includes: [
      'Conferência de formulários e organização de leads e dados',
      'Relatórios periódicos, alertas e rotinas administrativas',
      'Automação de posts e apoio para conteúdo em redes sociais',
      'Lembretes, follow-ups e cobranças gentis programadas',
      'Resposta inicial e triagem de atendimento no WhatsApp',
      'Exemplos interativos para ver antes de contratar',
    ],
    ctaLabel: 'Ver automação',
    pagePath: '/automacao',
    featured: false,
  },
  {
    id: 'integrado',
    icon: Layers,
    title: 'Site + CRM + Automação — tudo integrado',
    badge: 'Serviço completo',
    price: 'Sob consulta',
    priceNote: 'investimento mais elevado · conforme a operação',
    audience: 'Para empresas que querem captação, organização e rotinas automatizadas em um sistema só',
    promise:
      'O site atrai e recebe o cliente, o CRM organiza quem chegou e a automação cuida das tarefas repetitivas e do retorno.',
    includes: [
      'Site profissional ou landing page para o Google e WhatsApp',
      'CRM sob medida com funil, orçamentos e follow-ups',
      'Automações de confirmação, lembrete e pós-atendimento',
      'Integração completa entre captação e atendimento',
      'Treinamento de uso para você e sua equipe',
      'Orçamento gratuito com valor fechado antes de começar',
    ],
    ctaLabel: 'Ver serviço integrado',
    pagePath: '/site-crm-automacao-integrado',
    featured: true,
  },
];

const Services = () => {
  return (
    <section id="servicos" className="section-padding bg-[#f7f8fa] dark:bg-slate-950 transition-colors">
      <div className="container-page">
        <div className="max-w-3xl mb-12">
          <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
            O site certo para o momento do seu negócio
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
            Comece pelo essencial, apresente sua empresa com profissionalismo e evolua quando
            precisar vender, agendar ou automatizar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={`rounded-[20px] p-7 flex flex-col transition-all ${
                offer.featured
                  ? 'bg-white dark:bg-slate-900 border-2 border-[#123c69] dark:border-sky-500 shadow-md'
                  : 'bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-5">
                <div className="h-11 w-11 rounded-xl bg-[#eef3f7] dark:bg-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center">
                  <offer.icon size={22} aria-hidden="true" />
                </div>
                {offer.featured && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#123c69] text-white dark:bg-sky-500 dark:text-slate-950">
                    {'badge' in offer && offer.badge ? offer.badge : 'Mais procurado'}
                  </span>
                )}
              </div>

              <h3 className="text-[22px] font-bold text-[#101828] dark:text-white mb-2">
                {offer.title}
              </h3>
              <div className="mb-3 rounded-xl bg-[#eef3f7] dark:bg-slate-800/80 px-3.5 py-2.5 border border-[#d0d5dd]/60 dark:border-slate-700/70">
                <p className="text-lg font-extrabold text-[#123c69] dark:text-sky-400 leading-tight">
                  {offer.price}
                </p>
                <p className="text-xs font-medium text-[#475467] dark:text-slate-300 mt-0.5">
                  {offer.priceNote}
                </p>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#123c69] dark:text-sky-400 mb-3">
                {offer.audience}
              </p>
              <p className="text-[15px] leading-[1.6] text-[#475467] dark:text-slate-300 mb-6">
                {offer.promise}
              </p>

              <div className="border-t border-[#d0d5dd]/70 dark:border-slate-800 pt-5 mb-7 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475467] dark:text-slate-400 mb-3">
                  Inclui, conforme proposta:
                </p>
                <ul className="space-y-2.5">
                  {offer.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] text-[#101828] dark:text-slate-200"
                    >
                      <Check
                        size={17}
                        className="text-[#16a34a] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={offer.pagePath}
                onClick={() => trackEvent('service_page_click', { service: offer.id })}
                className={`inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-[14px] font-semibold text-sm transition-colors w-full ${
                  offer.featured
                    ? 'bg-[#15803d] hover:bg-[#166534] text-white shadow-sm'
                    : 'bg-[#123c69] hover:bg-[#0f2f56] text-white dark:bg-slate-800 dark:hover:bg-slate-700'
                }`}
              >
                {offer.ctaLabel}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              {offer.id === 'criacao-de-crm' && (
                <Link
                  to="/criacao-de-crm/exemplo"
                  className="mt-2.5 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-[12px] border border-[#d0d5dd] dark:border-slate-700 text-[#123c69] dark:text-sky-400 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-sm transition-colors w-full"
                >
                  Ver exemplo de CRM
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
              {offer.id === 'automacao' && (
                <Link
                  to="/automacao/exemplos"
                  className="mt-2.5 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-[12px] border border-[#d0d5dd] dark:border-slate-700 text-[#123c69] dark:text-sky-400 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-sm transition-colors w-full"
                >
                  Ver exemplos na prática
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-6 md:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h3 className="text-lg font-bold text-[#101828] dark:text-white mb-1">
              Como funciona o investimento?
            </h3>
            <p className="text-[15px] text-[#475467] dark:text-slate-300 leading-relaxed">
              Os valores acima são referência para você ter uma noção. O orçamento é gratuito e eu
              confirmo o valor final com você antes de começar, sem surpresa depois.{' '}
              <Link
                to="/quanto-custa-criar-um-site"
                className="font-semibold text-[#123c69] dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                Quanto custa criar um site?
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'services_investment' })}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm transition-colors shrink-0"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Pedir proposta
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
