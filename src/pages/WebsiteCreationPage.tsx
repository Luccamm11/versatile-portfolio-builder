import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Globe, MessageCircle } from 'lucide-react';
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

const WHATSAPP_SITES_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20um%20site%20profissional%20para%20minha%20empresa.%20Pode%20me%20passar%20um%20or%C3%A7amento%3F';

const highlights = [
  'Aparece quando o cliente pesquisa seu serviço no Google, não só no Instagram',
  'Passa confiança antes do primeiro contato: serviços, fotos, localização e horário',
  'Transforma visita em conversa, com botão de WhatsApp em pontos estratégicos',
  'Funciona bem no celular e no computador, rápido de abrir',
];

const steps = [
  {
    number: '01',
    text: 'Conversa no WhatsApp sobre o seu negócio e o que o site precisa mostrar.',
  },
  {
    number: '02',
    text: 'Orçamento gratuito: proposta clara com o que está incluído, prazo e valor fechado.',
  },
  {
    number: '03',
    text: 'Envio do material (logo, fotos, serviços, horário, localização e WhatsApp).',
  },
  {
    number: '04',
    text: 'Criação, revisão com você acompanhando e site no ar pronto para divulgar.',
  },
];

const faqs = [
  {
    question: 'Já tenho Instagram, preciso de site?',
    answer:
      'Não é obrigatório, mas ajuda muito: o Instagram mostra o dia a dia, enquanto o cliente costuma pesquisar no Google antes de chamar e compara quem parece mais profissional. Um site próprio organiza serviços, preços de referência, localização e WhatsApp em um endereço só, sem depender do alcance de uma rede social.',
  },
  {
    question: 'Você atende só Divinópolis?',
    answer:
      'Sou de Divinópolis/MG e atendo empresas daqui e da região, mas o trabalho é online: atendo todo o Brasil pelo WhatsApp.',
  },
  {
    question: 'O que é necessário para montar um site?',
    answer:
      'Logo, fotos, serviços, horário, localização e WhatsApp. O que faltar a gente organiza junto antes de começar.',
  },
  {
    question: 'Site feito com IA presta?',
    answer:
      'Site genérico feito só com IA ou construtor automático costuma ter visual igual ao de todo mundo, texto genérico que não fala da empresa, estrutura que o Google não entende, endereço emprestado, ninguém pra ajustar quando quebra e zero estratégia pra gerar WhatsApp. IA é ferramenta; site profissional é o que aparece no Google, passa confiança e converte.',
  },
  {
    question: 'O domínio fica no meu nome?',
    answer:
      'Você pode usar um endereço gratuito (suaempresa.luccam.com.br) ou domínio próprio (suaempresa.com.br), registrado no seu nome. Eu te oriento na escolha.',
  },
  {
    question: 'E se eu precisar mudar algo depois?',
    answer:
      'Ajustes e evolução são combinados comigo conforme a necessidade, sem mensalidade obrigatória para manter o site no ar.',
  },
  {
    question: 'Qual o melhor criador de sites gratuito?',
    answer:
      'Ferramenta gratuita serve pra testar ideia, mas limita domínio, visual e Google; pra empresa, site profissional compensa: landing page a partir de R$ 297 sem mensalidade.',
  },
  {
    question: 'Como criar um site profissional para a minha empresa?',
    answer:
      'Você passa logo, fotos e o que vende; o criador monta tudo e você aprova antes de publicar. Orçamento gratuito.',
  },
  {
    question: 'Quanto custa contratar um criador de sites?',
    answer:
      'Landing page a partir de R$ 297, site a partir de R$ 645, loja a partir de R$ 1.200, valores de referência.',
  },
  {
    question: 'Site feito em ferramenta gratuita aparece no Google?',
    answer:
      'Depende de texto, velocidade, estrutura e Perfil da Empresa; site profissional nasce com essas bases, sem promessa de posição.',
  },
  {
    question: 'Em quanto tempo fica pronto?',
    answer:
      'Landing page em menos de 24 horas após o material; site e loja com prazo no orçamento.',
  },
  {
    question: 'Quanto custa criar um site profissional?',
    answer:
      'Na Luccam: landing page por R$ 297 sem mensalidade (entrega em menos de 24 horas), site profissional a partir de R$ 645, loja virtual a partir de R$ 1.200 e CRM ou automação sob consulta. Orçamento gratuito.',
  },
  {
    question: 'Quanto custa criar um site do zero?',
    answer:
      'Os valores de referência são: landing page R$ 297 sem mensalidade, site profissional a partir de R$ 645 e loja virtual a partir de R$ 1.200. O valor final é confirmado no orçamento gratuito antes de começar.',
  },
  {
    question: 'Quanto custa manter um site por mês?',
    answer:
      'A landing page de R$ 297 não tem mensalidade, com domínio, hospedagem e manutenção gratuita por 1 ano. O site profissional inicialmente não tem mensalidade; na loja virtual, a mensalidade depende do projeto.',
  },
  {
    question: 'É possível criar um site de graça?',
    answer:
      'É possível usar ferramentas gratuitas, mas elas limitam domínio próprio, visual e chances de aparecer bem no Google. Para empresa que quer passar confiança e receber contato no WhatsApp, o profissional compensa (landing page por R$ 297 sem mensalidade).',
  },
  {
    question: 'Site profissional ou só Instagram?',
    answer:
      'Os dois juntos funcionam melhor: o Instagram mostra o dia a dia da empresa, enquanto o site profissional é o endereço próprio que aparece quando o cliente pesquisa no Google, com serviços, preços de referência e botão de WhatsApp.',
  },
  {
    question: 'O que é um site institucional?',
    answer:
      'É a apresentação oficial da empresa na internet: quem ela é, o que faz, serviços, onde atende e como falar com ela — com endereço próprio, rápido no celular e preparado para ser encontrado no Google.',
  },
  {
    question: 'Quanto custa criar um site institucional?',
    answer:
      'Na Luccam: site institucional a partir de R$ 645 sem mensalidade inicial, landing page R$ 297 sem mensalidade (entrega em menos de 24 horas), loja virtual a partir de R$ 1.200 e CRM ou automação sob consulta. Orçamento gratuito, valor final antes de começar.',
  },
  {
    question: 'Qual a diferença entre site institucional e landing page?',
    answer:
      'O site institucional apresenta a empresa inteira, com páginas de serviços, fotos/portfólio, localização e contato (a partir de R$ 645). A landing page é uma página única focada em uma oferta ou serviço específico, levando direto ao WhatsApp (R$ 297 sem mensalidade).',
  },
  {
    question: 'Site institucional tem mensalidade?',
    answer:
      'Na Luccam, o site institucional parte de R$ 645 sem mensalidade inicial. A landing page de R$ 297 também não tem mensalidade (domínio, hospedagem e manutenção gratuita por 1 ano). Loja virtual, CRM e automação têm condições definidas no orçamento gratuito.',
  },
  {
    question: 'O que um site institucional precisa ter?',
    answer:
      'Apresentação da empresa, serviços, fotos/portfólio, localização, perguntas frequentes (FAQ), formulário e botão de WhatsApp visível no celular — tudo organizado em um endereço próprio, sem depender de rede social.',
  },
];

