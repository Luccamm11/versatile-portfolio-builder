import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  Bot,
  CalendarCheck,
  CheckCircle2,
  FileSearch,
  FileSpreadsheet,
  MessageCircle,
  Play,
  RefreshCw,
  Star,
  Wallet,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { usePageSeo } from '@/hooks/use-page-seo';
import { getWhatsAppUrl, trackEvent } from '@/lib/whatsapp';

type Category =
  | 'Todos'
  | 'Atendimento'
  | 'Vendas e Orçamentos'
  | 'Gestão e Financeiro'
  | 'Operação';

interface AutomationExample {
  id: string;
  category: Exclude<Category, 'Todos'>;
  icon: typeof Bot;
  title: string;
  businessFit: string;
  before: string;
  steps: string[];
  outcome: string;
}

const categories: Category[] = [
  'Todos',
  'Atendimento',
  'Vendas e Orçamentos',
  'Gestão e Financeiro',
  'Operação',
];

const examples: AutomationExample[] = [
  {
    id: 'triagem-whatsapp',
    category: 'Atendimento',
    icon: Bot,
    title: 'Triagem e pré-atendimento no WhatsApp',
    businessFit: 'Clínicas, estética, escritórios e prestadores de serviço',
    before: 'Cliente manda mensagem fora do horário ou fica esperando resposta básica de preço e horário.',
    steps: [
      'Cliente envia mensagem no WhatsApp ou site',
      'Assistente responde na hora, informa serviços e coleta o que o cliente precisa',
      'Resumo pronto é enviado para você assumir a conversa no ponto certo',
    ],
    outcome: 'Atendimento imediato sem perder o contato humano na hora de fechar.',
  },
  {
    id: 'orcamento-site-alerta',
    category: 'Vendas e Orçamentos',
    icon: FileSpreadsheet,
    title: 'Orçamento do site direto para planilha + alerta',
    businessFit: 'Empresas de serviço, engenharia, reformas e B2B',
    before: 'Pedidos chegam por e-mail ou conversa solta e acabam esquecidos na correria do dia.',
    steps: [
      'Visitante preenche pedido de orçamento no seu site',
      'Dados são gravados automaticamente em uma planilha ou CRM organizado',
      'Equipe recebe aviso imediato no WhatsApp com nome, telefone e serviço pedido',
    ],
    outcome: 'Nenhum pedido se perde e o tempo de resposta cai para poucos minutos.',
  },
  {
    id: 'lembrete-agendamento',
    category: 'Atendimento',
    icon: CalendarCheck,
    title: 'Confirmação e lembrete de agendamento',
    businessFit: 'Consultórios, clínicas, barbearias e salões',
    before: 'Recepção precisa mandar mensagem manual um por um e ainda sofre com faltas sem aviso.',
    steps: [
      'Horário é marcado na agenda',
      '24 horas antes, o sistema envia lembrete automático pedindo confirmação',
      'Se o cliente remarcar, a equipe é avisada na hora para liberar a vaga',
    ],
    outcome: 'Menos horários vazios e menos trabalho manual para a recepção.',
  },
  {
    id: 'pos-venda-google',
    category: 'Vendas e Orçamentos',
    icon: Star,
    title: 'Pós-venda e pedido de avaliação no Google',
    businessFit: 'Comércios, lojas virtuais e serviços locais',
    before: 'Cliente fica satisfeito, mas nunca lembra de avaliar sua empresa no Google.',
    steps: [
      'Pedido ou serviço é marcado como concluído',
      'Após alguns dias, o cliente recebe uma mensagem educada perguntando se deu tudo certo',
      'Com retorno positivo, recebe o link direto para avaliar sua empresa no Google',
    ],
    outcome: 'Mais avaliações reais para fortalecer sua presença nas buscas.',
  },
  {
    id: 'aviso-cobranca',
    category: 'Gestão e Financeiro',
    icon: Wallet,
    title: 'Lembrete amigável de vencimento',
    businessFit: 'Academias, escolas, assessorias e serviços mensais',
    before: 'Cobrança manual constrangedora ou esquecimento de faturas em aberto.',
    steps: [
      'Sistema verifica vencimentos próximos no controle financeiro',
      'Envia lembrete automático e educado antes do prazo com link ou chave de pagamento',
      'Quando pago, atualiza o status e evita envio de novas mensagens',
    ],
    outcome: 'Menos inadimplência e menos tempo gasto cobrando manualmente.',
  },
  {
    id: 'resumo-diario-gestor',
    category: 'Gestão e Financeiro',
    icon: BellRing,
    title: 'Resumo diário do negócio no WhatsApp',
    businessFit: 'Lojistas, e-commerces e gestores de equipe',
    before: 'Ter que abrir várias abas, planilhas e painéis todo fim de tarde para saber como foi o dia.',
    steps: [
      'Todo dia às 18h, a automação consulta pedidos, contatos e atendimentos do dia',
      'Gera um resumo curto com os números principais',
      'Envia direto no seu WhatsApp em uma única mensagem organizada',
    ],
    outcome: 'Visão clara do negócio em 30 segundos, sem abrir planilhas.',
  },
  {
    id: 'leitura-documentos',
    category: 'Operação',
    icon: FileSearch,
    title: 'Leitura e organização de documentos com IA',
    businessFit: 'Contabilidades, imobiliárias, despachantes e financeiro',
    before: 'Equipe perde horas abrindo PDFs, comprovantes e formulários para digitar dados no sistema.',
    steps: [
      'Cliente envia documento ou comprovante por formulário ou WhatsApp',
      'IA extrai nome, data, valor ou informações-chave automaticamente',
      'Dados são organizados na pasta ou planilha certa para conferência humana',
    ],
    outcome: 'Menos digitação repetitiva e menos erro de lançamento.',
  },
  {
    id: 'reativacao-orcamentos',
    category: 'Vendas e Orçamentos',
    icon: RefreshCw,
    title: 'Acompanhamento de orçamentos sem resposta',
    businessFit: 'Qualquer empresa que envia propostas e orçamentos',
    before: 'Orçamento enviado e o cliente some porque ninguém lembrou de dar retorno depois de 3 dias.',
    steps: [
      'Proposta marcada como "aguardando resposta"',
      'Após 3 dias sem retorno, a automação envia lembrete leve ou avisa o vendedor',
      'Se o cliente responder, a conversa volta direto para o atendimento humano',
    ],
    outcome: 'Mais orçamentos retomados sem depender da memória da equipe.',
  },
];

