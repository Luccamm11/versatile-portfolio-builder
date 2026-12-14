import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin, MessageCircle, Search, Smartphone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { usePageSeo } from '@/hooks/use-page-seo';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const benefits = [
  {
    icon: Search,
    title: 'Presença forte nas buscas locais',
    description:
      'Estrutura organizada para o Google entender sua empresa, seus serviços e sua atuação em Divinópolis e região.',
  },
  {
    icon: Smartphone,
    title: 'Funcionamento em todas as plataformas',
    description:
      'Páginas rápidas e legíveis no computador, tablet e celular — essenciais para quem chega pelo Instagram ou por anúncios.',
  },
  {
    icon: MessageCircle,
    title: 'Atendimento direto pelo WhatsApp',
    description:
      'Botões estratégicos com mensagem pronta para transformar visitantes em pedidos de orçamento.',
  },
];

const LocalDivinopolisPage = () => {
  usePageSeo({
    title: 'Criação de Sites em Divinópolis, MG | Lucca Miranda',
    description:
      'Criação de sites profissionais, landing pages e lojas virtuais em Divinópolis, MG. Sites rápidos para aparecer no Google, apoiar anúncios e gerar contatos no WhatsApp.',
    canonicalPath: '/criacao-de-sites-divinopolis',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappHref = getWhatsAppUrl(
    'Oi, Lucca! Sou de Divinópolis/região e quero saber mais sobre a criação de um site para minha empresa.'
  );

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="pt-28 pb-16 md:pt-36 md:pb-24">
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
                <MapPin size={15} aria-hidden="true" />
                Divinópolis, MG e atendimento online para todo o Brasil
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Criação de sites profissionais em Divinópolis, MG para sua empresa ser encontrada.
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Desenvolvo sites institucionais, landing pages para anúncios e lojas virtuais com
                sistema de gestão (CRM) para empresas de Divinópolis e de todo o Brasil — com
                hospedagem incluída e atendimento direto comigo.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'divinopolis_page_hero' })}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base shadow-sm transition-colors"
                >
                  <MessageCircle size={20} aria-hidden="true" />
                  Pedir orçamento no WhatsApp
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
          <div className="container-page">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {benefits.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-6 space-y-3"
                >
                  <div className="h-11 w-11 rounded-xl bg-white dark:bg-slate-900 border border-[#d0d5dd]/70 dark:border-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center">
                    <item.icon size={21} aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-bold text-[#101828] dark:text-white">{item.title}</h2>
                  <p className="text-[15px] leading-[1.6] text-[#475467] dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#16a34a]">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Hospedagem incluída e domínio flexível
                </div>
                <h2 className="text-xl font-bold text-[#101828] dark:text-white">
                  Quer colocar sua empresa de Divinópolis no ar com um site profissional?
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-slate-300">
                  Escolha entre subdomínio gratuito (suaempresa.luccam.com.br) ou domínio próprio
                  (.com.br). Converse comigo e receba uma proposta clara.
                </p>
              </div>
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'divinopolis_page_cta' })}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-base transition-colors shrink-0 w-full md:w-auto"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LocalDivinopolisPage;
