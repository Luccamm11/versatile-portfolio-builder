import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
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

const WHATSAPP_LANDING_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20a%20landing%20page%20de%20R%24%20297.%20Pode%20me%20explicar%20como%20funciona%3F';

const includedItems = [
  'Página única profissional, com as cores e o logo da sua empresa',
  'Apresentação clara da empresa e do serviço principal',
  'Botão de WhatsApp visível, para o cliente chamar em um toque',
  'Localização, horário de funcionamento e contato',
  'Estrutura preparada para aparecer no Google (título, descrição e organização)',
  'Layout pensado para o celular, onde o cliente procura',
  'Textos curtos organizados por mim a partir das informações que você passa',
  'Domínio e hospedagem por minha conta — sem mensalidade para você',
  'Manutenção gratuita garantida por 1 ano: ajustes de texto, foto, horário, telefone e correções na página existente',
];

const steps = [
  {
    number: '01',
    text: 'Você chama no WhatsApp e me conta do seu negócio.',
  },
  {
    number: '02',
    text: 'Orçamento gratuito: confirmo o valor final antes de começar.',
  },
  {
    number: '03',
    text: 'Aprovou e enviou o material (logo, fotos e informações), o relógio anda: página pronta em menos de 24 horas.',
  },
  {
    number: '04',
    text: 'Você revisa no ar. Ajustes entram na manutenção gratuita de 1 ano.',
  },
];

const exampleElements = [
  'Chamada clara do que a empresa faz, logo na primeira tela',
  'Botão de WhatsApp visível, com mensagem já pronta pro cliente só enviar',
  'Serviços e preços (quando fizer sentido mostrar)',
  'Fotos reais do trabalho, do espaço ou dos produtos',
  'Horário de funcionamento e localização, com link pro mapa',
  'Perguntas frequentes que o cliente sempre faz antes de chamar',
];

const faqs = [
  {
    question: 'O que é uma landing page?',
    answer:
      'Página única para uma oferta, sem menu distraindo, levando direto ao contato.',
  },
  {
    question: 'Qual a diferença entre landing page e site?',
    answer:
      'Site apresenta a empresa completa; landing page foca numa oferta e num botão.',
  },
  {
    question: 'Qual o preço de uma landing page?',
    answer:
      'R$ 297, pagamento único, sem mensalidade, domínio/hospedagem por conta do Lucca, manutenção gratuita por 1 ano.',
  },
  {
    question: 'O que colocar numa landing page para ela converter?',
    answer:
      'Oferta clara, preço visível, prova real, dúvidas respondidas e WhatsApp visível no celular.',
  },
  {
    question: 'Em quanto tempo fica pronta?',
    answer:
      'Menos de 24 horas após logo, fotos e informações.',
  },
  {
    question: 'Quanto custa uma landing page?',
    answer:
      'Aqui, R$ 297 em pagamento único, sem mensalidade, com domínio e hospedagem por minha conta e manutenção gratuita por 1 ano.',
  },
  {
    question: 'Preciso já ter logo e fotos?',
    answer:
      'Se você já tem, adianta. Se não tem, a gente organiza os textos curtos juntos; logo do zero e produção de fotos são combinados à parte, antes de começar.',
  },
  {
    question: 'A landing page aparece no Google?',
    answer:
      'Ela é construída pronta pra aparecer nas buscas da sua cidade e serviço, com título, descrição e estrutura corretos. Ninguém pode prometer posição no Google — o que dá pra garantir é a página bem feita e o Perfil da Empresa organizado.',
  },
];

