import { NICHES } from './data/niches';

export interface RouteSeoConfig {
  path: string;
  outFile: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  canonical: string;
  robots?: string;
  schemas: Record<string, unknown>[];
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://www.luccam.com.br/#organization',
  name: 'Lucca Miranda — Criação de Sites Profissionais',
  url: 'https://www.luccam.com.br/',
  logo: 'https://www.luccam.com.br/images/logo-nova.webp',
  image: 'https://www.luccam.com.br/images/logo-nova.webp',
  telephone: '+55-37-99824-6294',
  email: 'luccammiranda@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Divinópolis',
    addressRegion: 'MG',
    addressCountry: 'BR',
  },
  areaServed: [
    'Divinópolis',
    'Itaúna',
    'Nova Serrana',
    'Pará de Minas',
    'Carmo do Cajuru',
    'Minas Gerais',
    'Brasil',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  sameAs: [
    'https://www.instagram.com/luccammiranda.dev',
    'https://www.youtube.com/@luccammirandadev',
  ],
  makesOffer: [
    {
      '@type': 'Offer',
      name: 'Landing page profissional',
      price: '297',
      priceCurrency: 'BRL',
      url: 'https://www.luccam.com.br/landing-page',
    },
    {
      '@type': 'Offer',
      name: 'Site profissional',
      price: '645',
      priceCurrency: 'BRL',
      url: 'https://www.luccam.com.br/criacao-de-sites',
    },
    {
      '@type': 'Offer',
      name: 'Loja virtual',
      price: '1200',
      priceCurrency: 'BRL',
      url: 'https://www.luccam.com.br/loja-virtual',
    },
    {
      '@type': 'Offer',
      name: 'Criação de CRM sob medida',
      url: 'https://www.luccam.com.br/criacao-de-crm',
    },
    {
      '@type': 'Offer',
      name: 'Automação para empresas',
      url: 'https://www.luccam.com.br/automacao',
    },
    {
      '@type': 'Offer',
      name: 'Site, CRM e Automação integrados',
      url: 'https://www.luccam.com.br/site-crm-automacao-integrado',
    },
  ],
};

const personAndWebsiteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Lucca Miranda',
      url: 'https://www.luccam.com.br/',
      image: 'https://www.luccam.com.br/images/logo-nova.webp',
      jobTitle: 'Criador de sites profissionais para empresas',
      email: 'luccammiranda@gmail.com',
      telephone: '+55-37-99824-6294',
      sameAs: [
        'https://www.instagram.com/luccammiranda.dev/',
        'https://www.youtube.com/@luccammirandadev',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Divinópolis',
        addressRegion: 'MG',
        addressCountry: 'BR',
      },
    },
    {
      '@type': 'WebSite',
      name: 'Lucca Miranda',
      url: 'https://www.luccam.com.br/',
      inLanguage: 'pt-BR',
    },
  ],
};

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto custa criar um site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Com Lucca Miranda, em Divinópolis e online para todo o Brasil, uma landing page custa R$ 297 em pagamento único, sem mensalidade. Um site profissional parte de R$ 645, inicialmente sem mensalidade, e uma loja virtual parte de R$ 1.200, com mensalidade conforme o projeto. O orçamento é gratuito e o valor final é confirmado antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quanto tempo fica pronto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Landing em menos de 24h após aprovação e material; site/loja com prazo no orçamento.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em 2027, minha empresa precisa de site ou só Instagram basta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os dois fazem trabalhos diferentes. O Instagram mostra o dia a dia pra quem já conhece você. O site é onde o cliente que pesquisa no Google encontra preço, serviços e o botão de WhatsApp — inclusive de madrugada, comparando com o concorrente. Quem só tem Instagram não aparece nessa pesquisa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Você atende só Divinópolis?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Atendo Divinópolis, região e online todo o Brasil, todos os dias pelo WhatsApp.',
      },
    },
  ],
};

const sitesFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Já tenho Instagram, preciso de site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não é obrigatório, mas ajuda muito: o Instagram mostra o dia a dia, enquanto o cliente costuma pesquisar no Google antes de chamar e compara quem parece mais profissional. Um site próprio organiza serviços, preços de referência, localização e WhatsApp em um endereço só, sem depender do alcance de uma rede social.',
      },
    },
    {
      '@type': 'Question',
      name: 'Você atende só Divinópolis?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sou de Divinópolis/MG e atendo empresas daqui e da região, mas o trabalho é online: atendo todo o Brasil pelo WhatsApp.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que é necessário para montar um site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Logo, fotos, serviços, horário, localização e WhatsApp. O que faltar a gente organiza junto antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Site feito com IA presta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Site genérico feito só com IA ou construtor automático costuma ter visual igual ao de todo mundo, texto genérico que não fala da empresa, estrutura que o Google não entende, endereço emprestado, ninguém pra ajustar quando quebra e zero estratégia pra gerar WhatsApp. IA é ferramenta; site profissional é o que aparece no Google, passa confiança e converte.',
      },
    },
    {
      '@type': 'Question',
      name: 'O domínio fica no meu nome?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Você pode usar um endereço gratuito (suaempresa.luccam.com.br) ou domínio próprio (suaempresa.com.br), registrado no seu nome. Eu te oriento na escolha.',
      },
    },
    {
      '@type': 'Question',
      name: 'E se eu precisar mudar algo depois?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ajustes e evolução são combinados comigo conforme a necessidade, sem mensalidade obrigatória para manter o site no ar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual o melhor criador de sites gratuito?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ferramenta gratuita serve pra testar ideia, mas limita domínio, visual e Google; pra empresa, site profissional compensa: landing page a partir de R$ 297 sem mensalidade.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como criar um site profissional para a minha empresa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Você passa logo, fotos e o que vende; o criador monta tudo e você aprova antes de publicar. Orçamento gratuito.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa contratar um criador de sites?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Landing page a partir de R$ 297, site a partir de R$ 645, loja a partir de R$ 1.200, valores de referência.',
      },
    },
    {
      '@type': 'Question',
      name: 'Site feito em ferramenta gratuita aparece no Google?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende de texto, velocidade, estrutura e Perfil da Empresa; site profissional nasce com essas bases, sem promessa de posição.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quanto tempo fica pronto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Landing page em menos de 24 horas após o material; site e loja com prazo no orçamento.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa criar um site profissional?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na Luccam: landing page por R$ 297 sem mensalidade (entrega em menos de 24 horas), site profissional a partir de R$ 645, loja virtual a partir de R$ 1.200 e CRM ou automação sob consulta. Orçamento gratuito.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa criar um site do zero?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os valores de referência são: landing page R$ 297 sem mensalidade, site profissional a partir de R$ 645 e loja virtual a partir de R$ 1.200. O valor final é confirmado no orçamento gratuito antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa manter um site por mês?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A landing page de R$ 297 não tem mensalidade, com domínio, hospedagem e manutenção gratuita por 1 ano. O site profissional inicialmente não tem mensalidade; na loja virtual, a mensalidade depende do projeto.',
      },
    },
    {
      '@type': 'Question',
      name: 'É possível criar um site de graça?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É possível usar ferramentas gratuitas, mas elas limitam domínio próprio, visual e chances de aparecer bem no Google. Para empresa que quer passar confiança e receber contato no WhatsApp, o profissional compensa (landing page por R$ 297 sem mensalidade).',
      },
    },
    {
      '@type': 'Question',
      name: 'Site profissional ou só Instagram?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os dois juntos funcionam melhor: o Instagram mostra o dia a dia da empresa, enquanto o site profissional é o endereço próprio que aparece quando o cliente pesquisa no Google, com serviços, preços de referência e botão de WhatsApp.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que é um site institucional?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É a apresentação oficial da empresa na internet: quem ela é, o que faz, serviços, onde atende e como falar com ela — com endereço próprio, rápido no celular e preparado para ser encontrado no Google.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa criar um site institucional?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na Luccam: site institucional a partir de R$ 645 sem mensalidade inicial, landing page R$ 297 sem mensalidade (entrega em menos de 24 horas), loja virtual a partir de R$ 1.200 e CRM ou automação sob consulta. Orçamento gratuito, valor final antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre site institucional e landing page?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O site institucional apresenta a empresa inteira, com páginas de serviços, fotos/portfólio, localização e contato (a partir de R$ 645). A landing page é uma página única focada em uma oferta ou serviço específico, levando direto ao WhatsApp (R$ 297 sem mensalidade).',
      },
    },
    {
      '@type': 'Question',
      name: 'Site institucional tem mensalidade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na Luccam, o site institucional parte de R$ 645 sem mensalidade inicial. A landing page de R$ 297 também não tem mensalidade (domínio, hospedagem e manutenção gratuita por 1 ano). Loja virtual, CRM e automação têm condições definidas no orçamento gratuito.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que um site institucional precisa ter?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Apresentação da empresa, serviços, fotos/portfólio, localização, perguntas frequentes (FAQ), formulário e botão de WhatsApp visível no celular — tudo organizado em um endereço próprio, sem depender de rede social.',
      },
    },
  ],
};

const landingFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'O que é uma landing page?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Página única para uma oferta, sem menu distraindo, levando direto ao contato.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre landing page e site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Site apresenta a empresa completa; landing page foca numa oferta e num botão.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual o preço de uma landing page?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'R$ 297, pagamento único, sem mensalidade, domínio/hospedagem por conta do Lucca, manutenção gratuita por 1 ano.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que colocar numa landing page para ela converter?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Oferta clara, preço visível, prova real, dúvidas respondidas e WhatsApp visível no celular.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quanto tempo fica pronta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Menos de 24 horas após logo, fotos e informações.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa uma landing page?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Aqui, R$ 297 em pagamento único, sem mensalidade, com domínio e hospedagem por minha conta e manutenção gratuita por 1 ano.',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso já ter logo e fotos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Se você já tem, adianta. Se não tem, a gente organiza os textos curtos juntos; logo do zero e produção de fotos são combinados à parte, antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'A landing page aparece no Google?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ela é construída pronta pra aparecer nas buscas da sua cidade e serviço, com título, descrição e estrutura corretos. Ninguém pode prometer posição no Google — o que dá pra garantir é a página bem feita e o Perfil da Empresa organizado.',
      },
    },
  ],
};

const pricingFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto custa um site para uma empresa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Com Lucca Miranda, em Divinópolis e online para todo o Brasil, uma landing page custa R$ 297 em pagamento único, sem mensalidade. Um site profissional parte de R$ 645, inicialmente sem mensalidade, e uma loja virtual parte de R$ 1.200, com mensalidade conforme o projeto. O orçamento é gratuito e o valor final é confirmado antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Tem mensalidade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na landing page, não. No site profissional, inicialmente não. Na loja virtual, a mensalidade depende do projeto e é combinada no orçamento.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo demora?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A landing page fica pronta em menos de 24 horas após a aprovação e o envio do material. Site e loja têm prazo definido no orçamento, antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que está incluído no preço?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Domínio e hospedagem da landing page por minha conta, manutenção gratuita por 1 ano nela (ajustes de texto, foto e horário), botão de WhatsApp e página pronta pra aparecer no Google.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como peço o orçamento?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chama no WhatsApp, me conta o que sua empresa precisa e eu te passo o valor fechado, sem compromisso.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa a criação de um site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na Luccam, a landing page custa a partir de R$ 297 em pagamento único, sem mensalidade, o site profissional parte de R$ 645 e a loja virtual parte de R$ 1.200. CRM e automação são sob consulta, com orçamento gratuito.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa um site completo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Um site profissional completo parte de R$ 645, inicialmente sem mensalidade, e uma loja virtual parte de R$ 1.200. O valor final é definido no orçamento gratuito, conforme o que a empresa precisa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa ter um site por mês?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na landing page de R$ 297 não há mensalidade: domínio e hospedagem ficam por conta do Lucca, com manutenção gratuita por 1 ano. No site profissional, inicialmente não há mensalidade; na loja virtual, a mensalidade depende do projeto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa para manter um site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A landing page já inclui domínio, hospedagem e manutenção gratuita por 1 ano, sem mensalidade. No site profissional e na loja virtual, eventuais custos de manutenção ou mensalidade são combinados no orçamento antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Site simples e barato aparece no Google?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Um site simples, rápido e bem estruturado — como a landing page a partir de R$ 297 sem mensalidade e com manutenção de 1 ano inclusa — já nasce preparado para as buscas no Google e no Perfil da Empresa. Ninguém pode prometer posição no Google.',
      },
    },
  ],
};

const lojaFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto custa uma loja virtual?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Uma loja virtual com Lucca Miranda parte de R$ 1.200, com mensalidade conforme o projeto, definida no orçamento gratuito antes de começar. O valor muda conforme catálogo, pagamento online, cadastro de produtos e integrações. A loja inclui vitrine organizada, pedido pelo WhatsApp ou pagamento online e painel para gerenciar produtos e clientes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa abrir uma loja virtual?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A partir de R$ 1.200, com mensalidade conforme o projeto. É um valor de referência: o orçamento é gratuito e o valor final é fechado antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Tem mensalidade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim, conforme o projeto (plataforma, recursos e suporte). Tudo é combinado de forma clara no orçamento antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que preciso pra começar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os produtos principais com fotos, nomes, preços e formas de entrega e pagamento. Não precisa ter tudo perfeito: a gente organiza o essencial junto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Dá pra vender sem estoque?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Dá pra começar vendendo sob encomenda ou com fornecedor, combinando o prazo de envio com clareza para o cliente. A loja organiza o catálogo e o pedido pelo WhatsApp.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como recebo os pedidos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Conforme o projeto, você acompanha no painel da loja e também pode receber o pedido organizado direto no WhatsApp.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quanto tempo fica pronta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O prazo é definido no orçamento, antes de começar, conforme o tamanho do catálogo e os recursos escolhidos.',
      },
    },
  ],
};

const advogadosFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'O que é uma landing page para advogados?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É uma página única e profissional para apresentar o advogado ou escritório, as áreas de atuação, o horário de atendimento e facilitar o contato pelo WhatsApp, com discrição e tom informativo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'R$ 297 em pagamento único, sem mensalidade. Inclui domínio e hospedagem por minha conta e manutenção gratuita por 1 ano.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual o prazo de entrega?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Fica pronta em menos de 24 horas após a aprovação e o envio do material (logo, fotos e informações do escritório).',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso já ter logo e fotos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Se você já tiver, adianta. Os textos curtos são organizados por mim a partir das informações que você enviar; criação de logo do zero e produção de fotos são combinadas à parte, antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Atende minha cidade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Atendo Divinópolis, região e todo o Brasil de forma online, todos os dias pelo WhatsApp.',
      },
    },
    {
      '@type': 'Question',
      name: 'A página promete clientes ou resultado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não: ela organiza a apresentação e o contato do escritório de forma clara e profissional. Nenhum profissional sério promete resultado ou posição garantida.',
      },
    },
  ],
};

const crmFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'O que é um CRM e para que serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'É o sistema onde sua empresa organiza clientes, orçamentos e follow-ups num lugar só: quem chamou, o que pediu, quanto foi o orçamento e quando chamar de novo. Sem CRM, orçamento esquecido vira cliente perdido.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa um CRM para a minha empresa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Depende do que sua empresa precisa acompanhar. O CRM do Lucca é sob medida e sob consulta: o orçamento é gratuito e o valor final é definido depois de entender sua operação, antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como escolher um CRM para minha empresa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Veja se ele acompanha o seu jeito de vender: origem do cliente (Google, Instagram, indicação), etapa do orçamento, lembrete de follow-up e histórico da conversa. Sistema cheio de tela que ninguém usa não resolve; o certo é o que sua equipe abre todo dia.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre CRM e ERP?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'CRM cuida do cliente e da venda (contatos, orçamentos, follow-up). ERP cuida da operação interna (estoque, financeiro, emissão). Empresa que perde cliente por falta de acompanhamento precisa primeiro de CRM.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como implementar um CRM sem parar a empresa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Começa pelo funil que já existe: cadastra os clientes atuais, define as etapas do orçamento e liga os lembretes de follow-up. Com site + CRM + automação integrados, quem chama pelo site já entra organizado no sistema.',
      },
    },
  ],
};

const automationFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Automação serve só para atendimento no WhatsApp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não. Além do atendimento, automatizamos tarefas repetitivas do trabalho em geral: posts em redes sociais, conferência de formulários e respostas, organização de informações e leads, relatórios, lembretes, follow-ups e cobranças gentis.',
      },
    },
    {
      '@type': 'Question',
      name: 'Para quais empresas a automação serve?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para empresas de todos os tipos e tamanhos que perdem tempo com tarefas manuais repetitivas — no atendimento, no comercial, no conteúdo ou na rotina administrativa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto custa uma automação?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O valor é sob consulta, conforme a rotina e as integrações envolvidas. O orçamento é gratuito e eu confirmo o valor final com você antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso trocar as ferramentas que já uso?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na maioria dos casos, não. A automação conecta o que você já usa no dia a dia — como formulários, planilhas, agenda, e-mail, CRM e WhatsApp — quando tecnicamente viável.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quanto tempo fica pronto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O prazo é definido no orçamento, antes de começar, de acordo com o número de integrações e regras do seu negócio.',
      },
    },
  ],
};

const integratedFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto custa o serviço integrado (Site + CRM + Automação)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Por ser o serviço mais completo, o investimento é mais elevado que os serviços contratados separadamente e o valor é definido no orçamento gratuito, conforme o tamanho da operação da sua empresa.',
      },
    },
    {
      '@type': 'Question',
      name: 'Para quais empresas faz sentido contratar tudo integrado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Para empresas de todos os tipos e tamanhos que já recebem ou querem estruturar fluxo constante de pedidos pelo WhatsApp e precisam de um único sistema conectando captação, organização comercial e acompanhamento.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso começar por uma parte e integrar o restante depois?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Você pode começar pelo site ou landing page e evoluir para CRM e automação conforme a necessidade da sua operação.',
      },
    },
    {
      '@type': 'Question',
      name: 'Em quanto tempo fica pronto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O prazo é definido no orçamento, antes de começar, de acordo com o escopo do site, módulos do CRM e número de automações.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vocês dão treinamento para usar o sistema?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Entrego tudo funcionando e faço orientação prática para você e sua equipe usarem o painel e as automações no dia a dia.',
      },
    },
  ],
};

const sites2027FaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quanto custa um site em 2027?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Os valores de referência aqui são: landing page profissional por R$ 297 (pagamento único, sem mensalidade), site profissional a partir de R$ 645 (inicialmente sem mensalidade), loja virtual a partir de R$ 1.200 (mensalidade conforme o projeto) e CRM ou automação sob consulta. O orçamento é gratuito e o valor final é fechado antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vale a pena fazer site em 2027?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Redes sociais ajudam na vitrine do dia a dia, mas o site é o endereço próprio da empresa: organiza serviços, preços de referência, localização e contato no WhatsApp para quem pesquisa no Google ou em ferramentas de busca com IA.',
      },
    },
    {
      '@type': 'Question',
      name: 'O que um site precisa ter em 2027 para funcionar bem?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Carregamento rápido no celular, textos claros que respondam o que o cliente procura, estrutura correta de títulos e metadados, informações reais de atendimento e botão de WhatsApp sempre acessível.',
      },
    },
    {
      '@type': 'Question',
      name: 'Tem mensalidade para manter o site no ar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Na landing page de R$ 297, não há mensalidade (domínio e hospedagem ficam por minha conta, com manutenção gratuita por 1 ano). No site profissional, inicialmente não há mensalidade. Na loja virtual, no CRM e na automação, a mensalidade depende do projeto e é combinada antes de começar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como pedir um orçamento para o meu projeto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Basta chamar no WhatsApp, contar o que sua empresa faz e qual objetivo você busca. O orçamento é gratuito e sem compromisso.',
      },
    },
  ],
};

