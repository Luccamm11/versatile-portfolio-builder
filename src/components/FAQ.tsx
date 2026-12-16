import { MessageCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const faqs = [
  {
    question: 'Quanto custa um site?',
    answer:
      'Landing page sai por R$ 297, em pagamento único e sem mensalidade. Site profissional a partir de R$ 645, também sem mensalidade. Loja virtual a partir de R$ 1.200, com mensalidade conforme o projeto. São valores de referência para você ter uma noção: o orçamento é gratuito e eu confirmo o valor final com você antes de começar, sem surpresa depois.',
  },
  {
    question: 'Quanto tempo leva para ficar pronto?',
    answer:
      'A landing page fica pronta em menos de 24 horas a partir da aprovação e do material em mãos (logo, fotos e informações). Site profissional e loja virtual têm prazo fechado na proposta, conforme o tamanho do projeto.',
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
      'Sim. Desenvolvo sites para qualquer tipo de negócio — de profissionais autônomos e comércios a empresas de serviços, indústrias e operações digitais. Me conte o objetivo e eu indico o melhor formato.',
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div>
              <h2 className="text-[30px] md:text-[38px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
                Dúvidas frequentes
              </h2>
              <p className="text-[16.5px] leading-[1.65] text-[#475467] dark:text-slate-300">
                Respostas diretas sobre investimento, prazo, conteúdo, hospedagem e como funciona a
                criação do seu site.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#eef3f7] dark:bg-slate-900 border border-[#d0d5dd]/80 dark:border-slate-800 p-6 space-y-3">
              <h3 className="text-base font-bold text-[#101828] dark:text-white">
                Ainda ficou com alguma dúvida?
              </h3>
              <p className="text-sm text-[#475467] dark:text-slate-300 leading-relaxed">
                Me mande uma mensagem no WhatsApp e eu te respondo direto, sem compromisso.
              </p>
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'faq_card' })}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-sm transition-colors w-full"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Perguntar no WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-[20px] bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 px-6 md:px-8 py-2">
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
      </div>
    </section>
  );
};

export default FAQ;
