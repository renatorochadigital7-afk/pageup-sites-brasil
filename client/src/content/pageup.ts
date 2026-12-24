export type Locale = "br" | "pt";

export type Project = {
  name: string;
  url: string;
  image: string;
  imageKind?: "website" | "photo";
  category: Record<Locale, string>;
};

export type Plan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  message: string;
  label: string;
  featured?: boolean;
};

export type PageCopy = {
  htmlLang: string;
  title: string;
  description: string;
  nav: { projects: string; plans: string; process: string; contact: string };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleEmphasis: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    featuredLabel: string;
    priceLabel: string;
    projectCountLabel: string;
    scrollHint: string;
    alt: string;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    description: string;
    cardAction: string;
    closing: string;
    contactAction: string;
  };
  plans: {
    eyebrow: string;
    title: string;
    description: string;
    currency: string;
    priceCaption: string;
    choosePlan: string;
    includedEyebrow: string;
    includedTitle: string;
    includedDescription: string;
    included: string[];
    note: string;
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: { number: string; title: string; description: string }[];
    imageAlt: string;
    imageCaption: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    shortMessage: string;
    reassurance: string;
  };
  footer: { tagline: string; navigation: string; rights: string };
  plansData: Plan[];
};

export const portfolio: Project[] = [
  {
    name: "AME Ar-Condicionado",
    url: "https://www.amearcondicionado.com.br/",
    image: "ame-ar-condicionado-20261218.webp",
    imageKind: "photo",
    category: { br: "Climatização · Porto Alegre", pt: "Climatização · Porto Alegre" },
  },
  {
    name: "Ponte São João",
    url: "https://www.pontesaojoao.com.br/",
    image: "ponte-sao-joao-20261116.webp",
    category: { br: "Odontologia · Implantes", pt: "Medicina dentária · Implantes" },
  },
  {
    name: "Smile More Clinic",
    url: "https://www.smilemoreporto.pt/",
    image: "smile-more-20261113.webp",
    category: { br: "Medicina dentária · Porto", pt: "Medicina dentária · Porto" },
  },
  {
    name: "Vita Sorriso Implantes",
    url: "https://vitaodontoimplantes.com.br/",
    image: "vita-sorriso-20261113.webp",
    category: { br: "Odontologia · Implantes", pt: "Medicina dentária · Implantes" },
  },
  {
    name: "Lead Odonto",
    url: "https://www.leadodonto.com.br/",
    image: "lead-odonto-20261113.webp",
    category: { br: "Marketing odontológico", pt: "Marketing dentário" },
  },
  {
    name: "Moov Vídeo",
    url: "https://www.moovvideo.com/",
    image: "moov-video-20261113.webp",
    category: { br: "Vídeo · 3D imobiliário", pt: "Vídeo · 3D imobiliário" },
  },
  {
    name: "M Films",
    url: "https://www.mfilms.com.br/",
    image: "m-films-20261113.webp",
    category: { br: "Películas automotivas e arquitetônicas", pt: "Películas automóveis e para edifícios" },
  },
  {
    name: "Agency Ads",
    url: "https://agencyads.com.br/",
    image: "agency-ads-20261113.webp",
    category: { br: "Marketing · Tráfego pago", pt: "Marketing · Publicidade online" },
  },
  {
    name: "Marckenna Paraguay",
    url: "https://www.marckennapy.com/",
    image: "marckenna-py-20261113.webp",
    category: { br: "Quiosques · Espaços comerciais", pt: "Quiosques · Espaços comerciais" },
  },
  {
    name: "Workfreela",
    url: "https://www.workfreela.com.br/",
    image: "workfreela-20261113.webp",
    category: { br: "Marketplace · Freelancers", pt: "Plataforma · Profissionais independentes" },
  },
  {
    name: "Agência Digital Rocha",
    url: "https://www.agenciadigitalrocha.com.br/",
    image: "agencia-digital-rocha-20261113.webp",
    category: { br: "Agência digital · Tráfego pago", pt: "Agência digital · Publicidade online" },
  },
  {
    name: "Hard Metal",
    url: "https://www.hardmetal.com.br/",
    image: "hard-metal-20261219.webp",
    imageKind: "photo",
    category: { br: "Serralheria · Porto Alegre", pt: "Serralharia · Porto Alegre" },
  },
];

