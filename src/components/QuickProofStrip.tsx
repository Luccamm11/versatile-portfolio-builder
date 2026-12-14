import { Briefcase, MessageCircle, MonitorSmartphone, UserCheck } from 'lucide-react';

const items = [
  {
    icon: Briefcase,
    text: 'Projetos sob medida para qualquer tipo de negócio',
  },
  {
    icon: UserCheck,
    text: 'Atendimento direto, sem intermediários',
  },
  {
    icon: MonitorSmartphone,
    text: 'Experiência fluida no computador, tablet e celular',
  },
  {
    icon: MessageCircle,
    text: 'Contato facilitado pelo WhatsApp',
  },
];

const QuickProofStrip = () => {
  return (
    <section
      aria-label="Resumo do atendimento"
      className="py-5 bg-white dark:bg-slate-900 border-y border-[#d0d5dd]/70 dark:border-slate-800"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.text} className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-[#eef3f7] dark:bg-slate-800 text-[#123c69] dark:text-sky-400 flex items-center justify-center shrink-0">
                <item.icon size={18} aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-[#101828] dark:text-slate-200 leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickProofStrip;
