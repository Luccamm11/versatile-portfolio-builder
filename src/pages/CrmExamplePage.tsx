import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Circle,
  FileText,
  Filter,
  Info,
  Kanban,
  MessageCircle,
  TrendingUp,
  Users,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { usePageSeo } from '@/hooks/use-page-seo';
import { trackEvent } from '@/lib/whatsapp';

const WHATSAPP_CRM_EXEMPLO_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Vi%20o%20exemplo%20de%20CRM%20no%20seu%20site%20e%20quero%20um%20CRM%20assim%20sob%20medida%20para%20minha%20empresa.';

type DashboardTab = 'visao-geral' | 'leads' | 'follow-ups' | 'orcamentos';
type LeadStage = 'Todos' | 'Novo' | 'Conversa' | 'Orçamento' | 'Fechado';

const kpis = [
  {
    label: 'Leads do mês (exemplo)',
    value: '48',
    delta: '+18% vs. mês anterior',
    icon: Users,
  },
  {
    label: 'Orçamentos abertos (exemplo)',
    value: '14',
    delta: '6 aguardando retorno',
    icon: FileText,
  },
  {
    label: 'Follow-ups de hoje (exemplo)',
    value: '7',
    delta: '3 prioridade alta',
    icon: CalendarClock,
  },
  {
    label: 'Vendas fechadas (exemplo)',
    value: '11',
    delta: '22,9% de conversão',
    icon: TrendingUp,
  },
];

const weeklyLeads = [
  { week: 'Sem 1', count: 9 },
  { week: 'Sem 2', count: 12 },
  { week: 'Sem 3', count: 11 },
  { week: 'Sem 4', count: 16 },
];

const originData = [
  { name: 'WhatsApp', value: 21, percent: 44, color: '#15803d' },
  { name: 'Google', value: 14, percent: 29, color: '#123c69' },
  { name: 'Instagram', value: 8, percent: 17, color: '#0284c7' },
  { name: 'Indicação', value: 5, percent: 10, color: '#64748b' },
];

const funnelStages = [
  { stage: 'Novo', count: 48, conversion: '100% da entrada', width: '100%' },
  { stage: 'Conversa', count: 35, conversion: '72,9% avançaram', width: '78%' },
  { stage: 'Orçamento', count: 21, conversion: '60,0% pediram proposta', width: '56%' },
  { stage: 'Fechado', count: 11, conversion: '52,4% dos orçamentos', width: '36%' },
];

const sampleLeads: {
  id: string;
  name: string;
  origin: string;
  stage: Exclude<LeadStage, 'Todos'>;
  lastContact: string;
  nextFollowUp: string;
}[] = [
  {
    id: 'l1',
    name: 'Cliente exemplo 1',
    origin: 'Google',
    stage: 'Orçamento',
    lastContact: 'Ontem, 16:40',
    nextFollowUp: 'Hoje, 14:00',
  },
  {
    id: 'l2',
    name: 'Cliente exemplo 2',
    origin: 'WhatsApp',
    stage: 'Conversa',
    lastContact: 'Hoje, 09:15',
    nextFollowUp: 'Hoje, 16:30',
  },
  {
    id: 'l3',
    name: 'Cliente exemplo 3',
    origin: 'Instagram',
    stage: 'Novo',
    lastContact: 'Hoje, 11:05',
    nextFollowUp: 'Hoje, 15:00',
  },
  {
    id: 'l4',
    name: 'Cliente exemplo 4',
    origin: 'Indicação',
    stage: 'Fechado',
    lastContact: 'Há 2 dias',
    nextFollowUp: 'Pós-venda em 7 dias',
  },
  {
    id: 'l5',
    name: 'Cliente exemplo 5',
    origin: 'Google',
    stage: 'Orçamento',
    lastContact: 'Há 3 dias',
    nextFollowUp: 'Amanhã, 10:00',
  },
];

const initialTasks = [
  {
    id: 't1',
    title: 'Retornar orçamento enviado para Cliente exemplo 1',
    time: 'Hoje · 14:00',
    priority: 'Alta' as const,
    done: false,
  },
  {
    id: 't2',
    title: 'Enviar apresentação inicial para Cliente exemplo 3',
    time: 'Hoje · 15:00',
    priority: 'Alta' as const,
    done: false,
  },
  {
    id: 't3',
    title: 'Confirmar escopo da proposta com Cliente exemplo 2',
    time: 'Hoje · 16:30',
    priority: 'Média' as const,
    done: false,
  },
  {
    id: 't4',
    title: 'Registrar feedback pós-entrega de Cliente exemplo 4',
    time: 'Hoje · 17:30',
    priority: 'Normal' as const,
    done: true,
  },
];