const AutomationExamplesPage = () => {
  usePageSeo({
    title: 'Exemplos de Automações na Prática | Lucca Miranda',
    description:
      'Veja exemplos simulados de automações e assistentes com IA para atendimento, WhatsApp, orçamentos, agendamentos e gestão do seu negócio.',
    canonicalPath: '/automacao/exemplos',
  });

  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [activeSimulationId, setActiveSimulationId] = useState<string | null>(
    examples[0].id
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered =
    selectedCategory === 'Todos'
      ? examples
      : examples.filter((ex) => ex.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="pt-28 pb-10 md:pt-36 md:pb-14">
          <div className="container-page">
            <Link
              to="/automacao"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline mb-6"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para Automação e IA
            </Link>

            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
                Exemplos simulados na prática
              </div>

              <h1 className="text-[32px] leading-[1.12] md:text-[46px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Veja automações simuladas para descobrir o que combina com o seu negócio.
              </h1>

              <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Abaixo estão fluxos reais que podem ser adaptados para a sua empresa. Clique em{' '}
                <strong className="text-[#101828] dark:text-white">Simular fluxo</strong> para
                visualizar o passo a passo na prática.
              </p>
            </div>

            {/* Filtro de categorias */}
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[42px] px-4 rounded-full text-sm font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#123c69] text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#475467] dark:text-slate-300 hover:bg-[#eef3f7] dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Grade de automações simuladas */}
        <section className="pb-16 md:pb-24">
          <div className="container-page">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filtered.map((item) => {
                const isSimulating = activeSimulationId === item.id;
                const whatsappMessage = `Oi, Lucca! Vi o exemplo simulado "${item.title}" no seu site e quero algo parecido para o meu negócio.`;

                return (
                  <article
                    key={item.id}
                    className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 md:p-7 flex flex-col justify-between shadow-sm"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 rounded-xl bg-[#eef3f7] dark:bg-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center shrink-0">
                            <item.icon size={21} aria-hidden="true" />
                          </div>
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-wide text-[#123c69] dark:text-sky-400">
                              {item.category} · Simulação
                            </span>
                            <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                              {item.title}
                            </h2>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs font-medium text-[#475467] dark:text-slate-400 bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd]/60 dark:border-slate-800 rounded-xl px-3.5 py-2">
                        <strong className="text-[#101828] dark:text-slate-200">
                          Combina com:
                        </strong>{' '}
                        {item.businessFit}
                      </p>

                      <p className="text-[14.5px] leading-[1.6] text-[#475467] dark:text-slate-300">
                        <strong className="text-[#101828] dark:text-white">Antes:</strong>{' '}
                        {item.before}
                      </p>

                      {/* Botão para abrir/fechar simulação passo a passo */}
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSimulationId(isSimulating ? null : item.id);
                            trackEvent('automation_example_simulate', { example: item.id });
                          }}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline"
                        >
                          <Play size={15} aria-hidden="true" />
                          {isSimulating ? 'Ocultar simulação do fluxo' : 'Simular fluxo na prática'}
                        </button>
                      </div>

                      {isSimulating && (
                        <div className="rounded-2xl bg-[#eef3f7] dark:bg-slate-950 border border-[#123c69]/20 dark:border-slate-800 p-4 space-y-2.5 animate-fade-in">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#123c69] dark:text-sky-400">
                            Fluxo simulado (passo a passo)
                          </p>
                          <ol className="space-y-2">
                            {item.steps.map((step, index) => (
                              <li
                                key={step}
                                className="flex items-start gap-2.5 text-sm text-[#101828] dark:text-slate-200"
                              >
                                <span className="inline-flex h-5 w-5 rounded-full bg-[#123c69] text-white text-xs font-bold items-center justify-center shrink-0 mt-0.5">
                                  {index + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                          <div className="pt-2 border-t border-[#d0d5dd]/70 dark:border-slate-800 flex items-start gap-2 text-sm font-medium text-[#16a34a] dark:text-green-400">
                            <CheckCircle2 size={17} className="shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item.outcome}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#d0d5dd]/60 dark:border-slate-800">
                      <a
                        href={getWhatsAppUrl(whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('automation_example_whatsapp', { example: item.id })
                        }
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[12px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-sm transition-colors w-full"
                      >
                        <MessageCircle size={17} aria-hidden="true" />
                        Quero essa automação no meu negócio
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* CTA personalizado caso nenhuma das simulações seja exatamente a rotina dele */}
            <div className="mt-12 rounded-[20px] bg-[#123c69] dark:bg-slate-900 border border-[#123c69] dark:border-slate-800 p-7 md:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold mb-2">
                  Tem uma tarefa diferente dessas na sua rotina?
                </h2>
                <p className="text-white/85 text-[16px] leading-relaxed">
                  Me conte como sua equipe trabalha hoje. Eu avalio se dá para automatizar e te
                  explico o caminho mais simples.
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  'Oi, Lucca! Vi seus exemplos de automação e quero entender se dá para automatizar uma rotina específica do meu negócio.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'automation_examples_cta' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Falar sobre minha rotina
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AutomationExamplesPage;
