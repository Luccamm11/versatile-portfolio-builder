import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f8fa] dark:bg-slate-950 px-5">
      <div className="max-w-md w-full rounded-[20px] bg-white dark:bg-slate-900 border border-[#d0d5dd] dark:border-slate-800 p-8 text-center shadow-sm space-y-4">
        <p className="text-sm font-semibold text-[#123c69] dark:text-sky-400">Erro 404</p>
        <h1 className="text-3xl font-bold text-[#101828] dark:text-white">
          Página não encontrada
        </h1>
        <p className="text-[15px] text-[#475467] dark:text-slate-300">
          O endereço que você acessou não existe ou foi movido. Você pode voltar para o início ou
          chamar direto no WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[14px] bg-[#123c69] hover:bg-[#0f2f56] text-white font-semibold text-sm transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Voltar ao início
          </a>
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[14px] bg-[#16a34a] hover:bg-[#15803d] text-white font-semibold text-sm transition-colors"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
