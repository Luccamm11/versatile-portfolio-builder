import { EXTRA_NICHES_1 } from './niches-extra-1';
import { EXTRA_NICHES_2 } from './niches-extra-2';
import { EXTRA_NICHES_3 } from './niches-extra-3';
import { EXTRA_NICHES_4 } from './niches-extra-4';
import { EXTRA_NICHES_5 } from './niches-extra-5';

export interface NicheOption {
  title: string;
  price: string;
  description: string;
  to: string;
}

export interface NicheFaq {
  question: string;
  answer: string;
}

export interface NicheData {
  slug: string;
  name: string;
  shortDescription: string;
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  siteSections: string[];
  options: NicheOption[];
  mainFeatureTitle: string;
  mainFeatureDescription: string;
  mainFeatureHighlights: string[];
  crmTitle: string;
  crmDescription: string;
  crmHighlights: string[];
  automationTitle: string;
  automationDescription: string;
  automationHighlights: string[];
  extraSeoSection?: {
    title: string;
    paragraphs: string[];
  };
  faqs: NicheFaq[];
  whatsappMessage: string;
  extraLink?: {
    to: string;
    label: string;
  };
}

export const BASE_NICHES: NicheData[] = [
  {
    slug: 'restaurantes',
    name: 'Restaurantes',
    shortDescription:
      'Cardápio digital atualizado, horário de funcionamento, localização e pedido ou reserva direto no WhatsApp.',
    keywords: [
      'restaurante',
      'restaurantes',
      'restauranti',
      'lanchonete',
      'pizzaria',
      'hamburgueria',
      'comida',
      'delivery',
      'cardapio',
      'marmita',
      'bar',
      'bistro',
      'padaria',
      'cafeteria',
    ],
    seoTitle: 'Site para Restaurantes e Cardápio Digital | Lucca Miranda',
    seoDescription:
      'Modelo de site para restaurantes: cardápio digital atualizado, pedido e reserva pelo WhatsApp, horário, localização, CRM e automação. Orçamento gratuito.',
    h1: 'Site para restaurantes',
    subtitle:
      'Modelo pensado para restaurantes, pizzarias, lanchonetes e bares receberem pedidos e reservas direto no WhatsApp, sem depender só de aplicativos.',
    siteSections: [
      'Apresentação do restaurante com fotos reais dos pratos e do ambiente',
      'Cardápio digital organizado por categorias, com preços e observações',
      'Botão de WhatsApp para pedido direto ou reserva de mesa',
      'Horário de funcionamento, endereço e link direto para o mapa',
      'Opções de entrega, retirada no balcão ou consumo no local',
      'Perguntas frequentes sobre formas de pagamento, reservas e entregas',
    ],
    options: [
      {
        title: 'Landing page profissional',
        price: 'R$ 297 · pagamento único, sem mensalidade',
        description:
          'Página única com cardápio enxuto, horário, localização e botão direto de WhatsApp. Pronta em menos de 24h após aprovação e envio do material.',
        to: '/landing-page',
      },
      {
        title: 'Site profissional',
        price: 'a partir de R$ 645 · sem mensalidade inicial',
        description:
          'Site completo com cardápio por categorias, história da casa, galeria de fotos, eventos/reservas e estrutura para buscas locais no Google.',
        to: '/criacao-de-sites',
      },
      {
        title: 'Loja virtual / pedido online',
        price: 'a partir de R$ 1.200 · mensalidade conforme o projeto',
        description:
          'Para quem quer carrinho de pedidos com adicionais, cálculo de entrega e envio organizado para o WhatsApp ou painel.',
        to: '/loja-virtual',
      },
    ],
    mainFeatureTitle: 'Cardápio digital atualizado + pedido/reserva pelo WhatsApp',
    mainFeatureDescription:
      'O cliente abre pelo celular, vê os pratos com preço claro e envia o pedido ou reserva de mesa em um toque, sem precisar baixar aplicativo nem esperar resposta para saber o cardápio do dia.',
    mainFeatureHighlights: [
      'Atualização rápida de pratos, promoções e valores',
      'Leitura leve no celular, onde a maioria escolhe o que pedir',
      'Link fácil para colocar na bio do Instagram e no Google',
    ],
    crmTitle: 'Como ficaria um CRM para o seu restaurante',
    crmDescription:
      'Sob consulta conforme o projeto (orçamento gratuito). Organiza clientes que pedem com frequência ou fazem reservas para eventos.',
    crmHighlights: [
      'Cadastro de clientes com preferência de pedido e histórico de reservas',
      'Lembrete de datas especiais e aniversários para envio de convite',
      'Controle de orçamentos para eventos, confraternizações e encomendas',
    ],
    automationTitle: 'Como ficaria uma automação no dia a dia',
    automationDescription:
      'Fluxos simples para agilizar o atendimento no horário de pico sem perder a atenção humana.',
    automationHighlights: [
      'Confirmação automática de reserva de mesa com data, horário e endereço',
      'Resumo automático de reservas e encomendas do dia enviado para a cozinha e caixa',
      'Programação semanal de posts do cardápio e pratos do dia nas redes sociais',
    ],
    faqs: [
      {
        question: 'O cliente consegue ver o cardápio sem baixar nada?',
        answer:
          'Sim. O cardápio abre direto no navegador do celular ou computador, com carregamento rápido e link direto para o WhatsApp.',
      },
      {
        question: 'Posso atualizar preços e pratos depois?',
        answer:
          'Sim. Na landing page, ajustes de texto, foto e preço entram na manutenção gratuita por 1 ano. Nos demais formatos, combinamos a forma de atualização na proposta.',
      },
      {
        question: 'Quanto custa um site para restaurante?',
        answer:
          'Landing page por R$ 297 (pagamento único), site profissional a partir de R$ 645 e pedido/loja online a partir de R$ 1.200. O orçamento é gratuito e o valor final é fechado antes de começar.',
      },
    ],
    whatsappMessage:
      'Olá, Lucca! Tenho um restaurante e vi o modelo no seu site. Quero pedir um orçamento gratuito para o meu negócio.',
  },
  {
    slug: 'barbearias',
    name: 'Barbearias',
    shortDescription:
      'Agendamento online com horários e lembrete, serviços com valores e localização para quem procura no Google.',
    keywords: [
      'barbearia',
      'barbearias',
      'barbeara',
      'barbeiro',
      'corte',
      'barba',
      'salao',
      'masculino',
    ],
    seoTitle: 'Site para Barbearias com Agendamento | Lucca Miranda',
    seoDescription:
      'Modelo de site para barbearias: agendamento online com horários e lembrete, lista de serviços, localização, CRM e automação. Orçamento gratuito.',
    h1: 'Site para barbearias',
    subtitle:
      'Modelo para barbearias mostrarem cortes, planos e horários e permitirem agendamento sem precisar parar o atendimento para responder mensagem.',
    siteSections: [
      'Apresentação da barbearia com fotos do espaço e dos barbeiros',
      'Lista de serviços (corte, barba, combo, planos mensais) com duração e valor',
      'Botão de agendamento online ou agendamento direto pelo WhatsApp',
      'Horário de funcionamento, endereço e link direto para o mapa',
      'Dúvidas comuns sobre atendimento, pontualidade e formas de pagamento',
    ],
    options: [
      {
        title: 'Landing page profissional',
        price: 'R$ 297 · pagamento único, sem mensalidade',
        description:
          'Página direta com serviços, valores, horário, mapa e botão de WhatsApp. Pronta em menos de 24h após aprovação e envio do material.',
        to: '/landing-page',
      },
      {
        title: 'Site profissional',
        price: 'a partir de R$ 645 · sem mensalidade inicial',
        description:
          'Site completo com equipe, galeria de cortes, planos, integração de agendamento online e estrutura preparada para buscas locais.',
        to: '/criacao-de-sites',
      },
    ],
    mainFeatureTitle: 'Agendamento online com horários e lembrete, sem depender de responder mensagem',
    mainFeatureDescription:
      'Enquanto você está com a máquina na mão, o cliente escolhe o serviço, vê os horários livres e confirma o horário sem precisar esperar resposta no WhatsApp.',
    mainFeatureHighlights: [
      'Reduz interrupções durante os atendimentos na cadeira',
      'Organiza a agenda por barbeiro ou por serviço',
      'Facilita o retorno recorrente de clientes toda semana ou quinzena',
    ],
    crmTitle: 'Como ficaria um CRM para a sua barbearia',
    crmDescription:
      'Sob consulta conforme o projeto (orçamento gratuito). Mantém o histórico de cada cliente em um painel simples.',
    crmHighlights: [
      'Histórico de cortes, preferências e frequência de retorno do cliente',
      'Controle de assinantes de planos mensais e vencimentos',
      'Registro de aniversário e datas para contato de relacionamento',
    ],
    automationTitle: 'Como ficaria uma automação para a barbearia',
    automationDescription:
      'Mensagens automáticas para diminuir faltas e manter a cadeira ocupada.',
    automationHighlights: [
      'Lembrete automático horas antes do horário marcado para evitar esquecimentos',
      'Relatório semanal de atendimentos, planos ativos e cobranças gentis de mensalidade',
      'Aviso automático para clientes que passaram do prazo habitual de retorno',
    ],
    extraSeoSection: {
      title: 'Site para barbearia em 2027: agendamento que o cliente faz sozinho',
      paragraphs: [
        'Quem procura barbearia no Google quer três coisas antes de chamar: ver o trabalho, saber o preço e marcar o horário. Um site para barbearia junta isso numa página só — fotos dos cortes, serviços com valores, endereço, horário de funcionamento e o botão de agendamento sempre à mão, no celular.',
        'Em 2027, a diferença não é só ter site: é o cliente conseguir marcar sem depender de resposta no WhatsApp. Com agendamento online, ele escolhe o serviço, o profissional e o horário livre, e a barbearia recebe tudo organizado. Dá pra ir além: confirmação só após pagamento antecipado pelo Pix ou cartão, lembrete automático antes do horário e um painel (CRM) com a agenda, os clientes e quem faz tempo que não volta.',
        'Isso ataca o problema mais caro da barbearia: o cliente que marca e não aparece. Horário reservado com compromisso vale mais que horário prometido em conversa. E quem pesquisa de madrugada, fora do horário comercial, encontra a informação completa e já deixa o horário marcado — em vez de chamar a próxima barbearia da lista.',
        'A Luccam cria site profissional para barbearias de todos os tamanhos, em Divinópolis, na região e online para todo o Brasil: página rápida no celular, feita para aparecer nas buscas do Google e gerar agendamento e contato pelo WhatsApp. Site a partir de R$ 645 e landing page por R$ 297, sem mensalidade; sistema de agendamento, CRM e automação são sob consulta, conforme o que a sua barbearia precisa. Orçamento gratuito, sem compromisso.',
      ],
    },
    faqs: [
      {
        question: 'O agendamento online está incluído na landing page de R$ 297?',
        answer:
          'Na landing page de R$ 297 entra o botão direto de WhatsApp. Agendamento online integrado é combinado à parte ou no site profissional, com valor fechado antes de começar.',
      },
      {
        question: 'A barbearia precisa já ter fotos prontas?',
        answer:
          'Fotos reais do espaço e dos cortes ajudam muito. Se já tiver, adianta; caso precise produzir, combinamos antes.',
      },
      {
        question: 'Quanto tempo leva para ficar pronto?',
        answer:
          'A landing page fica pronta em menos de 24 horas após aprovação e envio do material. Site completo com agendamento tem prazo definido no orçamento.',
      },
      {
        question: 'Quanto custa um site para barbearia?',
        answer:
          'Landing page R$ 297 sem mensalidade, site completo a partir de R$ 645; agendamento online, pagamento antecipado e CRM sob consulta. Orçamento gratuito, valor final definido antes de começar.',
      },
      {
        question: 'Site para barbearia precisa de agendamento online?',
        answer:
          'Não é obrigatório, mas é o que mais ajuda: o cliente marca sozinho a qualquer hora. Pode começar só com site + botão de WhatsApp e adicionar depois.',
      },
      {
        question: 'Dá para o cliente pagar antes de confirmar o horário?',
        answer:
          'Dá, Pix ou cartão, com aviso claro antes de pagar. Reduz falta de quem marca e não aparece.',
      },
      {
        question: 'O site funciona bem no celular?',
        answer:
          'Sim, feito primeiro para o celular: rápido, botões de agendamento e WhatsApp sempre visíveis.',
      },
      {
        question: 'Um site ajuda a barbearia a aparecer no Google?',
        answer:
          'Ajuda a ser encontrada com página própria, serviços, endereço e horário organizados. Ninguém pode prometer posição no Google.',
      },
    ],
    whatsappMessage:
      'Olá, Lucca! Tenho uma barbearia e vi o modelo no seu site. Quero pedir um orçamento gratuito para o meu negócio.',
  },
  {
    slug: 'clinicas',
    name: 'Clínicas',
    shortDescription:
      'Agendamento de consulta, apresentação de especialidades, convênios atendidos e localização clara.',
    keywords: [
      'clinica',
      'clinicas',
      'consultorio',
      'dentista',
      'odontologia',
      'medicina',
      'medico',
      'estetica',
      'fisioterapia',
      'psicologia',
      'saude',
    ],
    seoTitle: 'Site para Clínicas e Consultórios | Lucca Miranda',
    seoDescription:
      'Modelo de site para clínicas e consultórios: agendamento de consulta, especialidades, convênios, CRM e automação. Orçamento gratuito.',
    h1: 'Site para clínicas e consultórios',
    subtitle:
      'Modelo para clínicas médicas, odontológicas, de estética e saúde passarem segurança antes da primeira consulta e organizarem o agendamento.',
    siteSections: [
      'Apresentação da clínica, equipe profissional e registros de conselho',
      'Página ou blocos claros com especialidades, exames e procedimentos',
      'Relação de convênios atendidos e atendimento particular',
      'Botão de agendamento de consulta pelo WhatsApp ou formulário',
      'Endereço, estacionamento/referência, horário e mapa integrado',
      'Perguntas frequentes sobre preparo, documentos e confirmação de horário',
    ],
    options: [
      {
        title: 'Landing page profissional',
        price: 'R$ 297 · pagamento único, sem mensalidade',
        description:
          'Página única clara com especialidade principal, localização, horário e agendamento pelo WhatsApp. Pronta em menos de 24h após aprovação e material.',
        to: '/landing-page',
      },
      {
        title: 'Site profissional',
        price: 'a partir de R$ 645 · sem mensalidade inicial',
        description:
          'Site completo com páginas por especialidade, corpo clínico, convênios, orientações ao paciente e estrutura preparada para buscas no Google.',
        to: '/criacao-de-sites',
      },
    ],
    mainFeatureTitle: 'Agendamento de consulta + apresentação de especialidades e convênios',
    mainFeatureDescription:
      'O paciente encontra a clínica no Google, confirma se a especialidade e o convênio dele são atendidos e já chama a recepção no WhatsApp para marcar.',
    mainFeatureHighlights: [
      'Evita perguntas repetidas na recepção sobre convênio, endereço e horário',
      'Passa confiança profissional antes do contato inicial',
      'Layout limpo, acessível e fácil de ler no celular',
    ],
    crmTitle: 'Como ficaria um CRM para a sua clínica',
    crmDescription:
      'Sob consulta conforme o projeto (orçamento gratuito). Organiza o contato comercial e o retorno de pacientes interessados.',
    crmHighlights: [
      'Registro de pacientes que pediram orçamento de procedimento ou avaliação',
      'Follow-up organizado para retornos semestrais e avaliações em aberto',
      'Histórico de solicitações por especialidade ou unidade',
    ],
    automationTitle: 'Como ficaria uma automação para a clínica',
    automationDescription:
      'Fluxos práticos para apoiar a recepção e reduzir faltas em consultas.',
    automationHighlights: [
      'Confirmação automática de consulta no dia anterior com endereço e orientações',
      'Organização automática das fichas de pré-cadastro vindas de formulários do site',
      'Mensagem pós-atendimento pedindo avaliação da experiência no Google',
    ],
    faqs: [
      {
        question: 'Serve para consultório individual ou clínica com vários profissionais?',
        answer:
          'Serve para ambos. Para um consultório ou procedimento específico, a landing page de R$ 297 resolve bem; para várias especialidades e profissionais, o site profissional é o indicado.',
      },
      {
        question: 'Posso listar convênios e especialidades separados?',
        answer:
          'Sim. Organizamos os blocos para o paciente identificar rapidamente o que procura antes de chamar no WhatsApp.',
      },
      {
        question: 'Quanto custa e qual o prazo?',
        answer:
          'Landing page por R$ 297 (pronta em menos de 24h após aprovação e material) e site profissional a partir de R$ 645 com prazo fechado no orçamento gratuito.',
      },
    ],
    whatsappMessage:
      'Olá, Lucca! Tenho uma clínica/consultório e vi o modelo no seu site. Quero pedir um orçamento gratuito.',
  },
  {
    slug: 'advogados',
    name: 'Advogados',
    shortDescription:
      'Página de áreas de atuação sóbria, sem promessa de resultado e com contato qualificado pelo WhatsApp.',
    keywords: [
      'advogado',
      'advogados',
      'advocacia',
      'escritorio',
      'juridico',
      'oab',
      'direito',
    ],
    seoTitle: 'Site para Advogados e Escritórios | Lucca Miranda',
    seoDescription:
      'Modelo de site para advogados e escritórios de advocacia: apresentação sóbria, áreas de atuação, CRM, automação e contato qualificado. Orçamento gratuito.',
    h1: 'Site para advogados',
    subtitle:
      'Modelo sóbrio e informativo para escritórios e advogados apresentarem suas áreas de atuação e receberem contato pelo WhatsApp, respeitando a ética da profissão.',
    siteSections: [
      'Apresentação institucional do advogado ou escritório e registro na OAB',
      'Áreas de atuação descritas de forma objetiva e estritamente informativa',
      'Cidade, região de atuação e disponibilidade de atendimento online',
      'Canal direto de contato pelo WhatsApp e formulário para consulta',
      'Endereço, horário de atendimento e perguntas frequentes informativas',
    ],
    options: [
      {
        title: 'Landing page para advogados',
        price: 'R$ 297 · pagamento único, sem mensalidade',
        description:
          'Página única sóbria com apresentação, áreas de atuação, horário e WhatsApp. Pronta em menos de 24h após aprovação e material.',
        to: '/landing-page-para-advogados',
      },
      {
        title: 'Site profissional para escritório',
        price: 'a partir de R$ 645 · sem mensalidade inicial',
        description:
          'Para escritórios com sócios, várias áreas de atuação e páginas informativas dedicadas a cada frente jurídica.',
        to: '/criacao-de-sites',
      },
    ],
    mainFeatureTitle: 'Página de áreas de atuação sóbria, sem promessa de resultado',
    mainFeatureDescription:
      'Estrutura alinhada às normas de publicidade da advocacia: sem mercantilização, sem chamadas sensacionalistas e sem promessa de causa ganha — focada em clareza e contato qualificado.',
    mainFeatureHighlights: [
      'Comunicação discreta, confiável e objetiva',
      'Facilita que o cliente informe o assunto antes da conversa',
      'Presença organizada para quem pesquisa o nome do escritório no Google',
    ],
    crmTitle: 'Como ficaria um CRM para o seu escritório',
    crmDescription:
      'Sob consulta conforme o projeto (orçamento gratuito). Organiza atendimentos iniciais e propostas de honorários.',
    crmHighlights: [
      'Registro de consultas iniciais por área do direito e origem do contato',
      'Acompanhamento de propostas de honorários enviadas e prazos de retorno',
      'Histórico centralizado para evitar perda de informações entre sócios',
    ],
    automationTitle: 'Como ficaria uma automação para o escritório',
    automationDescription:
      'Apoio operacional discreto para triagem inicial e organização de agenda.',
    automationHighlights: [
      'Conferência automática de formulários do site organizando cidade e assunto no painel',
      'Confirmação e lembrete de horário para reuniões presenciais ou por vídeo',
      'Envio automático por e-mail da lista de documentos iniciais após agendamento',
    ],
    faqs: [
      {
        question: 'O modelo respeita as regras de publicidade da OAB?',
        answer:
          'Sim. Todo o conteúdo é estruturado com tom sóbrio, informativo e discreto, sem promessa de resultado, sem mercantilização e sem captação indevida.',
      },
      {
        question: 'Qual a diferença entre a landing page e o site completo para advocacia?',
        answer:
          'A landing page (R$ 297) concentra tudo em uma página direta. O site profissional (a partir de R$ 645) permite páginas separadas para sócios e cada área de atuação.',
      },
      {
        question: 'Em quanto tempo fica pronto?',
        answer:
          'A landing page fica pronta em menos de 24 horas após aprovação e envio do material. O site completo tem prazo fechado no orçamento gratuito.',
      },
    ],
    whatsappMessage:
      'Olá, Lucca! Sou advogado(a) e vi o modelo no seu site. Gostaria de um orçamento gratuito para o meu escritório.',
    extraLink: {
      to: '/landing-page-para-advogados',
      label: 'Ver página dedicada: Landing page para advogados',
    },
  },
  {
    slug: 'lojas',
    name: 'Lojas',
    shortDescription:
      'Catálogo organizado com fotos e preços, compra online ou pedido pelo WhatsApp sem depender só do Instagram.',
    keywords: [
      'loja',
      'lojas',
      'comercio',
      'varejo',
      'roupa',
      'roupas',
      'calcados',
      'ecommerce',
      'e-commerce',
      'produtos',
      'catalogo',
    ],
    seoTitle: 'Site e Catálogo para Lojas | Lucca Miranda',
    seoDescription:
      'Modelo de site e loja virtual para comércios e varejo: catálogo com produtos, pedido pelo WhatsApp ou pagamento online, CRM e automação. Orçamento gratuito.',
    h1: 'Site e loja virtual para lojas',
    subtitle:
      'Modelo para lojas de roupas, calçados, presentes e varejo organizarem produtos com foto e preço e venderem pelo WhatsApp ou checkout online.',
    siteSections: [
      'Vitrine inicial com destaques, novidades e categorias da loja',
      'Páginas de produto com fotos, descrição, variações e preço claro',
      'Carrinho de compras ou botão direto para pedir pelo WhatsApp',
      'Regras de entrega, retirada na loja e formas de pagamento',
      'Horário de funcionamento, endereço físico (quando houver) e mapa',
    ],
    options: [
      {
        title: 'Landing page profissional',
        price: 'R$ 297 · pagamento único, sem mensalidade',
        description:
          'Ideal para destacar uma linha principal, campanha sazonal ou apresentar a loja física e levar o cliente ao WhatsApp. Pronta em menos de 24h.',
        to: '/landing-page',
      },
      {
        title: 'Site profissional',
        price: 'a partir de R$ 645 · sem mensalidade inicial',
        description:
          'Vitrine institucional com apresentação da loja, catálogo de categorias, localização e atendimento direto no WhatsApp.',
        to: '/criacao-de-sites',
      },
      {
        title: 'Loja virtual completa',
        price: 'a partir de R$ 1.200 · mensalidade conforme o projeto',
        description:
          'E-commerce completo com carrinho, pagamento online (Pix e cartão), gestão de produtos e painel para acompanhar pedidos.',
        to: '/loja-virtual',
      },
    ],
    mainFeatureTitle: 'Catálogo com produtos e compra/pedido pelo WhatsApp ou loja virtual',
    mainFeatureDescription:
      'Em vez de responder dezenas de mensagens perguntando preço e tamanho no Instagram, o cliente navega pelo catálogo organizado e já envia o pedido pronto ou paga online.',
    mainFeatureHighlights: [
      'Funciona para estoque próprio ou venda sob encomenda',
      'Experiência fluida no celular para compartilhar links nos stories e anúncios',
      'Centraliza produtos e reduz atendimento manual repetitivo',
    ],
    crmTitle: 'Como ficaria um CRM para a sua loja',
    crmDescription:
      'Sob consulta conforme o projeto (orçamento gratuito). Organiza clientes recorrentes, pedidos e pós-venda.',
    crmHighlights: [
      'Cadastro de clientes com histórico de compras, tamanhos e preferências',
      'Acompanhamento de carrinhos ou pedidos iniciados no WhatsApp',
      'Datas de aniversário e clientes VIP para envio de novidades',
    ],
    automationTitle: 'Como ficaria uma automação para a loja',
    automationDescription:
      'Rotinas simples para acompanhar pedidos e reativar clientes da base.',
    automationHighlights: [
      'Organização automática de novos pedidos em planilha ou painel de separação',
      'Programação de posts com novidades e categorias da loja nas redes sociais',
      'Retomada de orçamentos ou pedidos parados no WhatsApp',
    ],
    faqs: [
      {
        question: 'Dá para começar com poucos produtos ou sem estoque?',
        answer:
          'Sim. Você pode começar com os produtos principais ou trabalhar sob encomenda com prazo claro de entrega, e expandir o catálogo depois.',
      },
      {
        question: 'Preciso ter loja física?',
        answer:
          'Não. O modelo atende tanto lojas físicas que querem vender mais na cidade quanto lojas 100% online.',
      },
      {
        question: 'Qual opção escolher: catálogo no site ou loja virtual?',
        answer:
          'Se você fecha tudo na conversa do WhatsApp, um site ou landing page já resolve. Se quer carrinho e pagamento online direto, o caminho é a loja virtual (a partir de R$ 1.200).',
      },
    ],
    whatsappMessage:
      'Olá, Lucca! Tenho uma loja e vi o modelo no seu site. Quero pedir um orçamento gratuito para vender melhor pela internet.',
  },
];

