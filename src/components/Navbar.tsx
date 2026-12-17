import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { ModeToggle } from './ModeToggle';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

const navLinks = [
  { name: 'Serviços', href: '/#servicos' },
  { name: 'Nichos', href: '/seu-nicho-seu-site' },
  { name: 'Projetos', href: '/#portfolio' },
  { name: 'Como funciona', href: '/#como-funciona' },
  { name: 'Sobre', href: '/#sobre' },
  { name: 'Contato', href: '/#contato' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { pathname } = useLocation();

  const handleHashClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace('/#', '');
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = ['servicos', 'portfolio', 'como-funciona', 'sobre', 'contato'];
      let current = '';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappHref = getWhatsAppUrl(WHATSAPP_MESSAGES.geral);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'py-3 bg-white/95 dark:bg-slate-950/95 border-b border-[#d0d5dd]/70 dark:border-slate-800 shadow-sm backdrop-blur-md'
          : 'py-4 bg-white/85 dark:bg-slate-950/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="container-page flex justify-between items-center gap-2 sm:gap-4">
        <Link
          to="/#home"
          onClick={() => handleHashClick('/#home')}
          className="text-[15px] min-[400px]:text-lg md:text-xl font-bold text-[#123c69] dark:text-white font-sora tracking-tight flex items-center gap-2 sm:gap-2.5 min-w-0 shrink"
        >
          <img
            src="/images/logo-nova.webp"
            alt="Logo Lucca Miranda"
            width={36}
            height={36}
            className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg object-cover border border-[#d0d5dd]/70 dark:border-slate-700 shrink-0"
          />
          <span className="truncate">Lucca Miranda</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('/#', '');
            return (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => handleHashClick(link.href)}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#123c69] dark:text-sky-400 font-semibold'
                    : 'text-[#475467] dark:text-slate-300 hover:text-[#123c69] dark:hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <ModeToggle />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'header' })}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Pedir orçamento
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pedir orçamento no WhatsApp"
            onClick={() => trackEvent('whatsapp_click', { location: 'header_mobile' })}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] w-11 min-[431px]:w-auto min-[431px]:px-3.5 rounded-[12px] bg-[#15803d] hover:bg-[#166534] text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span className="hidden min-[431px]:inline">WhatsApp</span>
          </a>
          <ModeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            className="inline-flex items-center justify-center h-11 w-11 rounded-xl text-[#101828] dark:text-slate-200 hover:bg-[#eef3f7] dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-slate-950 border-b border-[#d0d5dd] dark:border-slate-800 shadow-lg py-4 px-5 animate-fade-in">
          <nav className="flex flex-col space-y-1" aria-label="Menu mobile">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => handleHashClick(link.href)}
                className="py-3 px-3 rounded-xl text-base font-medium text-[#101828] dark:text-slate-200 hover:bg-[#eef3f7] dark:hover:bg-slate-900 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setIsOpen(false);
                trackEvent('whatsapp_click', { location: 'header_mobile_menu' });
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[14px] bg-[#15803d] hover:bg-[#166534] text-white text-base font-semibold transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Pedir orçamento no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
