import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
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

const LandingPage = () => {
  usePageSeo({
    title: 'Landing Page Profissional por R$ 297 | Lucca Miranda',
    description:
      'Landing page profissional por R$ 297, pagamento único e sem mensalidade. Pronta em menos de 24h, com botão de WhatsApp e estrutura para aparecer no Google.',
    ogTitle: 'Landing Page Profissional por R$ 297 | Lucca Miranda',
    ogDescription:
      'Sua empresa no Google com página profissional, sem mensalidade e manutenção gratuita por 1 ano.',
    canonicalPath: '/landing-page',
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
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
                <Clock size={15} aria-hidden="true" />
                Pagamento único · Sem mensalidade · Pronta em menos de 24h
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Landing page profissional por R$ 297
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Sua empresa no Google, com página profissional, botão direto de WhatsApp e sem
                mensalidade. Pronta em menos de 24 horas.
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

        <section className="section-padding bg-white dark:bg-slate-900/40 border-y border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page space-y-12">
            <div className="max-w-3xl">
              <h2 className="text-[28px] md:text-[36px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
                Para quem é
              </h2>
              <p className="text-[16.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Para empresas de todos os tipos e tamanhos que hoje só têm Instagram e WhatsApp e
                querem uma página própria para aparecer quando o cliente procura o serviço no Google:
                clínicas, barbearias, restaurantes, lojas, prestadores de serviço e profissionais
                liberais, de Divinópolis e região ou de qualquer lugar do Brasil.
              </p>
            </div>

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
                      className="text-[#16a34a] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#eef3f7] dark:bg-slate-950">
          <div className="container-page">
            <div className="max-w-3xl mb-10">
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
                  <AccordionItem
                    value="lp-faq-0"
                    className="border-[#d0d5dd]/70 dark:border-slate-800"
                  >
                    <AccordionTrigger className="text-left text-base md:text-[17px] font-semibold text-[#101828] dark:text-white hover:no-underline py-5">
                      Tem mensalidade escondida?
                    </AccordionTrigger>
                    <AccordionContent className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300 pb-5">
                      Não. Pagamento único de R$ 297, domínio e hospedagem por minha conta e
                      manutenção gratuita por 1 ano. Depois disso, nenhuma mensalidade obrigatória.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="lp-faq-1"
                    className="border-[#d0d5dd]/70 dark:border-slate-800"
                  >
                    <AccordionTrigger className="text-left text-base md:text-[17px] font-semibold text-[#101828] dark:text-white hover:no-underline py-5">
                      O que não está incluído?
                    </AccordionTrigger>
                    <AccordionContent className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300 pb-5">
                      Loja virtual, várias páginas, agendamento online, logo do zero e produção de
                      fotos. Tudo isso pode ser feito à parte, com orçamento combinado antes.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="lp-faq-2"
                    className="border-[#d0d5dd]/70 dark:border-slate-800"
                  >
                    <AccordionTrigger className="text-left text-base md:text-[17px] font-semibold text-[#101828] dark:text-white hover:no-underline py-5">
                      Você garante que vou aparecer em primeiro no Google?
                    </AccordionTrigger>
                    <AccordionContent className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300 pb-5">
                      Não prometo posição — ninguém honesto promete. A página é estruturada para
                      ser encontrada e passar confiança; o resultado também depende das suas
                      avaliações e da divulgação da empresa.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="lp-faq-3"
                    className="border-[#d0d5dd]/70 dark:border-slate-800 border-b-0"
                  >
                    <AccordionTrigger className="text-left text-base md:text-[17px] font-semibold text-[#101828] dark:text-white hover:no-underline py-5">
                      Preciso de mais que uma página. E aí?
                    </AccordionTrigger>
                    <AccordionContent className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300 pb-5">
                      Aí o caminho é o{' '}
                      <Link
                        to="/criacao-de-sites"
                        className="font-semibold text-[#123c69] dark:text-sky-400 underline"
                      >
                        site profissional, a partir de R$ 645
                      </Link>
                      , ou a{' '}
                      <Link
                        to="/loja-virtual"
                        className="font-semibold text-[#123c69] dark:text-sky-400 underline"
                      >
                        loja virtual, a partir de R$ 1.200
                      </Link>
                      .
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>

            <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl font-bold text-[#101828] dark:text-white">
                  Quero minha página por R$ 297
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Orçamento gratuito e valor final confirmado antes de começar. Envie uma mensagem
                  no WhatsApp e tire seu projeto do papel em menos de 24 horas.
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
              <Link to="/criacao-de-sites" className="inline-flex items-center gap-1 hover:underline">
                Criação de sites profissionais <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/loja-virtual" className="inline-flex items-center gap-1 hover:underline">
                Loja virtual <ArrowRight size={14} aria-hidden="true" />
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
