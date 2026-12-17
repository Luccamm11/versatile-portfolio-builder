import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Layers, MessageCircle, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { usePageSeo } from '@/hooks/use-page-seo';
import { searchNiches } from '@/data/niches';
import { getWhatsAppUrl, trackEvent } from '@/lib/whatsapp';

const NichesHubPage = () => {
  const [query, setQuery] = useState('');
  const filteredNiches = searchNiches(query);

  usePageSeo({
    title: 'Seu Nicho, Seu Site | Lucca Miranda',
    description:
      'Escolha seu ramo e veja o que entraria no seu site, nas opções e nos extras que agregam pro seu negócio: restaurantes, barbearias, clínicas, advogados e lojas.',
    ogTitle: 'Seu Nicho, Seu Site | Lucca Miranda',
    ogDescription:
      'Escolha seu ramo e veja modelos do que entraria no seu site, CRM e automação sob medida.',
    canonicalPath: '/seu-nicho-seu-site',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const notFoundWhatsappUrl = getWhatsAppUrl(
    `Olá, Lucca! Procurei "${query.trim() || 'meu ramo'}" em Seu nicho, seu site e meu nicho não está na lista. Pode me explicar como ficaria um site para o meu negócio?`
  );

  return (
    <div className="min-h-screen bg-[#f7f8fa] dark:bg-slate-950">
      <Navbar />
      <main>
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-[#f7f8fa] dark:bg-slate-950">
          <div className="container-page">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123c69] dark:text-sky-400 hover:underline mb-6"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para a página inicial
            </Link>

            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-sm font-semibold">
                <Layers size={15} aria-hidden="true" />
                Modelos por segmento · Site, CRM e automação
              </div>

              <h1 className="text-[34px] leading-[1.12] md:text-[48px] font-extrabold text-[#101828] dark:text-white tracking-tight">
                Seu nicho, seu site
              </h1>

              <p className="text-[17px] md:text-[18px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Escolha seu ramo e veja o que entraria no seu site, nas opções e nos extras que
                agregam pro seu negócio.
              </p>

              <div className="pt-2">
                <label htmlFor="niche-search" className="sr-only">
                  Pesquisar nicho ou ramo de atuação
                </label>
                <div className="relative max-w-xl">
                  <Search
                    size={18}
                    aria-hidden="true"
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#475467] dark:text-slate-400 pointer-events-none"
                  />
                  <input
                    id="niche-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Pesquise seu ramo (ex.: barbearia, restaurante, clínica, advogado, loja)..."
                    className="w-full min-h-[50px] pl-11 pr-4 rounded-[14px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-700 text-[#101828] dark:text-white placeholder:text-[#475467]/75 dark:placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#123c69] dark:focus:ring-sky-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white dark:bg-slate-900/40 border-t border-[#d0d5dd]/70 dark:border-slate-800">
          <div className="container-page">
            {filteredNiches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNiches.map((niche) => (
                  <article
                    key={niche.slug}
                    className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-7 flex flex-col justify-between gap-6 shadow-sm"
                  >
                    <div className="space-y-3">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#eef3f7] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 border border-[#d0d5dd]/70 dark:border-slate-800">
                        Modelo por segmento
                      </span>
                      <h2 className="text-2xl font-bold text-[#101828] dark:text-white">
                        {niche.name}
                      </h2>
                      <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                        {niche.shortDescription}
                      </p>
                    </div>

                    <Link
                      to={`/seu-nicho-seu-site/${niche.slug}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[14px] bg-[#123c69] hover:bg-[#0f2f56] text-white font-semibold text-sm transition-colors w-full"
                    >
                      Ver meu nicho
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-8 max-w-2xl mx-auto text-center flex flex-col items-center space-y-4">
                <h2 className="text-2xl font-bold text-[#101828] dark:text-white">
                  {query.trim()
                    ? `Nenhum nicho encontrado para "${query.trim()}"`
                    : 'Não encontrou seu ramo listado?'}
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                  Eu crio sites, landing pages, lojas virtuais, CRM e automações para empresas de
                  todos os tipos e tamanhos. Me conte o seu segmento no WhatsApp e eu mostro como
                  ficaria o projeto para o seu caso.
                </p>
                <a
                  href={notFoundWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { location: 'niches_search_not_found' })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Meu nicho não está aqui
                </a>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NichesHubPage;
