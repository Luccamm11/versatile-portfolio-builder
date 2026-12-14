import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Quanto custa um site?',
    answer:
      'O investimento depende do tamanho do site, das páginas e dos recursos. Depois de entender seu negócio, eu te passo uma proposta clara com o que está incluído, prazo e condições — sem compromisso.',
  },
  {
    question: 'Quanto tempo leva?',
    answer:
      'Depende do tipo de site e da rapidez no envio de textos e fotos. Na proposta, eu informo o prazo estimado e o que preciso de você para cumprir esse prazo.',
  },
  {
    question: 'Preciso já ter textos e fotos?',
    answer:
      'Não precisa ter tudo pronto. Eu te ajudo a organizar o essencial: serviços, diferenciais, fotos, localização e formas de contato. Se faltar algo, indicamos o caminho mais simples para completar.',
  },
  {
    question: 'O site aparece no Google?',
    answer:
      'Eu entrego a estrutura preparada para o Google entender seu negócio, seus serviços e sua região. Aparecer nas buscas também depende de concorrência, avaliações, conteúdo e tempo de indexação, então não prometo posição garantida.',
  },
  {
    question: 'Você faz site para o meu tipo de negócio?',
    answer:
      'Sim. Faço sites para todos os tipos de negócios e segmentos — de profissionais autônomos e comércios a empresas de serviços, indústrias e operações digitais. Me conte o objetivo e eu indico o melhor formato para o seu caso.',
  },
  {
    question: 'Posso pedir alterações depois?',
    answer:
      'Sim. A proposta define as revisões durante a criação e como funcionam ajustes depois da publicação. Também posso oferecer manutenção para atualizações recorrentes.',
  },
  {
    question: 'Domínio e hospedagem estão incluídos?',
    answer:
      'A hospedagem já está incluída no projeto. Para o domínio, você tem duas opções: a gratuita, usando um endereço como suaempresa.luccam.com.br, ou um domínio próprio como suaempresa.com.br, que é pago à parte e fica registrado no seu nome.',
  },
  {
    question: 'Você também faz automação e IA?',
    answer:
      'Sim. Depois que a presença online está organizada, posso automatizar tarefas repetitivas e criar assistentes para atendimento, organização e relatórios. A gente começa pelo problema que mais toma seu tempo.',
  },
  {
    question: 'Como começo?',
    answer:
      'Chama no WhatsApp e me conta o que você vende, para quem e o que espera do site. Eu respondo com os próximos passos e, se fizer sentido, uma proposta sem compromisso.',
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="section-padding bg-white dark:bg-slate-950 transition-colors">
      <div className="container-page">
        <div className="max-w-3xl mb-10">
          <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
            Dúvidas frequentes
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
            Respostas diretas sobre investimento, prazo, conteúdo e como funciona a criação do seu
            site.
          </p>
        </div>

        <div className="max-w-3xl rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="border-[#d0d5dd]/70 dark:border-slate-800 last:border-b-0"
              >
                <AccordionTrigger className="text-left text-base md:text-[17px] font-semibold text-[#101828] dark:text-white hover:no-underline py-5 min-h-[56px]">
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
    </section>
  );
};

export default FAQ;
