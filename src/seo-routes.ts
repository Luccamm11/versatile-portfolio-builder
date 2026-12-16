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
  sameAs: ['https://www.instagram.com/luccammiranda.dev'],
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
      sameAs: ['https://www.instagram.com/luccammiranda.dev/'],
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
      name: 'Quanto custa um site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Landing page sai por R$ 297, em pagamento único e sem mensalidade. Site profissional a partir de R$ 645, também sem mensalidade. Loja virtual a partir de R$ 1.200, com mensalidade conforme o projeto. São valores de referência para você ter uma noção: o orçamento é gratuito e eu confirmo o valor final com você antes de começar, sem surpresa depois.',
      },
    },
    {
      '@type': 'Question',
      name: 'Quanto tempo leva para ficar pronto?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A landing page fica pronta em menos de 24 horas a partir da aprovação e do material em mãos (logo, fotos e informações). Site profissional e loja virtual têm prazo fechado na proposta, conforme o tamanho do projeto.',
      },
    },
    {
      '@type': 'Question',
      name: 'Preciso já ter textos e fotos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Não precisa ter tudo pronto. Eu te ajudo a organizar o essencial: serviços, diferenciais, fotos, localização e formas de contato. Se faltar algo, indicamos o caminho mais simples para completar.',
      },
    },
    {
      '@type': 'Question',
      name: 'O site aparece no Google?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Eu entrego a estrutura preparada para o Google entender seu negócio, seus serviços e sua região. Aparecer nas buscas também depende de concorrência, avaliações, conteúdo e tempo de indexação, então não prometo posição garantida.',
      },
    },
    {
      '@type': 'Question',
      name: 'Você faz site para o meu tipo de negócio?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Desenvolvo sites para qualquer tipo de negócio — de profissionais autônomos e comércios a empresas de serviços, indústrias e operações digitais. Me conte o objetivo e eu indico o melhor formato.',
      },
    },
    {
      '@type': 'Question',
      name: 'Posso pedir alterações depois?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. A proposta define as revisões durante a criação e como funcionam ajustes depois da publicação. Também posso oferecer manutenção para atualizações recorrentes.',
      },
    },
    {
      '@type': 'Question',
      name: 'Domínio e hospedagem estão incluídos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A hospedagem já está incluída no projeto. Para o domínio, você tem duas opções: a gratuita, usando um endereço como suaempresa.luccam.com.br, ou um domínio próprio como suaempresa.com.br, que é pago à parte e fica registrado no seu nome.',
      },
    },
    {
      '@type': 'Question',
      name: 'Você também faz automação e IA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sim. Depois que a presença online está organizada, posso automatizar tarefas repetitivas e criar assistentes para atendimento, organização e relatórios. A gente começa pelo problema que mais toma seu tempo.',
      },
    },
    {
      '@type': 'Question',
      name: 'Como começo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Chama no WhatsApp e me conta o que você vende, para quem e o que espera do site. Eu respondo com os próximos passos e, se fizer sentido, uma proposta sem compromisso.',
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
        text: 'É uma página única focada num objetivo: apresentar sua empresa ou oferta e fazer o visitante chamar no WhatsApp, sem menu cheio de páginas.',
      },
    },
    {
      '@type': 'Question',
      name: 'Qual a diferença entre landing page e site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A landing page divulga uma oferta ou a empresa de forma direta, numa página só. O site completo apresenta a empresa inteira, com várias páginas de serviços e projetos.',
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
      name: 'Em quanto tempo fica pronta?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Em menos de 24 horas após a aprovação e o envio do material (logo, fotos e informações da empresa).',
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
        text: 'Depende do tipo: landing page R$ 297, site profissional a partir de R$ 645 e loja virtual a partir de R$ 1.200. O orçamento é gratuito e o valor final é fechado antes de começar.',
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
  ],
};

export const SEO_ROUTES: RouteSeoConfig[] = [
  {
    path: '/',
    outFile: 'index.html',
    title: 'Lucca Miranda | Criação de Sites em Divinópolis e Brasil',
    description:
      'Criação de sites profissionais, landing pages e lojas virtuais para empresas aparecerem no Google e receberem pedidos pelo WhatsApp. Divinópolis/MG e online para todo o Brasil.',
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
      'O que é uma landing page, exemplos do que entra nela e quanto custa: R$ 297, pagamento único, sem mensalidade, pronta em menos de 24 horas após aprovação e material.',
    ogTitle: 'Landing Page Profissional por R$ 297 | Lucca Miranda',
    ogDescription:
      'O que é uma landing page, exemplos do que entra nela e quanto custa: R$ 297, pagamento único, sem mensalidade e manutenção gratuita por 1 ano.',
    canonical: 'https://www.luccam.com.br/landing-page',
    schemas: [organizationSchema, landingFaqSchema],
  },
  {
    path: '/criacao-de-sites',
    outFile: 'criacao-de-sites/index.html',
    title: 'Criação de Sites Profissionais para Empresas | Lucca Miranda',
    description:
      'Criação de sites profissionais para empresas de todos os tipos e tamanhos, a partir de R$ 645 e sem mensalidade. Divinópolis/MG e atendimento online para todo o Brasil.',
    ogTitle: 'Criação de Sites Profissionais para Empresas | Lucca Miranda',
    ogDescription:
      'Site profissional para sua empresa ser encontrada no Google, passar confiança e receber pedidos de orçamento pelo WhatsApp.',
    canonical: 'https://www.luccam.com.br/criacao-de-sites',
    schemas: [organizationSchema],
  },
  {
    path: '/loja-virtual',
    outFile: 'loja-virtual/index.html',
    title: 'Loja Virtual para Empresas a partir de R$ 1.200 | Lucca Miranda',
    description:
      'Criação de loja virtual para sua empresa vender online com catálogo organizado, pagamento e contato pelo WhatsApp. A partir de R$ 1.200, orçamento gratuito.',
    ogTitle: 'Loja Virtual para Empresas a partir de R$ 1.200 | Lucca Miranda',
    ogDescription: 'Loja virtual profissional para vender online sem depender só do Instagram.',
    canonical: 'https://www.luccam.com.br/loja-virtual',
    schemas: [organizationSchema],
  },
  {
    path: '/quanto-custa-criar-um-site',
    outFile: 'quanto-custa-criar-um-site/index.html',
    title: 'Quanto custa criar um site para sua empresa? | Lucca Miranda',
    description:
      'Landing page por R$ 297 sem mensalidade, site profissional a partir de R$ 645 e loja virtual a partir de R$ 1.200. Orçamento gratuito, valor fechado antes de começar.',
    canonical: 'https://www.luccam.com.br/quanto-custa-criar-um-site',
    schemas: [organizationSchema, pricingFaqSchema],
  },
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
    path: '/automacao',
    outFile: 'automacao/index.html',
    title: 'Automação de Processos e IA para Empresas | Lucca Miranda',
    description:
      'Automações sob medida e assistentes com Inteligência Artificial para economizar tempo, integrar ferramentas e agilizar o atendimento da sua empresa.',
    canonical: 'https://www.luccam.com.br/automacao',
    schemas: [organizationSchema],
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
    path: '/404',
    outFile: '404.html',
    title: 'Página não encontrada (404) | Lucca Miranda',
    description: 'O endereço que você acessou não existe ou foi movido.',
    canonical: 'https://www.luccam.com.br/',
    robots: 'noindex, nofollow',
    schemas: [],
  },
];