const sampleQuotes = [
  {
    id: 'ORC-104',
    client: 'Cliente exemplo 1',
    scope: 'Site profissional + integração WhatsApp',
    status: 'Aguardando' as const,
    date: 'Enviado ontem',
  },
  {
    id: 'ORC-103',
    client: 'Cliente exemplo 5',
    scope: 'Automação de atendimento e agenda',
    status: 'Em revisão' as const,
    date: 'Enviado há 3 dias',
  },
  {
    id: 'ORC-102',
    client: 'Cliente exemplo 4',
    scope: 'Landing page + painel de leads',
    status: 'Aprovado' as const,
    date: 'Fechado há 2 dias',
  },
];

const stageBadgeClasses: Record<Exclude<LeadStage, 'Todos'>, string> = {
  Novo: 'bg-sky-50 text-[#0369a1] border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-900',
  Conversa:
    'bg-blue-50 text-[#123c69] border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-900',
  Orçamento:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900',
  Fechado:
    'bg-green-50 text-[#15803d] border-green-200 dark:bg-green-950/50 dark:text-green-300 dark:border-green-900',
};

const CrmExamplePage = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('visao-geral');
  const [stageFilter, setStageFilter] = useState<LeadStage>('Todos');
  const [tasks, setTasks] = useState(initialTasks);

  usePageSeo({
    title: 'Exemplo de CRM | Lucca Miranda',
    description:
      'Demonstração interativa de CRM sob medida com indicadores, funil de vendas, gráficos por origem, lista de leads, follow-ups e orçamentos. Dados de exemplo.',
    ogTitle: 'Exemplo de CRM | Lucca Miranda',
    ogDescription:
      'Veja um CRM por dentro: painel interativo com indicadores, funil, gráficos, leads, follow-ups e orçamentos com dados de exemplo.',
    canonicalPath: '/criacao-de-crm/exemplo',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredLeads =
    stageFilter === 'Todos'
      ? sampleLeads
      : sampleLeads.filter((lead) => lead.stage === stageFilter);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  // Compute SVG donut segments (r = 52, circumference ~ 326.73)
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="pt-28 pb-10 md:pt-36 md:pb-12 bg-[#f7f8fa] dark:bg-slate-950">
          <div className="container-page">
            <Link
              to="/criacao-de-crm"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline mb-6"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para Criação de CRM
            </Link>

            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
                <Kanban size={15} aria-hidden="true" />
                Demonstração interativa
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Veja um CRM por dentro
              </h1>

              <div className="rounded-[16px] bg-[#eef3f7] dark:bg-slate-900 border border-[#123c69]/25 dark:border-slate-700 px-4 py-3.5 flex items-start gap-2.5 text-sm md:text-[15px] font-medium text-[#101828] dark:text-slate-100">
                <Info
                  size={18}
                  className="text-[#123c69] dark:text-sky-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Demonstração com dados de exemplo — o seu CRM é criado sob medida para o seu
                  negócio.
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16 md:pb-24">
          <div className="container-page space-y-7">
            {/* Barra de navegação do painel */}
            <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-4 md:p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Abas do CRM exemplo">
                {(
                  [
                    { id: 'visao-geral', label: 'Visão geral' },
                    { id: 'leads', label: 'Leads e clientes' },
                    { id: 'follow-ups', label: 'Follow-ups do dia' },
                    { id: 'orcamentos', label: 'Orçamentos' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[42px] px-4 rounded-xl text-sm font-semibold transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#123c69] text-white shadow-sm'
                        : 'bg-[#f7f8fa] dark:bg-slate-950 text-[#475467] dark:text-slate-300 hover:bg-[#eef3f7] dark:hover:bg-slate-800 border border-[#d0d5dd]/70 dark:border-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className="text-xs font-semibold uppercase tracking-wider text-[#475467] dark:text-slate-400">
                Painel ilustrativo · Valores de exemplo
              </span>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {kpis.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#475467] dark:text-slate-400">
                      {item.label}
                    </span>
                    <div className="h-9 w-9 rounded-xl bg-[#eef3f7] dark:bg-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center shrink-0">
                      <item.icon size={18} aria-hidden="true" />
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold font-sora text-[#101828] dark:text-white">
                    {item.value}
                  </p>
                  <p className="text-xs font-semibold text-[#15803d] dark:text-green-400">
                    {item.delta}
                  </p>
                </div>
              ))}
            </div>

            {/* Gráficos (Visão geral) */}
            {activeTab === 'visao-geral' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Barras: Leads por semana */}
                <div className="lg:col-span-4 rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-6">
                  <div>
                    <h2 className="text-lg font-bold text-[#101828] dark:text-white">
                      Leads por semana
                    </h2>
                    <p className="text-xs text-[#475467] dark:text-slate-400 mt-0.5">
                      Distribuição semanal de exemplo
                    </p>
                  </div>

                  <div className="h-44 flex items-end justify-between gap-3 pt-4 border-b border-[#d0d5dd]/70 dark:border-slate-800 pb-3">
                    {weeklyLeads.map((bar) => {
                      const heightPercent = Math.round((bar.count / 18) * 100);
                      return (
                        <div key={bar.week} className="flex-1 flex flex-col items-center gap-2">
                          <span className="text-xs font-bold text-[#123c69] dark:text-sky-400">
                            {bar.count}
                          </span>
                          <div className="w-full max-w-[44px] h-28 bg-[#eef3f7] dark:bg-slate-800 rounded-t-xl flex items-end overflow-hidden">
                            <div
                              className="w-full bg-gradient-to-t from-[#123c69] to-[#0284c7] rounded-t-xl transition-all duration-500"
                              style={{ height: `${heightPercent}%` }}
                            />
                          </div>
                          <span className="text-xs font-medium text-[#475467] dark:text-slate-400">
                            {bar.week}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Rosca: Origem dos clientes */}
                <div className="lg:col-span-4 rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-5">
                  <div>
                    <h2 className="text-lg font-bold text-[#101828] dark:text-white">
                      Origem dos clientes
                    </h2>
                    <p className="text-xs text-[#475467] dark:text-slate-400 mt-0.5">
                      Canais de entrada de exemplo
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
                    <div className="relative h-36 w-36 shrink-0">
                      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                        {originData.map((segment) => {
                          const dashLength = (segment.percent / 100) * circumference;
                          const dashOffset = -(cumulativePercent / 100) * circumference;
                          cumulativePercent += segment.percent;
                          return (
                            <circle
                              key={segment.name}
                              cx="70"
                              cy="70"
                              r={radius}
                              fill="transparent"
                              stroke={segment.color}
                              strokeWidth="18"
                              strokeDasharray={`${dashLength} ${circumference}`}
                              strokeDashoffset={dashOffset}
                            />
                          );
                        })}
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-xl font-extrabold font-sora text-[#101828] dark:text-white">
                          48
                        </span>
                        <span className="text-[11px] font-medium text-[#475467] dark:text-slate-400">
                          leads
                        </span>
                      </div>
                    </div>

                    <ul className="w-full space-y-2 text-sm">
                      {originData.map((item) => (
                        <li key={item.name} className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-2 text-[#101828] dark:text-slate-200 font-medium">
                            <span
                              className="h-2.5 w-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: item.color }}
                            />
                            {item.name}
                          </span>
                          <span className="text-xs font-bold text-[#475467] dark:text-slate-400 whitespace-nowrap shrink-0">
                            {item.value} ({item.percent}%)
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Funil de vendas */}
                <div className="lg:col-span-4 rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between gap-5">
                  <div>
                    <h2 className="text-lg font-bold text-[#101828] dark:text-white">
                      Funil de vendas
                    </h2>
                    <p className="text-xs text-[#475467] dark:text-slate-400 mt-0.5">
                      Etapas e conversão de exemplo
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {funnelStages.map((step) => (
                      <div key={step.stage} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-[#101828] dark:text-white">{step.stage}</span>
                          <span className="text-[#475467] dark:text-slate-400">
                            {step.count} · {step.conversion}
                          </span>
                        </div>
                        <div className="h-3 w-full rounded-full bg-[#eef3f7] dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#123c69] to-[#0284c7] transition-all duration-500"
                            style={{ width: step.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Lista de Leads */}
            {(activeTab === 'visao-geral' || activeTab === 'leads') && (
              <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 md:p-7 shadow-sm space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                      Clientes e leads (exemplo)
                    </h2>
                    <p className="text-sm text-[#475467] dark:text-slate-400">
                      Filtre por etapa para acompanhar quem precisa de retorno.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Filter size={15} className="text-[#475467] dark:text-slate-400" aria-hidden="true" />
                    {(['Todos', 'Novo', 'Conversa', 'Orçamento', 'Fechado'] as const).map(
                      (stage) => (
                        <button
                          key={stage}
                          type="button"
                          onClick={() => setStageFilter(stage)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            stageFilter === stage
                              ? 'bg-[#123c69] text-white'
                              : 'bg-[#f7f8fa] dark:bg-slate-950 text-[#475467] dark:text-slate-300 border border-[#d0d5dd] dark:border-slate-800 hover:bg-[#eef3f7]'
                          }`}
                        >
                          {stage}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#d0d5dd] dark:border-slate-800 text-xs uppercase tracking-wider text-[#475467] dark:text-slate-400">
                        <th className="py-3 pr-4 font-semibold">Contato</th>
                        <th className="py-3 px-4 font-semibold">Origem</th>
                        <th className="py-3 px-4 font-semibold">Etapa</th>
                        <th className="py-3 px-4 font-semibold">Última conversa</th>
                        <th className="py-3 pl-4 font-semibold">Próximo follow-up</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#d0d5dd]/60 dark:divide-slate-800 text-sm">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id}>
                          <td className="py-3.5 pr-4 font-semibold text-[#101828] dark:text-white whitespace-nowrap">
                            {lead.name}
                          </td>
                          <td className="py-3.5 px-4 text-[#475467] dark:text-slate-300 whitespace-nowrap">
                            {lead.origin}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${stageBadgeClasses[lead.stage]}`}
                            >
                              {lead.stage}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-[#475467] dark:text-slate-300 whitespace-nowrap">
                            {lead.lastContact}
                          </td>
                          <td className="py-3.5 pl-4 font-medium text-[#123c69] dark:text-sky-400 whitespace-nowrap">
                            {lead.nextFollowUp}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tarefas e Orçamentos */}
            <div
              className={`grid grid-cols-1 gap-6 ${
                activeTab === 'visao-geral' ? 'lg:grid-cols-2' : ''
              }`}
            >
              {(activeTab === 'visao-geral' || activeTab === 'follow-ups') && (
                <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 md:p-7 shadow-sm space-y-4">
                  <div>
                    <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                      Tarefas e follow-ups do dia
                    </h2>
                    <p className="text-sm text-[#475467] dark:text-slate-400">
                      Clique para marcar ou desmarcar uma tarefa de exemplo.
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {tasks.map((task) => (
                      <li key={task.id}>
                        <button
                          type="button"
                          onClick={() => toggleTask(task.id)}
                          className="w-full text-left rounded-xl bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd]/80 dark:border-slate-800 p-4 flex items-start justify-between gap-3 hover:border-[#123c69]/50 transition-colors"
                        >
                          <div className="flex items-start gap-3">
                            {task.done ? (
                              <CheckCircle2
                                size={19}
                                className="text-[#15803d] dark:text-green-400 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                size={19}
                                className="text-[#475467] dark:text-slate-400 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            )}
                            <div>
                              <p
                                className={`text-sm font-semibold ${
                                  task.done
                                    ? 'line-through text-[#475467] dark:text-slate-500'
                                    : 'text-[#101828] dark:text-white'
                                }`}
                              >
                                {task.title}
                              </p>
                              <p className="text-xs text-[#475467] dark:text-slate-400 mt-0.5">
                                {task.time}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${
                              task.priority === 'Alta'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900'
                                : 'bg-[#eef3f7] text-[#123c69] dark:bg-slate-800 dark:text-sky-300'
                            }`}
                          >
                            {task.priority}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(activeTab === 'visao-geral' || activeTab === 'orcamentos') && (
                <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 md:p-7 shadow-sm space-y-4">
                  <div>
                    <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                      Orçamentos recentes (exemplo)
                    </h2>
                    <p className="text-sm text-[#475467] dark:text-slate-400">
                      Controle de propostas enviadas e status atual.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {sampleQuotes.map((quote) => (
                      <div
                        key={quote.id}
                        className="rounded-xl bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd]/80 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#123c69] dark:text-sky-400">
                              {quote.id}
                            </span>
                            <span className="text-sm font-bold text-[#101828] dark:text-white">
                              {quote.client}
                            </span>
                          </div>
                          <p className="text-sm text-[#475467] dark:text-slate-300">
                            {quote.scope}
                          </p>
                          <p className="text-xs text-[#475467] dark:text-slate-400">
                            {quote.date}
                          </p>
                        </div>
                        <span
                          className={`self-start sm:self-center px-3 py-1 rounded-full text-xs font-semibold border shrink-0 ${
                            quote.status === 'Aprovado'
                              ? 'bg-green-50 text-[#15803d] border-green-200 dark:bg-green-950/50 dark:text-green-300 dark:border-green-900'
                              : quote.status === 'Em revisão'
                              ? 'bg-sky-50 text-[#0369a1] border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-900'
                              : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-900'
                          }`}
                        >
                          {quote.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* CTA Final */}
            <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl font-bold text-[#101828] dark:text-white">
                  Quer um CRM assim, feito para a rotina da sua empresa?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Preço sob consulta conforme o projeto. O orçamento é gratuito e o valor final é
                  fechado antes de começar.
                </p>
              </div>
              <a
                href={WHATSAPP_CRM_EXEMPLO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'crm_example_bottom' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Quero um CRM assim
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CrmExamplePage;
