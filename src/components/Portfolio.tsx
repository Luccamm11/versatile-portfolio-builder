import { useState } from 'react';
import { ExternalLink, MessageCircle, FileText, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

interface Project {
  id: string;
  title: string;
  segment: string;
  projectType: string;
  summary: string;
  deliverable: string;
  image: string;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
  imageBg: string;
  liveUrl: string;
  caseStudy: {
    context: string;
    problem: string;
    goal: string;
    solution: string;
    deliverables: string[];
    result: string;
    technologies: string[];
  };
}

const projects: Project[] = [
  {
    id: 'jessica-miranda-beauty',
    title: 'Jéssica Miranda Beauty',
    segment: 'Estética',
    projectType: 'Landing page com agendamento',
    summary:
      'Página criada para apresentar os serviços de estética e facilitar o agendamento direto pelo WhatsApp.',
    deliverable:
      'Visual alinhado à marca, leitura simples no celular e estrutura preparada para busca local.',
    image: '/images/projects/jessica-miranda-beauty.webp',
    imageAlt:
      'Landing page criada por Lucca Miranda para Jéssica Miranda Beauty, estética em Divinópolis',
    imageFit: 'cover',
    imageBg: 'bg-[#f7f8fa]',
    liveUrl: 'https://jessicammbeauty.luccam.com.br',
    caseStudy: {
      context:
        'Espaço de estética que precisava centralizar serviços e facilitar o contato de clientes vindas do Instagram e de buscas.',
      problem:
        'Informações de procedimentos ficavam espalhadas em conversas e destaques, dificultando a decisão rápida.',
      goal:
        'Apresentar os serviços com clareza e levar a visitante ao agendamento pelo WhatsApp em poucos toques.',
      solution:
        'Landing page leve, com identidade visual feminina e elegante, seções diretas de serviços e botões estratégicos de agendamento.',
      deliverables: [
        'Página responsiva pensada primeiro para o celular',
        'Destaque claro dos procedimentos oferecidos',
        'Botão direto para agendamento no WhatsApp',
        'Estrutura organizada para busca local no Google',
      ],
      result:
        'Presença profissional em endereço próprio, pronta para receber tráfego do Instagram e indicar serviços com clareza.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'SEO básico'],
    },
  },
  {
    id: 'visao-projetos',
    title: 'Visão Projetos Estratégicos',
    segment: 'Engenharia',
    projectType: 'Site institucional',
    summary:
      'Site corporativo para empresa de engenharia contra incêndio e pânico transmitir solidez e receber pedidos de orçamento.',
    deliverable:
      'Áreas de atuação organizadas, navegação clara e formulário integrado para atendimento comercial.',
    image: '/images/projects/visao-projetos.webp',
    imageAlt:
      'Site institucional criado por Lucca Miranda para Visão Projetos Estratégicos, engenharia contra incêndio',
    imageFit: 'cover',
    imageBg: 'bg-[#111827]',
    liveUrl: 'https://visaoprojetos.com',
    caseStudy: {
      context:
        'Empresa técnica de engenharia que precisava de um endereço institucional à altura da responsabilidade do serviço.',
      problem:
        'Empresas e gestores que buscam engenharia contra incêndio precisam sentir confiança técnica antes de pedir orçamento.',
      goal:
        'Organizar áreas de atuação, facilitar o pedido de orçamento e melhorar a clareza das informações institucionais.',
      solution:
        'Site institucional limpo, com apresentação objetiva dos serviços técnicos e canal direto para solicitação de proposta.',
      deliverables: [
        'Estrutura institucional com áreas de atuação',
        'Formulário integrado para recebimento de pedidos',
        'Layout responsivo para desktop e celular',
        'Base técnica preparada para buscadores',
      ],
      result:
        'Canal institucional sólido para apoiar indicações comerciais e buscas orgânicas da empresa.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Integração de formulário'],
    },
  },
  {
    id: 'excelentissimo',
    title: 'Excelentíssimo',
    segment: 'E-commerce + CRM',
    projectType: 'Loja virtual com gestão',
    summary:
      'Loja virtual voltada para moda unissex com vitrine organizada e sistema (CRM) completo para o lojista gerenciar o negócio.',
    deliverable:
      'O lojista cadastra produtos e fotos, acompanha clientes, pedidos e métricas em um só painel.',
    image: '/images/projects/excelentissimo.webp',
    imageAlt: 'Loja virtual com CRM criada por Lucca Miranda para Excelentíssimo, moda unissex',
    imageFit: 'cover',
    imageBg: 'bg-[#0f0f0f]',
    liveUrl: 'https://excelentissimo.luccam.com.br',
    caseStudy: {
      context:
        'Projeto de e-commerce de moda unissex criado para unir experiência de compra limpa para o cliente e autonomia total de gestão para o lojista.',
      problem:
        'Muitas lojas virtuais dependem de terceiros para trocar uma foto, cadastrar produtos ou acompanhar pedidos e clientes.',
      goal:
        'Entregar uma vitrine moderna aliada a um sistema (CRM) completo para o lojista gerenciar toda a operação.',
      solution:
        'Loja virtual integrada a um painel administrativo onde o lojista adiciona produtos, sobe fotos, visualiza clientes, acompanha métricas e gerencia pedidos.',
      deliverables: [
        'Vitrine de produtos e páginas individuais para todas as telas',
        'Sistema (CRM) completo para o lojista cadastrar produtos e fotos',
        'Visualização de clientes, pedidos e métricas da loja',
        'Navegação fluida no computador, tablet e celular',
      ],
      result:
        'Operação completa de e-commerce com autonomia para o lojista gerenciar catálogo, clientes e indicadores.',
      technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    },
  },
  {
    id: 'produto-48h',
    title: 'Produto 48h',
    segment: 'Landing page',
    projectType: 'Página de oferta',
    summary:
      'Página focada em apresentar uma oferta de forma direta, com leitura rápida e chamada clara para ação.',
    deliverable:
      'Estrutura enxuta com promessa principal, benefícios organizados e carregamento veloz para anúncios.',
    image: '/images/projects/produto-48h.webp',
    imageAlt:
      'Landing page de oferta criada por Lucca Miranda para Produto 48h, infoproduto e campanhas',
    imageFit: 'cover',
    imageBg: 'bg-[#18181b]',
    liveUrl: 'https://produto48h.luccam.com.br',
    caseStudy: {
      context:
        'Projeto de página única desenhada para campanhas de Meta Ads, Google Ads e lançamentos rápidos de um produto ou serviço específico.',
      problem:
        'Quando o visitante vem de um anúncio ou link direto, excesso de menu e texto longo dispersam a atenção.',
      goal:
        'Conduzir o visitante do título até o botão de ação sem distrações.',
      solution:
        'Landing page de carregamento rápido com hierarquia clara entre promessa, benefícios e chamada principal.',
      deliverables: [
        'Seção inicial com proposta direta',
        'Blocos de benefícios fáceis de escanear',
        'Botões de ação posicionados ao longo da leitura',
      ],
      result:
        'Página enxuta e objetiva, preparada para campanhas pagas e compartilhamento em redes sociais.',
      technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
    },
  },
  {
    id: 'audiencify',
    title: 'Audiencify',
    segment: 'Site comercial',
    projectType: 'Venda de auditorias',
    summary:
      'Site comercial desenvolvido para apresentar e vender serviços de auditoria empresarial com clareza e autoridade.',
    deliverable:
      'Apresentação estruturada dos planos de auditoria, benefícios e captação direta de clientes.',
    image: '/images/projects/auditoriapro.webp',
    imageAlt:
      'Site comercial criado por Lucca Miranda para Audiencify, auditoria empresarial',
    imageFit: 'cover',
    imageBg: 'bg-[#0f172a]',
    liveUrl: 'https://audiencify.luccam.com.br',
    caseStudy: {
      context:
        'Site criado para comercializar serviços de auditoria para empresas que precisam de diagnóstico e conformidade.',
      problem:
        'Serviços técnicos como auditoria exigem apresentação clara de escopo e credibilidade para gerar pedidos comerciais.',
      goal:
        'Transformar visitantes interessados em pedidos de contratação e orçamento de auditoria.',
      solution:
        'Site comercial objetivo com apresentação dos diferenciais da auditoria, etapas do serviço e chamada direta para contato.',
      deliverables: [
        'Página comercial estruturada para venda de auditorias',
        'Apresentação clara de escopo e benefícios para empresas',
        'Design responsivo para computador, tablet e celular',
      ],
      result:
        'Canal comercial dedicado para divulgar e vender serviços de auditoria com profissionalismo.',
      technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    },
  },
  {
    id: 'dashcore',
    title: 'DashCore',
    segment: 'SaaS',
    projectType: 'Sistema em produção',
    summary:
      'Plataforma SaaS completa em produção para reunir indicadores, métricas e gestão operacional em tempo real.',
    deliverable:
      'Sistema ativo com gráficos, filtros avançados e leitura rápida para tomada de decisão.',
    image: '/images/projects/dashcore.webp',
    imageAlt:
      'Plataforma SaaS criada por Lucca Miranda para DashCore, gestão de indicadores e métricas',
    imageFit: 'cover',
    imageBg: 'bg-[#0b1120]',
    liveUrl: 'https://dashcore.luccam.com.br',
    caseStudy: {
      context:
        'SaaS completo em produção desenvolvido para centralizar métricas e gestão de dados em uma interface web rápida.',
      problem:
        'Empresas com dados espalhados em relatórios e planilhas perdem agilidade para acompanhar resultados.',
      goal:
        'Entregar uma plataforma SaaS estável e intuitiva para consulta e gestão de indicadores em tempo real.',
      solution:
        'Aplicação SaaS em produção com painéis visuais, filtros dinâmicos, organização modular e desempenho consistente.',
      deliverables: [
        'Plataforma SaaS completa e em produção',
        'Painéis com gráficos e indicadores em tempo real',
        'Interface adaptada para desktop, tablet e celular',
      ],
      result:
        'Sistema ativo utilizado para transformar dados operacionais em decisões rápidas e visuais.',
      technologies: ['React', 'Tailwind CSS', 'Vite'],
    },
  },
];

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="portfolio"
      className="section-padding bg-[#eef3f7] dark:bg-slate-900/60 transition-colors"
    >
      <div className="container-page">
        <div className="max-w-3xl mb-12">
          <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
            Projetos recentes
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
            Sites, lojas virtuais e sistemas criados para negócios reais — com visual profissional,
            navegação simples e contato facilitado pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-[20px] bg-white dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 overflow-hidden flex flex-col portfolio-item shadow-sm"
            >
              {/* Mockup frame uniforme 16:10 */}
              <div className="border-b border-[#d0d5dd]/70 dark:border-slate-800">
                <div className="flex items-center gap-1.5 px-3.5 py-2 bg-[#f7f8fa] dark:bg-slate-900 border-b border-[#d0d5dd]/60 dark:border-slate-800">
                  <span className="h-2 w-2 rounded-full bg-[#d0d5dd] dark:bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-[#d0d5dd] dark:bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-[#d0d5dd] dark:bg-slate-700" />
                </div>
                <div
                  className={`aspect-[16/10] w-full overflow-hidden flex items-center justify-center ${project.imageBg} dark:bg-slate-900`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={960}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${
                      project.imageFit === 'contain'
                        ? 'object-contain object-center p-4'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#123c69] dark:text-sky-400 mb-1.5">
                  {project.segment} · {project.projectType}
                </p>
                <h3 className="text-xl font-bold text-[#101828] dark:text-white mb-2.5">
                  {project.title}
                </h3>

                <p className="text-[15px] leading-[1.6] text-[#475467] dark:text-slate-300 mb-2">
                  {project.summary}
                </p>
                <p className="text-sm leading-[1.55] text-[#475467] dark:text-slate-400 mb-5 flex-1">
                  {project.deliverable}
                </p>

                <div className="space-y-2.5 pt-2 border-t border-[#d0d5dd]/60 dark:border-slate-800">
                  <div className="flex gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('project_view', { project: project.id })}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[12px] bg-[#123c69] hover:bg-[#0f2f56] text-white text-sm font-semibold transition-colors"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      Ver projeto
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(project);
                        trackEvent('project_case_study_open', { project: project.id });
                      }}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-[12px] bg-[#eef3f7] dark:bg-slate-900 hover:bg-[#dce7f0] dark:hover:bg-slate-800 text-[#101828] dark:text-slate-200 text-sm font-semibold transition-colors"
                    >
                      <FileText size={15} aria-hidden="true" />
                      Detalhes
                    </button>
                  </div>

                  <a
                    href={getWhatsAppUrl(WHATSAPP_MESSAGES.projetoParecido(project.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('project_similar_click', { project: project.id })}
                    className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[12px] border border-[#15803d]/40 text-[#15803d] dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/30 text-sm font-semibold transition-colors"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    Quero algo parecido
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA depois dos projetos */}
        <div className="mt-12 rounded-[20px] bg-white dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-xl">
            <h3 className="text-xl md:text-2xl font-bold text-[#101828] dark:text-white mb-2">
              Quer um site com essa clareza para o seu negócio?
            </h3>
            <p className="text-[16px] text-[#475467] dark:text-slate-300">
              Me conte o que você vende e para quem. Eu te digo o caminho mais simples para começar.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'portfolio_cta' })}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Conversar no WhatsApp
          </a>
        </div>
      </div>

      {/* Modal de Estudo de Caso */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-[20px]">
          {selectedProject && (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#123c69] dark:text-sky-400">
                  {selectedProject.segment} · {selectedProject.projectType}
                </p>
                <DialogTitle className="text-2xl font-bold text-[#101828] dark:text-white">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-base text-[#475467] dark:text-slate-300">
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 pt-2 text-[15px] text-[#475467] dark:text-slate-300">
                <div>
                  <h4 className="font-bold text-[#101828] dark:text-white mb-1">Contexto</h4>
                  <p>{selectedProject.caseStudy.context}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#101828] dark:text-white mb-1">Problema</h4>
                  <p>{selectedProject.caseStudy.problem}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#101828] dark:text-white mb-1">Objetivo</h4>
                  <p>{selectedProject.caseStudy.goal}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#101828] dark:text-white mb-1">Solução</h4>
                  <p>{selectedProject.caseStudy.solution}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#101828] dark:text-white mb-2">Entregas</h4>
                  <ul className="space-y-1.5">
                    {selectedProject.caseStudy.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          size={16}
                          className="text-[#16a34a] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-[#101828] dark:text-white mb-1">Resultado</h4>
                  <p>{selectedProject.caseStudy.result}</p>
                </div>
                <p className="text-xs text-[#475467] dark:text-slate-400 pt-1">
                  Tecnologias utilizadas: {selectedProject.caseStudy.technologies.join(' · ')}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-[#d0d5dd]/70 dark:border-slate-800">
                  <a
                    href={getWhatsAppUrl(
                      WHATSAPP_MESSAGES.projetoParecido(selectedProject.title)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('project_similar_click', {
                        project: selectedProject.id,
                        source: 'modal',
                      })
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm transition-colors"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    Quero um projeto parecido
                  </a>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[14px] border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-white hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-sm transition-colors"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Abrir site
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Portfolio;
