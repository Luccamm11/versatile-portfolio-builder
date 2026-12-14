import { Instagram, SearchX, Megaphone, ShieldAlert } from 'lucide-react';

const pains = [
  {
    icon: Instagram,
    title: 'Só Instagram',
    description:
      'Seu perfil ajuda, mas não organiza serviços, endereço, dúvidas e orçamento em um só lugar.',
  },
  {
    icon: SearchX,
    title: 'Difícil de encontrar',
    description:
      'Sem uma página preparada para busca, seu negócio perde quem já está procurando no Google.',
  },
  {
    icon: Megaphone,
    title: 'Anúncios sem página forte',
    description:
      'Quem já investe em Meta Ads ou Google Ads perde contatos quando manda o clique para um perfil solto ou sem clareza.',
  },
  {
    icon: ShieldAlert,
    title: 'Pouca confiança',
    description:
      'Um visual amador ou informações espalhadas fazem o cliente hesitar, mesmo quando seu trabalho é bom.',
  },
];

const PainPoints = () => {
  return (
    <section className="section-padding bg-[#eef3f7] dark:bg-slate-900/60 transition-colors">
      <div className="container-page">
        <div className="max-w-3xl mb-12">
          <h2 className="text-[30px] md:text-[38px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
            Seu cliente está procurando. Ele encontra você ou o concorrente?
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
            Muita gente conhece sua empresa pelo Instagram, por anúncios ou por indicação, mas
            pesquisa no Google antes de chamar. Se encontra só um perfil incompleto ou nenhum site,
            a confiança cai — e o pedido vai para quem parece mais profissional.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pains.map((pain) => (
            <div
              key={pain.title}
              className="rounded-[20px] bg-white dark:bg-slate-950 border border-[#d0d5dd]/80 dark:border-slate-800 p-6 flex flex-col gap-3 shadow-sm"
            >
              <div className="h-10 w-10 rounded-xl bg-[#eef3f7] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 flex items-center justify-center">
                <pain.icon size={20} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#101828] dark:text-white">{pain.title}</h3>
              <p className="text-[15px] leading-[1.6] text-[#475467] dark:text-slate-400">
                {pain.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[20px] bg-white dark:bg-slate-950 border border-[#123c69]/20 dark:border-slate-800 px-6 py-5">
          <p className="text-base md:text-lg font-semibold text-[#123c69] dark:text-sky-300">
            Um site profissional resolve isso em um endereço só: claro, funciona em todas as telas e ajuda seus anúncios no Meta Ads e Google a gerarem mais contatos.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
