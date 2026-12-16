import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { NICHES } from '@/data/niches';

const NichesSection = () => {
  return (
    <section
      id="nichos"
      className="section-padding bg-white dark:bg-slate-950 border-t border-[#d0d5dd]/70 dark:border-slate-800 transition-colors"
    >
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 text-[#123c69] dark:text-sky-300 text-xs font-semibold mb-4">
              <Layers size={14} aria-hidden="true" />
              Modelos por segmento
            </div>
            <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-3">
              Seu nicho, seu site
            </h2>
            <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
              Escolha seu ramo e veja o que entraria no seu site, no CRM e na automação do seu
              negócio.
            </p>
          </div>

          <Link
            to="/seu-nicho-seu-site"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[14px] border border-[#d0d5dd] dark:border-slate-700 bg-[#f7f8fa] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 hover:bg-[#eef3f7] dark:hover:bg-slate-800 font-semibold text-sm transition-colors shrink-0 self-start md:self-auto"
          >
            Ver todos os nichos ({NICHES.length})
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {NICHES.slice(0, 6).map((niche) => (
            <article
              key={niche.slug}
              className="rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-6 flex flex-col justify-between gap-5 shadow-sm"
            >
              <div className="space-y-2.5">
                <h3 className="text-xl font-bold text-[#101828] dark:text-white">{niche.name}</h3>
                <p className="text-[15px] leading-[1.6] text-[#475467] dark:text-slate-300">
                  {niche.shortDescription}
                </p>
              </div>

              <Link
                to={`/seu-nicho-seu-site/${niche.slug}`}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[14px] bg-[#123c69] hover:bg-[#0f2f56] text-white font-semibold text-sm transition-colors w-full"
              >
                Ver meu nicho
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NichesSection;