const brPlans: Plan[] = [
  {
    name: "Landing Page",
    price: "400",
    label: "Presença objetiva",
    description: "Página única e objetiva para capturar mais clientes.",
    features: ["1 página focada em conversão", "Mensagem clara e direta", "Ideal para campanhas e captação"],
    message: "Olá! Tenho interesse no plano Landing Page (página única) de R$ 400. Podemos conversar?",
  },
  {
    name: "OnePage",
    price: "600",
    label: "Página única",
    description: "Uma página completa para apresentar sua empresa, organizada em até 6 seções.",
    features: ["Até 6 seções em uma única página", "Espaço para apresentar serviços e informações", "Design rápido, seguro e responsivo"],
    message: "Olá! Tenho interesse no plano OnePage, de até 6 seções, por R$ 600. Podemos conversar?",
  },
  {
    name: "Site Institucional",
    price: "1.200",
    label: "Presença completa",
    description: "Site institucional com até 6 páginas completas para apresentar sua empresa.",
    features: ["Até 6 páginas completas para apresentar a empresa", "Mais espaço para serviços e informações", "Site rápido, seguro e responsivo"],
    message: "Olá! Tenho interesse no plano Site Institucional, de até 6 páginas completas, por R$ 1.200. Podemos conversar?",
    featured: true,
  },
];

const ptPlans: Plan[] = [
  {
    name: "Landing page",
    price: "200",
    label: "Alta conversão",
    description: "Uma página de alta conversão, pensada para apresentar a sua oferta e gerar contactos.",
    features: ["Página única com chamada à ação clara", "Design responsivo e formulário de contacto", "Alojamento gratuito na Vercel"],
    message: "Olá! Tenho interesse na landing page da PageUp Sites Portugal, por €200. Podemos conversar?",
  },
  {
    name: "OnePage",
    price: "300",
    label: "Página única",
    description: "Uma página completa para apresentar a sua empresa, organizada em até seis secções.",
    features: ["Até seis secções numa única página", "Design responsivo e navegação fluida", "Alojamento gratuito na Vercel"],
    message: "Olá! Tenho interesse no plano OnePage da PageUp Sites Portugal, por €300. Podemos conversar?",
  },
  {
    name: "Website institucional",
    price: "500",
    label: "Presença completa",
    description: "Até seis páginas completas para apresentar a empresa, os serviços e facilitar o contacto com os seus clientes.",
    features: ["Até seis páginas completas", "Design responsivo e SEO de base", "Alojamento gratuito na Vercel"],
    message: "Olá! Tenho interesse no website institucional da PageUp Sites Portugal, por €500. Podemos conversar?",
    featured: true,
  },
];

