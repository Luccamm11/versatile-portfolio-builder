import { track } from '@vercel/analytics';

export const WHATSAPP_NUMBER = '5537998246294';
export const WHATSAPP_DISPLAY = '(37) 99824-6294';
export const CONTACT_EMAIL = 'luccammiranda@gmail.com';
export const INSTAGRAM_HANDLE = '@luccammiranda.dev';
export const INSTAGRAM_URL = 'https://www.instagram.com/luccammiranda.dev/';

export const WHATSAPP_MESSAGES = {
  geral:
    'Oi, Lucca! Vim pelo seu site e quero saber mais sobre um site para o meu negócio.',
  siteProfissional:
    'Oi, Lucca! Quero um site profissional para apresentar meu negócio e receber contatos pelo WhatsApp. Pode me passar os próximos passos?',
  landingPage:
    'Oi, Lucca! Quero uma landing page para divulgar meu serviço e receber pedidos pelo WhatsApp.',
  lojaVirtual:
    'Oi, Lucca! Quero vender online e gostaria de entender como funciona uma loja virtual para o meu negócio.',
  automacao:
    'Oi, Lucca! Quero automatizar uma tarefa repetitiva no meu negócio. Pode me ajudar?',
  projetoParecido: (projectName: string) =>
    `Oi, Lucca! Vi o projeto ${projectName} no seu portfólio e quero algo parecido para o meu negócio.`,
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function trackEvent(
  eventName: string,
  properties?: Record<string, string | number | boolean>
): void {
  try {
    track(eventName, properties);
  } catch {
    // Analytics is non-blocking
  }
}
