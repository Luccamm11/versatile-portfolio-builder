import { Link } from 'react-router-dom';
import {
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
  trackEvent,
} from '@/lib/whatsapp';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#101828] dark:bg-slate-950 text-white py-14 border-t border-slate-800">
      <div className="container-page">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-nova.webp"
                alt="Logo Lucca Miranda"
                width={36}
                height={36}
                loading="lazy"
                className="h-9 w-9 rounded-lg object-cover border border-slate-700"
              />
              <span className="text-lg font-bold font-sora">Lucca Miranda</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Sites profissionais para empresas aparecerem no Google, transmitirem confiança e
              receberem contatos pelo WhatsApp.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Serviços
            </h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/criacao-de-sites" className="hover:text-white transition-colors">
                  Site profissional
                </Link>
              </li>
              <li>
                <Link to="/landing-page" className="hover:text-white transition-colors">
                  Landing page
                </Link>
              </li>
              <li>
                <Link
                  to="/landing-page-para-advogados"
                  className="hover:text-white transition-colors"
                >
                  Landing page para advogados
                </Link>
              </li>
              <li>
                <Link to="/loja-virtual" className="hover:text-white transition-colors">
                  Loja virtual
                </Link>
              </li>
              <li>
                <Link to="/criacao-de-crm" className="hover:text-white transition-colors">
                  Criação de CRM
                </Link>
              </li>
              <li>
                <Link to="/automacao" className="hover:text-white transition-colors">
                  Automação e IA
                </Link>
              </li>
              <li>
                <Link
                  to="/site-crm-automacao-integrado"
                  className="hover:text-white transition-colors"
                >
                  Site + CRM + Automação
                </Link>
              </li>
              <li>
                <Link
                  to="/criacao-de-sites-divinopolis"
                  className="hover:text-white transition-colors"
                >
                  Sites em Divinópolis
                </Link>
              </li>
              <li>
                <Link
                  to="/quanto-custa-criar-um-site"
                  className="hover:text-white transition-colors"
                >
                  Quanto custa um site?
                </Link>
              </li>
              <li>
                <Link
                  to="/seu-nicho-seu-site"
                  className="hover:text-white transition-colors"
                >
                  Seu nicho, seu site
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Navegação
            </h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/#portfolio" className="hover:text-white transition-colors">
                  Projetos
                </Link>
              </li>
              <li>
                <Link to="/#como-funciona" className="hover:text-white transition-colors">
                  Como funciona
                </Link>
              </li>
              <li>
                <Link to="/#sobre" className="hover:text-white transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
              Contato
            </h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('instagram_click', { location: 'footer' })}
                  className="hover:text-white transition-colors"
                >
                  Instagram: {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@luccammirandadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('youtube_click', { location: 'footer' })}
                  className="hover:text-white transition-colors"
                >
                  YouTube: @luccammirandadev
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="text-slate-400">
                Divinópolis, MG · Online para todo o Brasil
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p>© {currentYear} Lucca Miranda. Todos os direitos reservados.</p>
          <a href="/#home" className="hover:text-white transition-colors">
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