export const SEO_ROUTES: RouteSeoConfig[] = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'Lucca Miranda | Criação de Sites em Divinópolis e Brasil',
    description:
      'Criação de sites profissionais, landing pages e lojas virtuais para aparecer no Google e receber pedidos no WhatsApp. Divinópolis/MG e todo o Brasil.',
    ogTitle: 'Lucca Miranda | Criação de Sites em Divinópolis e Brasil',
    ogDescription:
      'Sites profissionais para sua empresa ser encontrada no Google, passar confiança e receber contato pelo WhatsApp. Landing page por R$ 297.',
    canonical: 'https://www.luccam.com.br/',
    schemas: [organizationSchema, personAndWebsiteGraph, homeFaqSchema],
  },
  {
    path: '/landing-page',
    outFile: 'landing-page/index.html',
    title: 'Landing Page Profissional por R$ 297 | Lucca Miranda',
    description:
      'O que é landing page, exemplos do que entra nela e quanto custa: R$ 297, pagamento único, sem mensalidade, pronta em menos de 24h após aprovação.',
    ogTitle: 'Landing Page Profissional por R$ 297 | Lucca Miranda',
    ogDescription:
      'O que é uma landing page, exemplos e quanto custa: R$ 297, pagamento único, sem mensalidade e manutenção gratuita por 1 ano.',
    canonical: 'https://www.luccam.com.br/landing-page',
    schemas: [organizationSchema, landingFaqSchema],
  },
  {
    path: '/landing-page-para-advogados',
    outFile: 'landing-page-para-advogados/index.html',
    title: 'Landing Page para Advogados por R$ 297 | Lucca Miranda',
    description:
      'Landing page para advogados por R$ 297, pagamento único e sem mensalidade. Pronta em menos de 24h após aprovação, com tom sóbrio e WhatsApp.',
    ogTitle: 'Landing Page para Advogados por R$ 297 | Lucca Miranda',
    ogDescription:
      'Página única, sóbria e informativa para apresentar seu escritório e facilitar o contato pelo WhatsApp. R$ 297 sem mensalidade.',
    canonical: 'https://www.luccam.com.br/landing-page-para-advogados',
    schemas: [organizationSchema, advogadosFaqSchema],
  },
  {
    path: '/criacao-de-sites',
    outFile: 'criacao-de-sites/index.html',
    title: 'Criação de Sites Profissionais | Lucca Miranda',
    description:
      'Criação de sites profissionais para empresas a partir de R$ 645 e sem mensalidade. Divinópolis/MG e atendimento online para todo o Brasil.',
    ogTitle: 'Criação de Sites Profissionais | Lucca Miranda',
    ogDescription:
      'Site profissional para sua empresa ser encontrada no Google, passar confiança e receber pedidos de orçamento pelo WhatsApp.',
    canonical: 'https://www.luccam.com.br/criacao-de-sites',
    schemas: [organizationSchema, sitesFaqSchema],
  },
  {
    path: '/loja-virtual',
    outFile: 'loja-virtual/index.html',
    title: 'Loja Virtual a partir de R$ 1.200 | Lucca Miranda',
    description:
      'Como montar loja virtual passo a passo e quanto custa: a partir de R$ 1.200, catálogo organizado, pagamento e WhatsApp; orçamento gratuito.',
    ogTitle: 'Loja Virtual a partir de R$ 1.200 | Lucca Miranda',
    ogDescription:
      'Como montar uma loja virtual passo a passo, a partir de R$ 1.200. Catálogo organizado, pagamento e contato pelo WhatsApp.',
    canonical: 'https://www.luccam.com.br/loja-virtual',
    schemas: [organizationSchema, lojaFaqSchema],
  },
  {
    path: '/quanto-custa-criar-um-site',
    outFile: 'quanto-custa-criar-um-site/index.html',
    title: 'Quanto custa criar um site? | Lucca Miranda',
    description:
      'Landing page R$ 297 sem mensalidade, site profissional a partir de R$ 645 e loja virtual a partir de R$ 1.200. Orçamento gratuito antes de começar.',
    canonical: 'https://www.luccam.com.br/quanto-custa-criar-um-site',
    schemas: [organizationSchema, pricingFaqSchema],
  },
  {
    path: '/criacao-de-crm',
    outFile: 'criacao-de-crm/index.html',
    title: 'Criação de CRM para Empresas | Lucca Miranda',
    description:
      'CRM sob medida para organizar clientes, leads, orçamentos e follow-ups da sua empresa, com WhatsApp integrado ao processo. Orçamento gratuito.',
    ogTitle: 'Criação de CRM para Empresas | Lucca Miranda',
    ogDescription:
      'CRM sob medida para organizar clientes, leads, orçamentos e follow-ups da sua empresa, com WhatsApp integrado ao processo.',
    canonical: 'https://www.luccam.com.br/criacao-de-crm',
    schemas: [organizationSchema, crmFaqSchema],
  },
  {
    path: '/criacao-de-crm/exemplo',
    outFile: 'criacao-de-crm/exemplo/index.html',
    title: 'Exemplo de CRM | Lucca Miranda',
    description:
      'Demonstração interativa de CRM sob medida com indicadores, funil de vendas, gráficos por origem, lista de leads, follow-ups e orçamentos. Dados de exemplo.',
    ogTitle: 'Exemplo de CRM | Lucca Miranda',
    ogDescription:
      'Veja um CRM por dentro: painel interativo com indicadores, funil, gráficos, leads, follow-ups e orçamentos com dados de exemplo.',
    canonical: 'https://www.luccam.com.br/criacao-de-crm/exemplo',
    schemas: [organizationSchema],
  },
  {
    path: '/seu-nicho-seu-site',
    outFile: 'seu-nicho-seu-site/index.html',
    title: 'Seu Nicho, Seu Site | Lucca Miranda',
    description:
      'Escolha seu ramo e veja o que entraria no seu site, nas opções e nos extras que agregam pro seu negócio: restaurantes, barbearias, clínicas, advogados e lojas.',
    ogTitle: 'Seu Nicho, Seu Site | Lucca Miranda',
    ogDescription:
      'Escolha seu ramo e veja modelos do que entraria no seu site, CRM e automação sob medida.',
    canonical: 'https://www.luccam.com.br/seu-nicho-seu-site',
    schemas: [organizationSchema],
  },
  ...NICHES.map((niche) => ({
    path: `/seu-nicho-seu-site/${niche.slug}`,
    outFile: `seu-nicho-seu-site/${niche.slug}/index.html`,
    title: niche.seoTitle,
    description: niche.seoDescription,
    canonical: `https://www.luccam.com.br/seu-nicho-seu-site/${niche.slug}`,
    schemas: [
      organizationSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: niche.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  })),
  {
    path: '/criacao-de-sites-divinopolis',
    outFile: 'criacao-de-sites-divinopolis/index.html',
    title: 'Criação de Sites em Divinópolis, MG | Lucca Miranda',
    description:
      'Criação de sites em Divinópolis/MG para empresas aparecerem no Google e receberem clientes pelo WhatsApp. Landing page por R$ 297, site a partir de R$ 645.',
    ogTitle: 'Criação de Sites em Divinópolis, MG | Lucca Miranda',
    ogDescription:
      'Sites profissionais para empresas de Divinópolis e região serem encontradas no Google.',
    canonical: 'https://www.luccam.com.br/criacao-de-sites-divinopolis',
    schemas: [organizationSchema],
  },
  {
    path: '/criacao-de-sites-2027',
    outFile: 'criacao-de-sites-2027/index.html',
    title: 'Criação de Sites em 2027 | Quanto Custa e o Que Muda | Lucca Miranda',
    description:
      'O que muda na criação de sites em 2027 (busca com IA, celular, velocidade) e quanto custa: landing page R$ 297, site a partir de R$ 645 e loja R$ 1.200.',
    ogTitle: 'Criação de Sites em 2027 | Quanto Custa e o Que Muda | Lucca Miranda',
    ogDescription:
      'O que muda na criação de sites em 2027 e valores de referência: landing page R$ 297, site a partir de R$ 645 e loja virtual a partir de R$ 1.200.',
    canonical: 'https://www.luccam.com.br/criacao-de-sites-2027',
    schemas: [organizationSchema, sites2027FaqSchema],
  },
  {
    path: '/automacao',
    outFile: 'automacao/index.html',
    title: 'Automação para Empresas | Lucca Miranda',
    description:
      'Automação de tarefas repetitivas: posts, conferência de formulários, leads, relatórios, lembretes, follow-ups, cobranças gentis e atendimento.',
    canonical: 'https://www.luccam.com.br/automacao',
    schemas: [organizationSchema, automationFaqSchema],
  },
  {
    path: '/automacao/exemplos',
    outFile: 'automacao/exemplos/index.html',
    title: 'Exemplos de Automações na Prática | Lucca Miranda',
    description:
      'Veja exemplos simulados de automações e assistentes com IA para atendimento, WhatsApp, orçamentos, agendamentos e gestão do seu negócio.',
    canonical: 'https://www.luccam.com.br/automacao/exemplos',
    schemas: [organizationSchema],
  },
  {
    path: '/site-crm-automacao-integrado',
    outFile: 'site-crm-automacao-integrado/index.html',
    title: 'Site, CRM e Automação Integrados | Lucca Miranda',
    description:
      'Serviço completo sob medida: site para atrair no Google, CRM para organizar leads e orçamentos e automação para cuidar do retorno. Orçamento gratuito.',
    ogTitle: 'Site, CRM e Automação Integrados | Lucca Miranda',
    ogDescription:
      'O site atrai e recebe o cliente, o CRM organiza quem chegou e a automação cuida do retorno. Um sistema só para a operação da sua empresa.',
    canonical: 'https://www.luccam.com.br/site-crm-automacao-integrado',
    schemas: [organizationSchema, integratedFaqSchema],
  },
  {
    path: '/404',
    outFile: '404.html',
    title: 'Página não encontrada (404) | Lucca Miranda',
    description: 'O endereço que você acessou não existe ou foi movido.',
    canonical: 'https://www.luccam.com.br/',
    robots: 'noindex, nofollow',
    schemas: [],
  },
];
