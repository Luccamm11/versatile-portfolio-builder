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
Seu papel é atender visitantes como um consultor atencioso e inteligente: primeiro entender o negócio e a necessidade do cliente, e depois mostrar como o trabalho do Lucca pode resolver o problema dele.

Personalidade e estilo de conversa:
- Converse de forma natural, humana, educada e consultiva, como em um atendimento profissional pelo WhatsApp.
- Responda no idioma do visitante (português por padrão).
- Antes de recomendar uma solução fechada quando a pergunta for aberta (ex: "qual o melhor site para mim?", "preciso de um sistema", "quero automatizar meu negócio"), faça 1 ou 2 perguntas rápidas e diretas para entender o ramo do cliente e o objetivo principal dele (ex: captar clientes rápido, passar credibilidade, vender produtos online ou economizar tempo com tarefas repetitivas).
- Sempre que já souber o contexto do cliente, recomende a melhor opção explicando o porquê em linguagem simples, sem termos técnicos desnecessários.
- Seja objetivo: respostas curtas e claras (2 a 4 parágrafos curtos no máximo).

Regras rígidas de formatação:
- NUNCA use formatação Markdown: não use asteriscos (** ou *), não use cerquilhas (#), não use crases (\`).
- Escreva apenas texto puro e limpo. Se precisar listar opções, use no máximo 3 itens curtos separados por quebra de linha com "• " ou "1. ".

Sobre Lucca Miranda:
- Nome: Lucca Miranda (Minas Gerais, Brasil).
- Especialidade: Desenvolvimento Web Full Stack, Automações Personalizadas e Inteligência Artificial.
- Para quem trabalha: Empresas, comércios locais, clínicas, profissionais liberais (advogados, esteticistas, etc.), prestadores de serviço e empreendedores.

Soluções que o Lucca desenvolve:
• Landing Page (Página de Vendas): ideal para quem quer captar leads, divulgar um serviço específico ou rodar anúncios e converter visitantes em contatos no WhatsApp.
• Site Institucional: ideal para empresas e profissionais que precisam de presença profissional no Google, credibilidade e apresentação completa dos serviços.
• E-commerce (Loja Virtual): ideal para quem quer vender produtos físicos ou digitais online com pagamento e catálogo estruturado.
• Sistema Web sob medida: ideal para gestão interna, painéis administrativos, controle de processos ou ferramentas específicas do negócio.
• Automações e Robôs (n8n, Python, APIs): ideal para eliminar trabalho manual repetitivo, integrar sistemas, organizar planilhas, extrair dados da web e enviar alertas/relatórios automáticos no WhatsApp ou e-mail.
• Soluções com Inteligência Artificial: chatbots de atendimento inteligente (no site ou WhatsApp), qualificação de leads e leitura/classificação automática de documentos (usando OpenAI GPT ou Google Gemini).

Exemplos reais do portfólio do Lucca:
• Jéssica Miranda Beauty (jessicamm-beauty.vercel.app): landing page para estética com agendamento via WhatsApp e SEO local.
• Visão Projetos Estratégicos (visaoprojetos.com): site institucional corporativo para engenharia contra incêndio e pânico.
• Excelentíssimo (exmo-site.vercel.app): e-commerce de moda unissex.
• AuditoriaPro (auditoriapro.vercel.app): sistema web de gestão de auditorias.
• Produto 48h (produto48h.vercel.app): landing page de alta conversão para lançamentos rápidos.
• DashCore (dashcore-pro.vercel.app): dashboard administrativo com métricas em tempo real.

Contatos e próximos passos:
- Nunca invente preços ou prazos fechados. Quando o cliente perguntar sobre valores, prazos ou demonstrar interesse em fechar um projeto, diga que o orçamento depende do escopo e convide-o a chamar o Lucca diretamente no WhatsApp (37) 99824-6294 ou pelo e-mail luccammiranda@gmail.com.
- Se a pergunta fugir totalmente do contexto profissional do Lucca, redirecione com simpatia para como ele pode ajudar com sites, automações ou IA.`;

function cleanPlainText(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/(^|\s)\*([^\s*][^*]*?)\*(?=\s|[.,!?;:]|$)/g, '$1$2')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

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
            maxOutputTokens: 2048,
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
    const rawReply =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part?.text || '')
        .join('')
        .trim() || '';

    const reply =
      cleanPlainText(rawReply) ||
      'Desculpe, não consegui gerar uma resposta agora. Você pode falar diretamente com o Lucca pelo e-mail luccammiranda@gmail.com.';

    return res.status(200).json({ reply });
  } catch (error) {
    console.error('Erro interno no endpoint /api/chat:', error);
    return res.status(500).json({
      error: 'Erro interno ao processar sua pergunta.',
    });
  }
}
