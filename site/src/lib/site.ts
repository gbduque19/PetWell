export const SITE = {
  name: "PetWell",
  tagline: "O benefício corporativo pet do Brasil",
  description:
    "PetWell é o primeiro benefício corporativo B2B de serviços para cães do Brasil. Empresas oferecem créditos mensais para banho, tosa e creche em uma rede credenciada de petshops em São Paulo.",
  url: "https://petwell.com.br",
  email: "contato@petwell.com.br",
  phone: "+55 (11) 4000-1234",
  city: "São Paulo, SP",
  social: {
    linkedin: "https://www.linkedin.com/company/petwell",
    instagram: "https://www.instagram.com/petwell",
  },
} as const;

export const NAV_PRIMARY = [
  { label: "Para empresas", href: "/empresas" },
  { label: "Para petshops", href: "/petshops" },
  { label: "Planos", href: "/precos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
] as const;

export type Plan = {
  name: "Basic" | "Plus" | "Premium";
  priceMonthly: number;
  credits: number;
  description: string;
  highlights: string[];
  recommended?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Basic",
    priceMonthly: 59,
    credits: 1,
    description:
      "Ideal para começar. 1 crédito mensal por funcionário, suficiente para um banho ou tosa higiênica no mês.",
    highlights: [
      "1 crédito/mês por funcionário",
      "Banho ou tosa higiênica",
      "Rede credenciada em SP",
      "App para o funcionário",
      "Relatórios básicos para o RH",
    ],
  },
  {
    name: "Plus",
    priceMonthly: 99,
    credits: 3,
    recommended: true,
    description:
      "O mais escolhido. 3 créditos mensais para combinar banho, tosa e dia de creche conforme a rotina do tutor.",
    highlights: [
      "3 créditos/mês por funcionário",
      "Banho, tosa completa e creche (1 dia)",
      "Rede credenciada em SP",
      "App + agendamento prioritário",
      "Dashboard de gestão para o RH",
      "Suporte dedicado",
    ],
  },
  {
    name: "Premium",
    priceMonthly: 149,
    credits: 6,
    description:
      "Para empresas que querem oferecer um benefício completo, com creche recorrente e cuidados estendidos.",
    highlights: [
      "6 créditos/mês por funcionário",
      "Banho, tosa, creche (até 4 dias) e adestramento básico",
      "Rede credenciada premium em SP",
      "Onboarding com workshop pet-friendly",
      "Dashboard completo + API de RH",
      "Customer Success dedicado",
    ],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marina Cordeiro",
    role: "Head de People",
    company: "Loft Engenharia",
    quote:
      "A PetWell virou o benefício mais comentado nas pesquisas internas. Reduzimos em 18% a rotatividade entre os times com pet em casa no primeiro semestre.",
  },
  {
    name: "Ricardo Tanaka",
    role: "Diretor de RH",
    company: "Vexis Tecnologia",
    quote:
      "Buscávamos um diferencial de employer branding que fugisse do óbvio. Conseguimos um benefício de alto impacto a um custo previsível por funcionário ativo.",
  },
  {
    name: "Júlia Mendonça",
    role: "Coordenadora de Cultura",
    company: "Atlas Logística",
    quote:
      "O dashboard de uso facilita o reporting para a diretoria. Em 3 meses, 62% dos elegíveis ativaram o benefício — engajamento muito acima da média.",
  },
];

export type FAQItem = { q: string; a: string };

export const FAQS: FAQItem[] = [
  {
    q: "A PetWell é um benefício obrigatório? Como entra na folha?",
    a: "Não é obrigatório. Funciona como benefício opcional, similar ao Gympass: a empresa contrata por funcionário ativo, sem encargos trabalhistas adicionais, com nota fiscal mensal e dedutibilidade conforme legislação vigente.",
  },
  {
    q: "Quantos petshops fazem parte da rede em São Paulo?",
    a: "Iniciamos com mais de 80 petshops parceiros nas principais regiões da capital e em cidades-chave da Grande São Paulo. Fazemos curadoria de qualidade, infraestrutura e atendimento veterinário.",
  },
  {
    q: "Quem decide o plano: a empresa ou o funcionário?",
    a: "A empresa define um plano padrão (Basic, Plus ou Premium) e pode permitir upgrade pago pelo funcionário via desconto em folha, oferecendo flexibilidade sem aumentar o custo da empresa.",
  },
  {
    q: "Os créditos acumulam?",
    a: "Por padrão, os créditos são mensais e não cumulativos, garantindo previsibilidade orçamentária. Em planos Premium é possível acumular até 1 mês adicional de crédito.",
  },
  {
    q: "Como é feita a integração com o RH?",
    a: "Disponibilizamos API REST para sincronização de elegíveis, integração com TOTVS e Senior, ou ainda upload de planilha mensal. O dashboard mostra adesão, uso por região e ROI estimado.",
  },
];

export type PartnerShop = {
  id: string;
  name: string;
  neighborhood: string;
  rating: number;
  services: string[];
  // Coordinates expressed in a 0-100 scale relative to a São Paulo bounding box mock.
  x: number;
  y: number;
};

export const PARTNERS: PartnerShop[] = [
  { id: "p1", name: "Pet Caramelo", neighborhood: "Pinheiros", rating: 4.9, services: ["Banho", "Tosa"], x: 38, y: 52 },
  { id: "p2", name: "Au Au Spa", neighborhood: "Vila Madalena", rating: 4.8, services: ["Banho", "Creche"], x: 32, y: 46 },
  { id: "p3", name: "Cãopanhia Feliz", neighborhood: "Itaim Bibi", rating: 4.9, services: ["Tosa", "Creche"], x: 50, y: 60 },
  { id: "p4", name: "Pet Premium", neighborhood: "Moema", rating: 4.7, services: ["Banho", "Tosa", "Creche"], x: 56, y: 70 },
  { id: "p5", name: "Estação Pet", neighborhood: "Pompeia", rating: 4.8, services: ["Banho", "Creche"], x: 28, y: 42 },
  { id: "p6", name: "Latido Carioca", neighborhood: "Tatuapé", rating: 4.6, services: ["Banho", "Tosa"], x: 72, y: 48 },
  { id: "p7", name: "Patas & Cia", neighborhood: "Santana", rating: 4.7, services: ["Banho", "Tosa"], x: 50, y: 22 },
  { id: "p8", name: "Pet Garden", neighborhood: "Vila Olímpia", rating: 4.9, services: ["Banho", "Tosa", "Creche"], x: 52, y: 64 },
  { id: "p9", name: "Bom Dog", neighborhood: "Saúde", rating: 4.6, services: ["Banho"], x: 60, y: 78 },
  { id: "p10", name: "Doggy House", neighborhood: "Perdizes", rating: 4.8, services: ["Tosa", "Creche"], x: 35, y: 38 },
  { id: "p11", name: "Pet Lar", neighborhood: "Ipiranga", rating: 4.5, services: ["Banho", "Tosa"], x: 64, y: 80 },
  { id: "p12", name: "Spa Canino", neighborhood: "Brooklin", rating: 4.9, services: ["Banho", "Tosa", "Creche"], x: 48, y: 80 },
];
