import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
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

const WHATSAPP_LOJA_URL =
  'https://wa.me/5537998246294?text=Ol%C3%A1%2C%20Lucca!%20Quero%20uma%20loja%20virtual%20para%20minha%20empresa.%20Pode%20me%20explicar%20como%20funciona%3F';

const faqs = [
  {
    question: 'Preciso ter muitos produtos para começar?',
    answer: 'Não. Dá para começar com os produtos principais e crescer o catálogo depois.',
  },
  {
    question: 'Você cadastra os produtos?',
    answer:
      'O cadastro inicial entra conforme a proposta, a partir do material que você envia (fotos, nomes e preços). Eu te ensino a operar a loja no dia a dia.',
  },
  {
    question: 'A loja aparece no Google?',
    answer:
      'A estrutura é preparada para buscas, com título e descrição por página. Posição no Google ninguém garante; ela cresce com catálogo, avaliações e divulgação.',
  },
];

const EcommercePage = () => {
  usePageSeo({
    title: 'Loja Virtual para Empresas a partir de R$ 1.200 | Lucca Miranda',
    description:
      'Criação de loja virtual para sua empresa vender online com catálogo organizado, pagamento e contato pelo WhatsApp. A partir de R$ 1.200, orçamento gratuito.',
    ogTitle: 'Loja Virtual para Empresas a partir de R$ 1.200 | Lucca Miranda',
    ogDescription: 'Loja virtual profissional para vender online sem depender só do Instagram.',
    canonicalPath: '/loja-virtual',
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
                <ShoppingBag size={15} aria-hidden="true" />
                A partir de R$ 1.200 · Catálogo, pagamento online e WhatsApp
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Loja virtual para sua empresa vender online
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Catálogo organizado, pagamento online e contato pelo WhatsApp, sem depender só do
                Instagram. A partir de R$ 1.200.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={WHATSAPP_LOJA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'loja_page_hero' })}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir orçamento de loja virtual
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
          <div className="container-page grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3">
              <h2 className="text-xl font-bold text-[#101828] dark:text-white">Para quem é</h2>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Para empresas que querem vender pela internet com vitrine própria: o cliente encontra
                o produto no Google ou pelo link que você divulga, vê foto, preço e descrição, e
                compra ou chama no WhatsApp sem você precisar responder tudo na mão.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 space-y-3">
              <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                O que pode entrar na sua loja
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Catálogo com categorias, página de produto, carrinho, pagamento online (Pix e
                cartão), cálculo de entrega ou retirada, botão de WhatsApp e painel para você
                acompanhar pedidos. O escopo exato é fechado na proposta, conforme o tamanho da loja.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 space-y-3">
              <h2 className="text-xl font-bold text-[#101828] dark:text-white">Investimento</h2>
              <p className="text-[15.5px] leading-[1.7] text-[#475467] dark:text-slate-300">
                Loja virtual a partir de R$ 1.200, com mensalidade conforme o projeto (plataforma e
                suporte). Valor de referência: orçamento gratuito e valor final confirmado antes de
                começar. Se hoje você vende só pela conversa, um{' '}
                <Link
                  to="/criacao-de-sites"
                  className="font-semibold text-[#123c69] dark:text-sky-400 underline"
                >
                  site profissional
                </Link>{' '}
                ou{' '}
                <Link
                  to="/landing-page"
                  className="font-semibold text-[#123c69] dark:text-sky-400 underline"
                >
                  landing page
                </Link>{' '}
                pode ser o primeiro passo.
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
                  Dúvidas comuns sobre como funciona a loja virtual.
                </p>
              </div>

              <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem
                      key={faq.question}
                      value={`loja-faq-${idx}`}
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
                  Quero vender online
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Orçamento gratuito e escopo fechado conforme o tamanho do seu catálogo. Fale
                  comigo pelo WhatsApp.
                </p>
              </div>
              <a
                href={WHATSAPP_LOJA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'loja_page_bottom' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Quero vender online
              </a>
            </div>

            <div className="pt-4 border-t border-[#d0d5dd]/70 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#123c69] dark:text-sky-400">
              <span className="text-[#475467] dark:text-slate-400">Veja também:</span>
              <Link to="/criacao-de-sites" className="inline-flex items-center gap-1 hover:underline">
                Criação de sites profissionais <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/landing-page" className="inline-flex items-center gap-1 hover:underline">
                Landing page por R$ 297 <ArrowRight size={14} aria-hidden="true" />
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

export default EcommercePage;