export const NICHES: NicheData[] = [
  ...BASE_NICHES,
  ...EXTRA_NICHES_1,
  ...EXTRA_NICHES_2,
  ...EXTRA_NICHES_3,
  ...EXTRA_NICHES_4,
  ...EXTRA_NICHES_5,
];

export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export const ALPHABETICAL_NICHES: NicheData[] = [...NICHES].sort((a, b) =>
  a.name.localeCompare(b.name, 'pt-BR')
);

function scoreTokenMatch(token: string, niche: NicheData): number {
  const name = normalizeSearchText(niche.name);
  const slug = normalizeSearchText(niche.slug);
  const keywords = niche.keywords.map(normalizeSearchText);

  let best = 0;

  // Name / slug exact or prefix match
  if (name === token || slug === token) return 100;
  if (name.startsWith(token) || slug.startsWith(token)) best = Math.max(best, 90);
  else if (name.includes(token) || token.includes(name)) best = Math.max(best, 75);

  // Fuzzy match on name words (e.g. "pizaria" -> "pizzarias")
  if (token.length >= 4) {
    const maxDist = token.length >= 7 ? 2 : 1;
    for (const word of name.split(' ')) {
      const dist = levenshtein(token, word);
      if (dist <= maxDist) {
        best = Math.max(best, 85 - dist * 10);
      }
      if (word.length >= 4 && Math.abs(word.length - token.length) <= 2) {
        const prefixDist = levenshtein(token, word.slice(0, token.length + 1));
        if (prefixDist <= 1) best = Math.max(best, 80);
      }
    }
  }

  // Keyword match (lower priority than primary name/slug match)
  for (const kw of keywords) {
    if (kw === token) best = Math.max(best, 50);
    else if (kw.includes(token) || token.includes(kw)) best = Math.max(best, 35);
    else if (token.length >= 4) {
      const maxDist = token.length >= 7 ? 2 : 1;
      const dist = levenshtein(token, kw);
      if (dist <= maxDist) best = Math.max(best, 30 - dist * 5);
    }
  }

  return best;
}

export function searchNiches(query: string): NicheData[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return ALPHABETICAL_NICHES;

  const tokens = normalizedQuery.split(' ').filter(Boolean);

  return ALPHABETICAL_NICHES.map((niche) => {
    const scores = tokens.map((t) => scoreTokenMatch(t, niche));
    const matchedAll = scores.every((s) => s > 0);
    const totalScore = matchedAll ? scores.reduce((acc, s) => acc + s, 0) : 0;
    return { niche, totalScore };
  })
    .filter((item) => item.totalScore > 0)
    .sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      return a.niche.name.localeCompare(b.niche.name, 'pt-BR');
    })
    .map((item) => item.niche);
}

export function getNicheBySlug(slug: string): NicheData | undefined {
  return NICHES.find((niche) => niche.slug === slug);
}
