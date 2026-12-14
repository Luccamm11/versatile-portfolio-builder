// src/components/ChatBot.tsx

import { useState, useRef, useEffect } from 'react';
import { Send, Gem, User } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Olá! Sou o assistente virtual do Lucca Miranda. Posso responder dúvidas sobre os serviços dele (sites, automações e IA), projetos do portfólio ou formas de contato. Como posso ajudar?',
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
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
        headers: {
          'Content-Type': 'application/json',
        },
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
      try {
        return await requestOnce();
      } catch (firstError) {
        console.warn('Primeira tentativa falhou, tentando novamente...', firstError);
        return await requestOnce();
      }
    } catch (error) {
      console.error('Erro ao conectar com o assistente:', error);

      toast({
        title: "Instabilidade temporária",
        description: "Não foi possível obter resposta agora. Tente novamente em instantes.",
        variant: "destructive",
      });

      return 'Estou com uma instabilidade momentânea, mas você pode falar direto com o Lucca no WhatsApp (37) 99824-6294 ou pelo e-mail luccammiranda@gmail.com.';
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    const previousMessages = messages;
    setMessages(prev => [...prev, userMessage]);
    const currentMessage = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      const botResponseText = await sendToAgent(currentMessage, previousMessages);

      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Erro ao processar resposta:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  // --- O RESTANTE DO CÓDIGO É O SEU CÓDIGO COM A UI BONITA ---
  return (
    <Card className="border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-md dark:shadow-slate-900 transition-shadow h-[600px] flex flex-col dark:bg-slate-950">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex items-center mb-4 pb-4 border-b border-gray-100 dark:border-slate-800">
          <div className="w-10 h-10 bg-portfolio-100 dark:bg-portfolio-900/30 text-portfolio-600 dark:text-portfolio-400 rounded-full flex items-center justify-center mr-3">
            <Gem size={20} />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 dark:text-white">Assistente Virtual</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Pergunte sobre Lucca Miranda</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${message.isBot ? 'justify-start' : 'justify-end'}`}
            >
              {!message.isBot && <div className="w-8 h-8 rounded-full bg-portfolio-600 flex items-center justify-center flex-shrink-0 text-white"><User size={16} /></div>}
              {message.isBot && <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 text-gray-600 dark:text-gray-400"><Gem size={16} /></div>}

              <div
                className={`max-w-[80%] p-3 rounded-lg text-sm whitespace-pre-line leading-relaxed ${message.isBot
                  ? 'bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-gray-200'
                  : 'bg-portfolio-600 text-white'
                  }`}
              >
                {message.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 text-gray-600 dark:text-gray-400"><Gem size={16} /></div>
              <div className="bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-gray-200 p-3 rounded-lg max-w-[80%]">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 dark:bg-gray-600 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 dark:bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 dark:bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex space-x-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite sua pergunta..."
            className="flex-1 dark:bg-slate-900 dark:border-slate-800 dark:text-white"
            disabled={isTyping}
          />
          <Button
            onClick={handleSendMessage}
            className="bg-portfolio-600 hover:bg-portfolio-700 text-white"
            disabled={!inputMessage.trim() || isTyping}
          >
            <Send size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatBot;