export const pageContent: Record<Locale, PageCopy> = {
  br: {
    htmlLang: "pt-BR",
    title: "PageUp Sites — Sua marca merece ser lembrada",
    description: "Sites modernos, rápidos e responsivos para apresentar sua empresa e transformar a primeira impressão em novas oportunidades.",
    nav: { projects: "Projetos", plans: "Soluções", process: "Como funciona", contact: "Fale com a PageUp" },
    hero: {
      eyebrow: "Desenvolvimento web · Landing pages · Conversão",
      titleStart: "Sua marca merece",
      titleEmphasis: "ser lembrada.",
      description: "Sites modernos, rápidos e responsivos, pensados para apresentar sua empresa e transformar a primeira impressão em novas oportunidades.",
      primaryCta: "Conheça os projetos",
      secondaryCta: "Fale pelo WhatsApp",
      featuredLabel: "Projeto em destaque",
      priceLabel: "Projetos a partir de",
      projectCountLabel: "projetos reais",
      scrollHint: "Role para conhecer",
      alt: "Captura de um website real criado pela PageUp.",
    },
    portfolio: {
      eyebrow: "Portfólio PageUp Sites",
      title: "Projetos reais.\nIdeias em movimento.",
      description: "Cada negócio tem uma história diferente. Estes são alguns dos sites que a PageUp criou para colocá-las no mundo.",
      cardAction: "Ver projeto",
      closing: "Tem um projeto em mente?",
      contactAction: "Vamos tirar do papel",
    },
    plans: {
      eyebrow: "Escolha seu próximo passo",
      title: "O plano certo para o seu momento.",
      description: "Três soluções para apresentar seu negócio com presença e clareza na internet.",
      currency: "R$",
      priceCaption: "valor do plano",
      choosePlan: "Quero este plano",
      includedEyebrow: "Em todos os planos",
      includedTitle: "O essencial para colocar seu site no ar.",
      includedDescription: "O site é preparado para funcionar bem em diferentes telas, com hospedagem e publicação incluídas.",
      included: ["Rápido, seguro e responsivo", "Hospedagem grátis na Vercel", "Deploy grátis com GitHub"],
      note: "Você paga após o serviço, no momento da migração para o domínio.",
    },
    process: {
      eyebrow: "Sem complicação",
      title: "Da ideia à presença\ndigital profissional.",
      description: "Um caminho simples para começar a construir a presença online da sua empresa.",
      steps: [
        { number: "01", title: "Escolha seu plano", description: "Escolha entre uma Landing Page, uma OnePage de até seis seções ou um Site Institucional completo." },
        { number: "02", title: "Alinhe os detalhes", description: "Converse com a PageUp sobre o objetivo, o conteúdo e o domínio do seu site." },
        { number: "03", title: "Coloque seu negócio online", description: "Apresente sua empresa com uma presença digital profissional." },
      ],
      imageAlt: "Diagrama visual com as três etapas do processo de criação de um site.",
      imageCaption: "Um processo simples, com acompanhamento direto.",
    },
    contact: {
      eyebrow: "Seu próximo passo começa aqui",
      title: "Vamos criar algo que represente a sua marca?",
      description: "Conte um pouco sobre sua empresa. A gente conversa sobre o objetivo, o conteúdo e o plano ideal.",
      cta: "Fale com a PageUp no WhatsApp",
      shortMessage: "Olá! Quero conversar sobre um site para minha empresa. Meu objetivo é ",
      reassurance: "Atendimento direto, sem compromisso de fechar agora.",
    },
    footer: { tagline: "Sites que impulsionam negócios.", navigation: "Navegação", rights: "PageUp Sites. Todos os direitos reservados." },
    plansData: brPlans,
  },
  pt: {
    htmlLang: "pt-PT",
    title: "PageUp Sites Portugal — Websites para a sua empresa",
    description: "Websites modernos, rápidos e responsivos para dar visibilidade à sua marca e gerar contactos.",
    nav: { projects: "Projetos", plans: "Soluções", process: "Como funciona", contact: "Fale connosco" },
    hero: {
      eyebrow: "Design digital · Criação de websites · Experiências digitais",
      titleStart: "A sua marca merece",
      titleEmphasis: "ser lembrada.",
      description: "Somos uma empresa brasileira, agora também a trabalhar com negócios em Portugal. Criamos websites modernos, rápidos e responsivos para dar visibilidade à sua marca e gerar contactos.",
      primaryCta: "Ver projetos",
      secondaryCta: "Pedir proposta",
      featuredLabel: "Projeto em destaque",
      priceLabel: "Websites a partir de",
      projectCountLabel: "websites reais",
      scrollHint: "Desça para conhecer",
      alt: "Captura de um website real criado pela PageUp.",
    },
    portfolio: {
      eyebrow: "Projetos PageUp Sites",
      title: "Websites reais.\nNegócios com presença.",
      description: "Cada empresa tem uma história própria. Estes são alguns dos websites que a PageUp criou para a apresentar ao mundo.",
      cardAction: "Ver website",
      closing: "Tem um projeto em mente?",
      contactAction: "Fale-nos da sua ideia",
    },
    plans: {
      eyebrow: "Encontre a solução certa",
      title: "A solução certa para o seu negócio.",
      description: "Escolha entre uma landing page, uma OnePage com até seis secções ou um website institucional. Todas as soluções incluem alojamento gratuito.",
      currency: "€",
      priceCaption: "valor do plano",
      choosePlan: "Pedir proposta",
      includedEyebrow: "Incluído em todas as soluções",
      includedTitle: "O essencial para publicar o seu website.",
      includedDescription: "Alojamento e publicação incluídos, com um website rápido e adaptado a todos os ecrãs.",
      included: ["Website rápido e responsivo", "Alojamento gratuito na Vercel", "Publicação com GitHub"],
      note: "O alojamento está incluído sem custos. O domínio próprio e serviços externos, se necessários, poderão ter custos.",
    },
    process: {
      eyebrow: "Sem complicações",
      title: "Da ideia a uma presença\ndigital profissional.",
      description: "Um processo simples, com acompanhamento próximo desde a primeira conversa até à publicação.",
      steps: [
        { number: "01", title: "Escolha a solução", description: "Indique se procura uma landing page, uma OnePage ou um website institucional." },
        { number: "02", title: "Partilhe os detalhes", description: "Conte-nos o que pretende apresentar e quais as funcionalidades de que precisa." },
        { number: "03", title: "Dê vida ao projeto", description: "Receba a proposta e avance para uma presença digital profissional." },
      ],
      imageAlt: "Diagrama visual com as três etapas do processo de criação de um website.",
      imageCaption: "Acompanhamento próximo, do primeiro contacto à publicação.",
    },
    contact: {
      eyebrow: "O seu próximo passo começa aqui",
      title: "Vamos criar algo que represente a sua marca?",
      description: "Partilhe algumas informações. A PageUp entrará em contacto para perceber o que procura e apresentar as opções mais adequadas.",
      cta: "Fale com a PageUp no WhatsApp",
      shortMessage: "Olá! Vi o site da PageUp Sites Portugal e gostaria de falar sobre o meu projeto.",
      reassurance: "Sem compromisso nesta primeira conversa.",
    },
    footer: { tagline: "Websites que fazem a sua marca crescer.", navigation: "Navegação", rights: "PageUp Sites. Todos os direitos reservados." },
    plansData: ptPlans,
  },
};

export function getPortfolio(locale: Locale): Project[] {
  const featuredName = locale === "pt" ? "Smile More Clinic" : "Agency Ads";
  const featuredProject = portfolio.find((project) => project.name === featuredName);
  return featuredProject
    ? [featuredProject, ...portfolio.filter((project) => project !== featuredProject)]
    : portfolio;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/5577988180629?text=${encodeURIComponent(message)}`;
}
