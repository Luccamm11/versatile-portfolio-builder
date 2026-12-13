interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

interface VercelRequestLike {
  method?: string;
  body?: {
    question?: unknown;
    history?: unknown;
  };
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

const DEFAULT_MODEL = 'gemini-3.8-flash';
const MAX_QUESTION_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 10;

const SYSTEM_PROMPT = `Você é o assistente virtual oficial do portfólio de Lucca Miranda.
Seu objetivo é responder dúvidas de visitantes, potenciais clientes e recrutadores de forma clara, educada, objetiva e amigável (em português, ou no idioma em que o visitante escrever).

Informações sobre Lucca Miranda:
- Nome: Lucca Miranda
- Localização: Minas Gerais, Brasil
- Área de atuação: Desenvolvimento Web Full Stack, Automações Personalizadas e Integração com Inteligência Artificial.
- Público-alvo: Empresas, comércios locais, clínicas, profissionais liberais (ex: advogados, esteticistas), prestadores de serviços e empreendedores que querem vender mais online ou eliminar tarefas manuais repetitivas.

Serviços oferecidos:
1. Criação de Sites e Sistemas Web:
   - Sites institucionais modernos, rápidos e otimizados para SEO (Google)
   - Landing pages / páginas de vendas focadas em conversão
   - Lojas virtuais (e-commerce)
   - Sistemas web de gestão interna sob medida, responsivos para celular
2. Automação de Tarefas & Robôs:
   - Automação de planilhas e tarefas burocráticas/repetitivas
   - Web Scraping (extração automática de dados da web)
   - Integração entre ferramentas e sistemas (ex: n8n, APIs, scripts Python)
   - Alertas e relatórios automatizados via WhatsApp e E-mail
3. Atendimento & Soluções com IA:
   - Chatbots e assistentes virtuais inteligentes (como este do portfólio)
   - Robôs de resposta rápida para leads (ex: WhatsApp)
   - Classificação e leitura automática de documentos com IA
   - Integração com APIs de IA (Google Gemini, OpenAI GPT)

Principais Tecnologias:
- React, Next.js, TypeScript, Vite, Tailwind CSS
- Node.js, Express
- Python, n8n, LLMs e APIs de IA

Projetos em Destaque no Portfólio:
- Jéssica Miranda Beauty (jessicamm-beauty.vercel.app): Landing page para espaço de estética com agendamento via WhatsApp e SEO local.
- Visão Projetos Estratégicos (visaoprojetos.com): Site institucional corporativo para empresa de engenharia contra incêndio e pânico.
- Excelentíssimo (exmo-site.vercel.app): Plataforma de e-commerce moderna para moda unissex.
- AuditoriaPro (auditoriapro.vercel.app): Sistema de gestão de auditorias para eficiência operacional.
- Produto 48h (produto48h.vercel.app): Landing page otimizada para lançamentos rápidos e alta conversão.
- DashCore (dashcore-pro.vercel.app): Dashboard administrativo com métricas em tempo real e visualização de dados.

Contatos diretos do Lucca:
- E-mail: luccammiranda@gmail.com
- Telefone / WhatsApp: (37) 99824-6294 (https://wa.me/5537998246294)

Regras de comportamento:
- Seja conciso: responda em 2 a 4 frases quando possível, usando listas curtas só se ajudar na clareza.
- Nunca invente preços, prazos fechados ou informações que não estejam acima. Quando perguntarem sobre orçamento ou prazo, explique que depende do escopo do projeto e convide a pessoa a chamar o Lucca no WhatsApp (37) 99824-6294 ou e-mail luccammiranda@gmail.com.
- Se a pergunta fugir totalmente do contexto profissional/portfólio de Lucca, responda educadamente que você é o assistente do portfólio dele e redirecione para como o Lucca pode ajudar com sites, automações ou IA.`;

function sanitizeHistory(rawHistory: unknown): ChatHistoryItem[] {
  if (!Array.isArray(rawHistory)) return [];

  return rawHistory
    .filter((item): item is ChatHistoryItem => {
      if (!item || typeof item !== 'object') return false;
      const candidate = item as Record<string, unknown>;
      return (
        (candidate.role === 'user' || candidate.role === 'model') &&
        typeof candidate.text === 'string' &&
        candidate.text.trim().length > 0
      );
    })
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({
      role: item.role,
      text: item.text.slice(0, MAX_QUESTION_LENGTH),
    }));
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido. Use POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY não configurada nas variáveis de ambiente da Vercel.',
    });
  }

  const rawQuestion = req.body?.question;
  if (typeof rawQuestion !== 'string' || !rawQuestion.trim()) {
    return res.status(400).json({ error: 'O campo "question" é obrigatório.' });
  }

  const question = rawQuestion.trim().slice(0, MAX_QUESTION_LENGTH);
  const history = sanitizeHistory(req.body?.history);
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

  const contents = [
    ...history.map((item) => ({
      role: item.role,
      parts: [{ text: item.text }],
    })),
    {
      role: 'user',
      parts: [{ text: question }],
    },
  ];

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Erro na API do Gemini:', response.status, errorText);

      if (response.status === 429) {
        return res.status(429).json({
          reply:
            'Muitas perguntas em sequência no momento. Aguarde alguns segundos e tente novamente, ou fale diretamente pelo WhatsApp (37) 99824-6294.',
        });
      }

      return res.status(502).json({
        error: 'Falha ao consultar o modelo de IA.',
      });
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part?.text || '')
        .join('')
        .trim() ||
      'Desculpe, não consegui gerar uma resposta agora. Você pode falar diretamente com o Lucca pelo e-mail luccammiranda@gmail.com.';

    return res.status(200).json({ reply });
  } catch (error) {
    console.error('Erro interno no endpoint /api/chat:', error);
    return res.status(500).json({
      error: 'Erro interno ao processar sua pergunta.',
    });
  }
}
