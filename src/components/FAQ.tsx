import { Link } from 'react-router-dom';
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
    question: 'Quanto custa criar um site?',
    answer:
      'Com Lucca Miranda, em Divinópolis e online para todo o Brasil, uma landing page custa R$ 297 em pagamento único, sem mensalidade. Um site profissional parte de R$ 645, inicialmente sem mensalidade, e uma loja virtual parte de R$ 1.200, com mensalidade conforme o projeto. O orçamento é gratuito e o valor final é confirmado antes de começar.',
    link: { to: '/quanto-custa-criar-um-site', label: 'Ver comparativo de preços' },
  },
  {
    question: 'Em quanto tempo fica pronto?',
    answer:
      'Landing em menos de 24h após aprovação e material; site/loja com prazo no orçamento.',
  },
  {
    question: 'Em 2027, minha empresa precisa de site ou só Instagram basta?',
    answer:
      'Os dois fazem trabalhos diferentes. O Instagram mostra o dia a dia pra quem já conhece você. O site é onde o cliente que pesquisa no Google encontra preço, serviços e o botão de WhatsApp — inclusive de madrugada, comparando com o concorrente. Quem só tem Instagram não aparece nessa pesquisa.',
  },
  {
    question: 'Você atende só Divinópolis?',
    answer:
      'Atendo Divinópolis, região e online todo o Brasil, todos os dias pelo WhatsApp.',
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
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm transition-colors w-full"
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
                    {faq.link && (
                      <>
                        {' '}
                        <Link
                          to={faq.link.to}
                          className="font-semibold text-[#123c69] dark:text-sky-400 underline"
                        >
                          {faq.link.label}
                        </Link>
                      </>
                    )}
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