const WebsiteCreationPage = () => {
  usePageSeo({
    title: 'Criação de Sites Profissionais | Lucca Miranda',
    description:
      'Criação de sites profissionais para empresas a partir de R$ 645 e sem mensalidade. Divinópolis/MG e atendimento online para todo o Brasil.',
    ogTitle: 'Criação de Sites Profissionais | Lucca Miranda',
    ogDescription:
      'Site profissional para sua empresa ser encontrada no Google, passar confiança e receber pedidos de orçamento pelo WhatsApp.',
    canonicalPath: '/criacao-de-sites',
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
                <Globe size={15} aria-hidden="true" />
                A partir de R$ 645 · Sem mensalidade · Divinópolis e todo o Brasil
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Criação de sites profissionais para empresas
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Site sob medida para sua empresa ser encontrada no Google, passar confiança e
                receber pedidos de orçamento pelo WhatsApp. A partir de R$ 645, sem mensalidade.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={WHATSAPP_SITES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'sites_page_hero' })}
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

        <YouTubeFacade
          videoId="3CukVnr4X-M"
          title="Veja em vídeo como funciona a Criação de Sites Profissionais"
        />

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-5">
                <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  O que um site profissional faz pela sua empresa
                </h2>
                <ul className="space-y-3.5">
                  {highlights.map((item) => (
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
                    O que pode entrar no seu site
                  </h2>
                  <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                    Apresentação da empresa, serviços detalhados, galeria/portfólio, depoimentos de
                    clientes, localização e mapa, perguntas frequentes, formulário de orçamento e
                    botão de WhatsApp com mensagem pronta. O escopo é fechado na proposta, conforme
                    o que a sua empresa precisa — nem página faltando, nem recurso pago à toa.
                  </p>
                </div>

                <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-8 space-y-3">
                  <h2 className="text-[24px] md:text-[28px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                    Investimento
                  </h2>
                  <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                    Site profissional a partir de R$ 645, sem mensalidade. É um valor de referência:
                    o orçamento é gratuito e o valor final eu confirmo com você antes de começar,
                    com prazo fechado na proposta. Se uma página só resolve, a{' '}
                    <Link
                      to="/landing-page"
                      className="font-semibold text-[#123c69] dark:text-sky-400 underline"
                    >
                      landing page de R$ 297
                    </Link>{' '}
                    pode ser o começo certo.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3">
                <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                  O que é necessário para montar um site
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  Logo, fotos, serviços, horário, localização e WhatsApp. O que faltar a gente
                  organiza junto — sem travar o projeto.
                </p>
              </div>

              <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3">
                <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                  Site feito com IA presta?
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  Site genérico feito só com IA ou construtor automático entrega visual igual ao de
                  todo mundo, texto que não fala da sua empresa, estrutura que o Google não entende,
                  endereço emprestado, ninguém pra ajustar quando quebra e zero estratégia pra gerar
                  WhatsApp. IA é ferramenta; site profissional é o que aparece no Google, passa
                  confiança e converte.
                </p>
              </div>

              <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 space-y-3">
                <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                  Já tenho Instagram, preciso de site?
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  Não é obrigatório, mas ajuda muito: o Instagram mostra o dia a dia, enquanto o
                  cliente costuma pesquisar no Google antes de chamar e compara quem parece mais
                  profissional. Um site próprio organiza serviços, preços de referência, localização
                  e WhatsApp em um endereço só, sem depender do alcance de uma rede social.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#eef3f7] dark:bg-slate-950">
          <div className="container-page">
            <div className="max-w-3xl mb-10">
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                Como funciona a criação do site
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

        <section className="section-padding bg-white dark:bg-slate-900/40 border-t border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4">
              <h2 className="text-2xl md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                Criador de sites profissional em 2027: feito pra você, sem você virar programador
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200">
                Quem pesquisa 'criador de sites' geralmente quer um site no ar sem dor de cabeça.
                As ferramentas gratuitas resolvem o básico, mas o dono da empresa gasta horas
                montando, o site fica parecido com o de todo mundo e nem sempre aparece no Google.
                Em 2027, o cliente pesquisa, compara e decide a qualquer hora — inclusive de
                madrugada — e chama quem encontra com informação clara. Com um criador de sites
                profissional, a empresa recebe a página pronta, rápida no celular, com botão de
                WhatsApp, textos pensados pra busca do Google e visual que passa confiança. Landing
                page a partir de R$ 297 sem mensalidade (entrega em menos de 24 horas), site a
                partir de R$ 645, loja virtual a partir de R$ 1.200. Orçamento gratuito pelo
                WhatsApp.
              </p>
            </div>

            <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4 mt-6">
              <h2 className="text-2xl md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                Criação de sites profissionais em 2027
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200">
                Criação de sites profissionais em 2027 é para empresa que quer ser encontrada no
                Google, passar confiança e receber contato pelo WhatsApp — de todos os tipos e
                tamanhos, em Divinópolis, na região e online. O cliente pesquisa antes de chamar:
                compara preço, serviço e avaliação, e chama quem encontra com informação clara, a
                qualquer hora. Na Luccam: landing page R$ 297 sem mensalidade (menos de 24 horas),
                site a partir de R$ 645, loja virtual a partir de R$ 1.200, CRM e automação sob
                consulta. Orçamento gratuito, valor final antes de começar.
              </p>
            </div>

            <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4 mt-6">
              <h2 className="text-2xl md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                Site institucional em 2027: o endereço oficial da sua empresa no Google
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200">
                O site institucional é a apresentação oficial da empresa na internet: quem ela é, o
                que faz, serviços, onde atende e como falar com ela — endereço próprio, rápido no
                celular e fácil de encontrar no Google. Em 2027, é esse endereço que o cliente
                confere antes de chamar no WhatsApp. Reúne apresentação, serviços, fotos/portfólio,
                localização, FAQ, formulário e botão de WhatsApp, sem depender de rede social, para
                empresas de todos os tipos e tamanhos. Na Luccam: site institucional a partir de R$
                645 sem mensalidade, landing page R$ 297 sem mensalidade (menos de 24 horas), loja
                virtual a partir de R$ 1.200, CRM/automação sob consulta. Orçamento gratuito, valor
                final antes de começar.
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
                  Dúvidas comuns antes de pedir o seu orçamento.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`sites-faq-${idx}`}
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
                  Vamos tirar seu site do papel?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Me conte o que sua empresa faz e o que precisa mostrar. O orçamento é gratuito e
                  sem compromisso.
                </p>
              </div>
              <a
                href={WHATSAPP_SITES_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'sites_page_bottom' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Pedir orçamento no WhatsApp
              </a>
            </div>

            <div className="pt-4 border-t border-[#d0d5dd]/70 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#123c69] dark:text-sky-400">
              <span className="text-[#475467] dark:text-slate-400">Veja também:</span>
              <Link to="/landing-page" className="inline-flex items-center gap-1 hover:underline">
                Landing page por R$ 297 <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/loja-virtual" className="inline-flex items-center gap-1 hover:underline">
                Loja virtual <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/quanto-custa-criar-um-site"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Quanto custa criar um site? <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/criacao-de-sites-divinopolis"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Sites em Divinópolis <ArrowRight size={14} aria-hidden="true" />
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

export default WebsiteCreationPage;
