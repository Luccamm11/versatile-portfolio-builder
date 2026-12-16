import { MapPin, Mail, MessageCircle, Instagram } from 'lucide-react';
import ChatBot from './ChatBot';
import {
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
  trackEvent,
} from '@/lib/whatsapp';

const Contact = () => {
  const whatsappHref = getWhatsAppUrl(WHATSAPP_MESSAGES.geral);

  return (
    <section
      id="contato"
      className="section-padding bg-[#f7f8fa] dark:bg-slate-900/60 transition-colors"
    >
      <div className="container-page">
        <div className="max-w-3xl mb-12">
          <h2 className="text-[30px] md:text-[40px] leading-[1.15] font-bold text-[#101828] dark:text-white mb-4">
            Vamos tirar seu site do papel?
          </h2>
          <p className="text-[17px] leading-[1.65] text-[#475467] dark:text-slate-300">
            Me conte o que seu negócio vende e o que você espera do site. Eu te respondo com o
            caminho mais simples para começar, sem compromisso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Coluna principal de contato humano */}
          <div className="lg:col-span-7 space-y-5">
            {/* Card principal: WhatsApp */}
            <div className="rounded-[20px] bg-white dark:bg-slate-950 border-2 border-[#16a34a]/40 dark:border-green-800 p-7 md:p-8 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-50 dark:bg-green-950/60 text-[#15803d] dark:text-green-400 border border-green-200 dark:border-green-900 mb-3">
                    Canal principal
                  </span>
                  <h3 className="text-2xl font-bold text-[#101828] dark:text-white">
                    Conversar no WhatsApp
                  </h3>
                  <p className="text-[15.5px] text-[#475467] dark:text-slate-300 mt-1">
                    Resposta direta comigo · {WHATSAPP_DISPLAY}
                  </p>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-green-50 dark:bg-green-950/50 text-[#16a34a] flex items-center justify-center shrink-0">
                  <MessageCircle size={24} aria-hidden="true" />
                </div>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_main' })}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-base transition-colors w-full sm:w-auto shadow-sm"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Chamar agora no WhatsApp
              </a>
            </div>

            {/* Cards secundários: E-mail, Instagram e Localização */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-[20px] bg-white dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-6 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-[#eef3f7] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 flex items-center justify-center mb-3">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[#101828] dark:text-white mb-1">Prefere e-mail?</h3>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={() => trackEvent('email_click', { location: 'contact' })}
                  className="text-[13.5px] sm:text-sm font-medium text-[#123c69] dark:text-sky-400 hover:underline whitespace-nowrap"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div className="rounded-[20px] bg-white dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-6 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-[#eef3f7] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 flex items-center justify-center mb-3">
                  <Instagram size={20} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[#101828] dark:text-white mb-1">Instagram</h3>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('instagram_click', { location: 'contact' })}
                  className="text-[13.5px] sm:text-sm font-medium text-[#123c69] dark:text-sky-400 hover:underline whitespace-nowrap"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </div>

              <div className="sm:col-span-2 rounded-[20px] bg-white dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 p-6">
                <div className="h-10 w-10 rounded-xl bg-[#eef3f7] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 flex items-center justify-center mb-3">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-[#101828] dark:text-white mb-1">Localização</h3>
                <p className="text-sm text-[#475467] dark:text-slate-300">
                  Divinópolis, MG · Atendimento online para todo o Brasil
                </p>
              </div>
            </div>
          </div>

          {/* Coluna secundária: Assistente Virtual como apoio */}
          <div className="lg:col-span-5">
            <ChatBot />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