const LandingPage = () => {
  usePageSeo({
    title: 'Landing Page Profissional por R$ 297 | Lucca Miranda',
    description:
      'O que é landing page, exemplos do que entra nela e quanto custa: R$ 297, pagamento único, sem mensalidade, pronta em menos de 24h após aprovação.',
    ogTitle: 'Landing Page Profissional por R$ 297 | Lucca Miranda',
    ogDescription:
      'O que é uma landing page, exemplos e quanto custa: R$ 297, pagamento único, sem mensalidade e manutenção gratuita por 1 ano.',
    canonicalPath: '/landing-page',
  });

  useEffect(() => {
    window.scrollTo(0, 0);

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema-landing';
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
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
                <Clock size={15} aria-hidden="true" />
                Pagamento único · Sem mensalidade · Pronta em menos de 24h
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Landing page profissional por R$ 297
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Sua landing page profissional por R$ 297, em pagamento único e sem mensalidade, com
                botão direto de WhatsApp e pronta em menos de 24 horas após a aprovação e o envio do
                material.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={WHATSAPP_LANDING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'landing_page_hero' })}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir minha landing page no WhatsApp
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
          videoId="BfEwoldYC_s"
          title="Veja em vídeo como funciona a Landing Page Profissional por R$ 297"
        />

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-12">
            <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-9">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#15803d] dark:text-green-400 mb-3">
                <ShieldCheck size={18} aria-hidden="true" />
                Tudo incluso no valor de R$ 297
              </div>
              <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white mb-6">
                O que está incluído nos R$ 297
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {includedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15.5px] leading-[1.55] text-[#101828] dark:text-slate-200"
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-4">
                <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  O que é uma landing page?
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  Uma landing page é uma página única, feita pra um objetivo só: apresentar sua
                  empresa ou uma oferta e fazer o visitante chamar no WhatsApp. Diferente de um site
                  completo, ela não tem menu cheio de páginas — tem o essencial bem organizado: o
                  que você faz, fotos do trabalho, serviços, horário, localização e o botão de
                  contato sempre à mão. É a página que você manda no Instagram, no anúncio e no
                  Google pra pessoa entender rápido e chamar.
                </p>
              </div>

              <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-8 space-y-4">
                <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  Landing page ou site completo: qual é o seu caso?
                </h2>
                <ul className="space-y-3 text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                  <li>
                    <strong className="text-[#101828] dark:text-white">Landing page:</strong> você
                    quer divulgar a empresa ou uma oferta e receber pedidos pelo WhatsApp, com página
                    pronta rápido e pagamento único.
                  </li>
                  <li>
                    <strong className="text-[#101828] dark:text-white">Site profissional:</strong>{' '}
                    você quer apresentar a empresa inteira, com várias páginas de serviços, projetos
                    e conteúdo pra aparecer em mais buscas no Google.
                  </li>
                  <li>
                    <strong className="text-[#101828] dark:text-white">Na dúvida:</strong> chama no
                    WhatsApp — o orçamento é gratuito e eu te digo qual faz sentido pro seu caso, sem
                    empurrar o mais caro.
                  </li>
                </ul>
                <div className="pt-1">
                  <Link
                    to="/criacao-de-sites"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline"
                  >
                    Ver site profissional
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#eef3f7] dark:bg-slate-950">
          <div className="container-page space-y-12">
            <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-9 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  Exemplos do que entra numa landing page profissional
                </h2>
                <Link
                  to="/#portfolio"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline shrink-0"
                >
                  Ver projetos reais no ar
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exampleElements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15.5px] leading-[1.55] text-[#101828] dark:text-slate-200"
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-3">
                <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  Pra quem serve
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  Serve pra empresas de todos os tipos e tamanhos que recebem cliente pelo WhatsApp:
                  advogados, dentistas e clínicas, barbearias, lojas, restaurantes, prestadores de
                  serviço e quem anuncia no Instagram ou no Google e precisa de uma página que
                  converta o clique em conversa. Atendimento online pra Divinópolis, região e todo o
                  Brasil.
                </p>
              </div>

              <div className="rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-7 md:p-8 space-y-4">
                <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                  Quanto custa uma landing page?
                </h2>
                <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                  Aqui, R$ 297 em pagamento único, sem mensalidade: domínio e hospedagem por minha
                  conta, manutenção gratuita por 1 ano (ajustes de texto, foto e horário) e entrega
                  em menos de 24 horas após a aprovação e o envio do material. Página gratuita de
                  construtor online costuma vir com endereço emprestado e pouca chance de aparecer
                  no Google — pra empresa, o custo de não ser encontrada sai mais caro.
                </p>
                <div className="pt-1">
                  <Link
                    to="/quanto-custa-criar-um-site"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline"
                  >
                    Ver todos os preços
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <div className="max-w-3xl mb-8">
                <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white">
                  Como funciona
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
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-t border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            <div className="max-w-4xl rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 space-y-4">
              <h2 className="text-2xl md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
                Landing page em 2027: a página feita para o cliente chamar no WhatsApp
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#344054] dark:text-slate-200">
                Landing page é uma página única, feita para uma oferta só: quem chega nela entende
                o que a empresa vende, quanto custa a partir de quanto, por que confiar e chama no
                WhatsApp sem procurar botão. Em 2027, com o cliente pesquisando e comparando pelo
                celular a qualquer hora, a landing page profissional precisa carregar rápido, dizer
                o preço ou a faixa de preço com clareza, mostrar prova real (projetos, fotos,
                avaliações quando existem) e ter um único caminho de contato. É diferente de um
                site completo: o site apresenta a empresa inteira; a landing page fecha um pedido
                específico — orçamento, agendamento ou venda. O Lucca Miranda cria landing pages
                para empresas de todos os tipos e tamanhos, em Divinópolis, na região e online para
                todas as cidades, com entrega em menos de 24 horas na oferta de entrada.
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
                  Tire suas dúvidas sobre a landing page de R$ 297.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`lp-faq-${idx}`}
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
                  Quer sua landing page no ar?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Chama no WhatsApp e pede o orçamento gratuito.
                </p>
              </div>
              <a
                href={WHATSAPP_LANDING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'landing_page_bottom' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Quero minha página por R$ 297
              </a>
            </div>

            <div className="pt-4 border-t border-[#d0d5dd]/70 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#123c69] dark:text-sky-400">
              <span className="text-[#475467] dark:text-slate-400">Veja também:</span>
              <Link
                to="/landing-page-para-advogados"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Landing page para advogados <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/criacao-de-sites" className="inline-flex items-center gap-1 hover:underline">
                Criação de sites profissionais <ArrowRight size={14} aria-hidden="true" />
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

export default LandingPage;
