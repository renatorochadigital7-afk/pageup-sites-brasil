export type Project = {
  name: string;
  url: string;
  image: string;
  imageKind?: "website" | "photo";
  category: string;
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
    finePrint: string;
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
    name: "Lead Odonto",
    url: "https://www.leadodonto.com.br/",
    image: "lead-odonto-20261113.webp",
    category: "Marketing para odontologia",
  },
  {
    name: "AME Ar-Condicionado",
    url: "https://www.amearcondicionado.com.br/",
    image: "ame-ar-condicionado-20261218.webp",
    imageKind: "photo",
    category: "Climatização · Porto Alegre",
  },
  {
    name: "Ponte São João",
    url: "https://www.pontesaojoao.com.br/",
    image: "ponte-sao-joao-20261116.webp",
    category: "Clínica odontológica · Jundiaí",
  },
  {
    name: "Smile More Clinic",
    url: "https://www.smilemoreporto.pt/",
    image: "smile-more-20261113.webp",
    category: "Odontologia · Porto, Portugal",
  },
  {
    name: "Vita Sorriso Implantes",
    url: "https://vitaodontoimplantes.com.br/",
    image: "vita-sorriso-20261113.webp",
    category: "Odontologia · Implantes",
  },
  {
    name: "Moov Vídeo",
    url: "https://www.moovvideo.com/",
    image: "moov-video-20261113.webp",
    category: "Vídeo · 3D imobiliário",
  },
  {
    name: "M Films",
    url: "https://www.mfilms.com.br/",
    image: "m-films-20261113.webp",
    category: "Películas automotivas e arquitetônicas",
  },
  {
    name: "Agency Ads",
    url: "https://agencyads.com.br/",
    image: "agency-ads-20261113.webp",
    category: "Marketing · Tráfego pago",
  },
  {
    name: "Marckenna Paraguay",
    url: "https://www.marckennapy.com/",
    image: "marckenna-py-20261113.webp",
    category: "Quiosques · Espaços comerciais",
  },
  {
    name: "Workfreela",
    url: "https://www.workfreela.com.br/",
    image: "workfreela-20261113.webp",
    category: "Marketplace · Freelancers",
  },
  {
    name: "Agência Digital Rocha",
    url: "https://www.agenciadigitalrocha.com.br/",
    image: "agencia-digital-rocha-20261113.webp",
    category: "Agência digital · Tráfego pago",
  },
  {
    name: "Hard Metal",
    url: "https://www.hardmetal.com.br/",
    image: "hard-metal-20261219.webp",
    imageKind: "photo",
    category: "Serralheria · Porto Alegre",
  },
];

const brPlans: Plan[] = [
  {
    name: "Landing page",
    price: "400",
    label: "Página única",
    description: "Página única e objetiva para capturar mais clientes.",
    features: ["1 página focada em conversão", "Mensagem clara e direta", "Ideal para campanhas e captação"],
    message: "Olá! Tenho interesse no plano Landing page (página única) de R$ 400. Podemos conversar?",
  },
  {
    name: "Site de até 6 seções",
    price: "600",
    label: "Até 6 seções",
    description: "Um site em uma única página, organizado em até 6 seções para apresentar sua empresa.",
    features: ["Até 6 seções em uma única página", "Espaço para apresentar serviços e informações", "Design rápido, seguro e responsivo"],
    message: "Olá! Tenho interesse no plano Site de até 6 seções, por R$ 600. Podemos conversar?",
  },
  {
    name: "Site completo de até 6 páginas",
    price: "1.200",
    label: "Até 6 páginas",
    description: "Site completo com até 6 páginas para apresentar sua empresa.",
    features: ["Até 6 páginas completas para apresentar a empresa", "Mais espaço para serviços e informações", "Site rápido, seguro e responsivo"],
    message: "Olá! Tenho interesse no plano Site completo de até 6 páginas, por R$ 1.200. Podemos conversar?",
    featured: true,
  },
];

export const pageCopy: PageCopy = {
  htmlLang: "pt-BR",
  title: "PageUp Sites — Criação de sites para sua marca",
  description: "Sites modernos, rápidos e responsivos para apresentar sua empresa. Conheça os projetos reais da PageUp e encontre o plano certo para seu negócio.",
  nav: { projects: "Projetos", plans: "Planos", process: "Como funciona", contact: "Fale com a PageUp" },
  hero: {
    eyebrow: "Sites e landing pages · Brasil",
    titleStart: "Sites para",
    titleEmphasis: "sua marca.",
    description: "A PageUp cria sites e landing pages profissionais, responsivos e pensados para apresentar o valor do seu negócio.",
    primaryCta: "Ver projetos",
    secondaryCta: "Chamar no WhatsApp",
    featuredLabel: "PageUp Sites",
    priceLabel: "Sites a partir de",
    projectCountLabel: "projetos reais",
    scrollHint: "Explore o portfólio",
    alt: "Apresentação da marca PageUp Sites e dos serviços profissionais de sites e landing pages",
  },
  portfolio: {
    eyebrow: "Projetos PageUp · Brasil",
    title: "Trabalho real.\nMarcas em cena.",
    description: "Cada negócio pede um jeito próprio de se apresentar. Veja alguns sites e projetos criados pela PageUp.",
    cardAction: "Ver projeto",
    closing: "Sua marca pode ser a próxima.",
    contactAction: "Vamos conversar",
  },
  plans: {
    eyebrow: "Planos para o seu momento",
    title: "Um bom começo para cada negócio.",
    description: "Três opções para sua empresa, com preços em reais: landing page, site de até 6 seções ou site completo de até 6 páginas.",
    currency: "R$",
    priceCaption: "valor do plano",
    choosePlan: "Quero este plano",
    finePrint: "Sem cobrança antes da entrega do serviço.",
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
      { number: "01", title: "Escolha seu plano", description: "Escolha entre uma landing page, um site de até seis seções ou um site completo de até seis páginas." },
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
    shortMessage: "Olá! Vi o site da PageUp Sites Brasil e quero conversar sobre um site para minha empresa.",
    reassurance: "Atendimento direto, sem compromisso de fechar agora.",
  },
  footer: {
    tagline: "Sites para marcas reais.",
    navigation: "Navegação",
    rights: "PageUp Sites. Todos os direitos reservados.",
  },
  plansData: brPlans,
};

export function getPortfolio(): Project[] {
  const featuredProject = portfolio.find((project) => project.name === "Lead Odonto");
  return featuredProject
    ? [featuredProject, ...portfolio.filter((project) => project !== featuredProject)]
    : portfolio;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/5577988180629?text=${encodeURIComponent(message)}`;
}
