import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, trackEvent } from '@/lib/whatsapp';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
}

const QUICK_SUGGESTIONS = [
  'Quero um site',
  'Ver projetos',
  'Quanto custa?',
  'Como funciona?',
];

const INITIAL_MESSAGE =
  'Oi! Sou o assistente virtual do Lucca. Posso explicar os serviços, mostrar projetos ou te levar direto para o WhatsApp. O que você procura?';

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: INITIAL_MESSAGE,
      isBot: true,
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendToAgent = async (userMessage: string, currentHistory: Message[]): Promise<string> => {
    const apiUrl =
      window.location.hostname === 'luccam.com.br'
        ? 'https://www.luccam.com.br/api/chat'
        : '/api/chat';

    const historyPayload = currentHistory
      .filter((msg) => msg.id !== '1')
      .slice(-10)
      .map((msg) => ({
        role: msg.isBot ? 'model' : 'user',
        text: msg.text,
      }));

    const requestOnce = async () => {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userMessage,
          history: historyPayload,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (typeof data?.reply === 'string' && data.reply.trim()) {
          return data.reply;
        }
        throw new Error(data?.error || `Erro HTTP: ${response.status}`);
      }

      if (typeof data?.reply === 'string' && data.reply.trim()) {
        return data.reply;
      }

      throw new Error('Resposta vazia do servidor');
    };

    try {
      setHasFailed(false);
      try {
        return await requestOnce();
      } catch {
        return await requestOnce();
      }
    } catch (error) {
      console.error('Erro ao conectar com o assistente:', error);
      setHasFailed(true);
      return 'Não consegui responder agora. Chama o Lucca direto no WhatsApp que ele te atende por lá.';
    }
  };

  const submitQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    trackEvent('chatbot_message_sent');

    const userMessage: Message = {
      id: Date.now().toString(),
      text: trimmed,
      isBot: false,
    };

    const previousMessages = messages;
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const botResponseText = await sendToAgent(trimmed, previousMessages);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        isBot: true,
      };
      setMessages((prev) => [...prev, botResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitQuestion(inputMessage);
    }
  };

  return (
    <div className="rounded-[20px] bg-white dark:bg-slate-950 border border-[#d0d5dd] dark:border-slate-800 shadow-sm flex flex-col h-[480px]">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#d0d5dd]/70 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#eef3f7] dark:bg-slate-900 text-[#123c69] dark:text-sky-400 rounded-xl flex items-center justify-center">
            <Bot size={19} aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#101828] dark:text-white">
              Assistente virtual
            </h3>
            <p className="text-xs text-[#475467] dark:text-slate-400">
              Apoio para dúvidas rápidas
            </p>
          </div>
        </div>
        <a
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'chatbot_header' })}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] dark:text-green-400 hover:underline"
        >
          <MessageCircle size={14} aria-hidden="true" />
          Ir para WhatsApp
        </a>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start gap-2.5 ${
              message.isBot ? 'justify-start' : 'justify-end'
            }`}
          >
            {message.isBot && (
              <div className="w-7 h-7 rounded-full bg-[#eef3f7] dark:bg-slate-800 flex items-center justify-center shrink-0 text-[#123c69] dark:text-sky-400">
                <Bot size={14} aria-hidden="true" />
              </div>
            )}

            <div
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                message.isBot
                  ? 'bg-[#f7f8fa] dark:bg-slate-900 text-[#101828] dark:text-slate-200 border border-[#d0d5dd]/60 dark:border-slate-800'
                  : 'bg-[#123c69] text-white'
              }`}
            >
              {message.text}
            </div>

            {!message.isBot && (
              <div className="w-7 h-7 rounded-full bg-[#123c69] flex items-center justify-center shrink-0 text-white">
                <User size={14} aria-hidden="true" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start gap-2.5 justify-start">
            <div className="w-7 h-7 rounded-full bg-[#eef3f7] dark:bg-slate-800 flex items-center justify-center shrink-0 text-[#123c69] dark:text-sky-400">
              <Bot size={14} aria-hidden="true" />
            </div>
            <div className="bg-[#f7f8fa] dark:bg-slate-900 border border-[#d0d5dd]/60 dark:border-slate-800 px-3.5 py-2.5 rounded-2xl text-xs text-[#475467] dark:text-slate-400">
              Digitando...
            </div>
          </div>
        )}

        {hasFailed && (
          <div className="pt-1">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#15803d] text-white text-xs font-semibold hover:bg-[#166534] transition-colors"
            >
              <MessageCircle size={14} aria-hidden="true" />
              Falar com o Lucca no WhatsApp
            </a>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Sugestões rápidas */}
      <div className="px-4 pb-2 flex flex-wrap gap-1.5">
        {QUICK_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => submitQuestion(suggestion)}
            disabled={isTyping}
            className="text-xs px-2.5 py-1.5 rounded-full bg-[#eef3f7] dark:bg-slate-900 hover:bg-[#dce7f0] dark:hover:bg-slate-800 text-[#123c69] dark:text-sky-300 font-medium transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div className="p-4 pt-2 border-t border-[#d0d5dd]/60 dark:border-slate-800 flex gap-2">
        <label htmlFor="chatbot-input" className="sr-only">
          Digite sua dúvida para o assistente virtual
        </label>
        <Input
          id="chatbot-input"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite sua dúvida..."
          className="flex-1 h-11 rounded-xl dark:bg-slate-900 dark:border-slate-800 dark:text-white"
          disabled={isTyping}
        />
        <Button
          type="button"
          onClick={() => submitQuestion(inputMessage)}
          className="h-11 px-4 rounded-xl bg-[#123c69] hover:bg-[#0f2f56] text-white"
          disabled={!inputMessage.trim() || isTyping}
          aria-label="Enviar mensagem"
        >
          <Send size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
};

export default ChatBot;
