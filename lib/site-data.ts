export const SITE = {
  name: "PetWell",
  tagline: "O Gympass para cães. Benefício corporativo pet, sem dor de cabeça.",
  description:
    "PetWell é o primeiro benefício corporativo de serviços para cães do Brasil. Empresas oferecem créditos mensais de banho, tosa e creche em uma rede credenciada de petshops em São Paulo.",
  url: "https://petwell.com.br",
  email: "rh@petwell.com.br",
  phone: "+55 11 4040-2200",
  address: "Av. Paulista, 1106 — Bela Vista, São Paulo/SP",
  social: {
    linkedin: "https://www.linkedin.com/company/petwell-br",
    instagram: "https://www.instagram.com/petwell.br",
  },
};

export type Plan = {
  slug: "basic" | "plus" | "premium";
  name: string;
  price: number;
  highlight?: boolean;
  credits: number;
  description: string;
  features: string[];
  notIncluded?: string[];
  recommendedFor: string;
};

export const PLANS: Plan[] = [
  {
    slug: "basic",
    name: "Basic",
    price: 59,
    credits: 1,
    description:
      "Para começar a oferecer um benefício diferenciado sem pesar no orçamento.",
    recommendedFor: "Empresas testando o benefício pela primeira vez.",
    features: [
      "1 banho ou tosa higiênica por mês",
      "Acesso à rede credenciada em São Paulo",
      "App do funcionário com agendamento",
      "Suporte humano via chat",
      "Painel de gestão para o RH",
    ],
    notIncluded: ["Tosa completa", "Creche"],
  },
  {
    slug: "plus",
    name: "Plus",
    price: 99,
    credits: 2,
    highlight: true,
    description:
      "O plano mais escolhido. Cobre o cotidiano de quem tem cão e libera o dia do funcionário.",
    recommendedFor: "Empresas que querem retenção e employer branding.",
    features: [
      "2 serviços/mês: banho, tosa higiênica ou completa",
      "1 day care de creche por mês",
      "Reagendamento sem custo até 24h antes",
      "Relatórios de uso por área",
      "Onboarding com kit boas-vindas",
    ],
  },
  {
    slug: "premium",
    name: "Premium",
    price: 149,
    credits: 4,
    description:
      "Para empresas que tratam pet como família e querem benefício de alto padrão.",
    recommendedFor: "Tech, advocacia, consultoria e empresas com cultura forte.",
    features: [
      "4 serviços/mês com flexibilidade total",
      "Creche ilimitada em dias úteis",
      "Banho e tosa premium em parceiros selecionados",
      "Telemedicina veterinária 24h",
      "Gestor de conta dedicado",
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Implantamos o PetWell como piloto em 60 funcionários e em 4 meses tínhamos lista de espera para entrar. Foi o benefício com maior NPS interno do ano.",
    name: "Marina Castelo",
    role: "Head of People",
    company: "Truvio Tech",
  },
  {
    quote:
      "Sou do RH há 12 anos e nunca vi um benefício gerar tanto engajamento espontâneo no Slack. O custo por funcionário é menor que vale-cultura e o impacto é incomparável.",
    name: "Rafael Yamada",
    role: "Diretor de Gente & Cultura",
    company: "Beluga Logística",
  },
  {
    quote:
      "Reduzimos turnover em áreas-chave em 18% no primeiro ano. O PetWell virou argumento de fechamento em ofertas de emprego.",
    name: "Camila Ortega",
    role: "VP de Recursos Humanos",
    company: "Norden Capital",
  },
];

export type Partner = {
  name: string;
  neighborhood: string;
  rating: number;
  services: string[];
  lat: number;
  lng: number;
};

export const PARTNERS: Partner[] = [
  { name: "PetClub Pinheiros", neighborhood: "Pinheiros", rating: 4.9, services: ["Banho", "Tosa", "Creche"], lat: -23.5648, lng: -46.7016 },
  { name: "Au Au Vila Madalena", neighborhood: "Vila Madalena", rating: 4.8, services: ["Banho", "Tosa"], lat: -23.5453, lng: -46.6920 },
  { name: "Cãopanhia Itaim", neighborhood: "Itaim Bibi", rating: 4.9, services: ["Banho", "Tosa", "Creche"], lat: -23.5859, lng: -46.6781 },
  { name: "Latido Moema", neighborhood: "Moema", rating: 4.7, services: ["Banho", "Tosa"], lat: -23.6066, lng: -46.6620 },
  { name: "Espaço Patudo Vila Olímpia", neighborhood: "Vila Olímpia", rating: 4.9, services: ["Creche", "Day care"], lat: -23.5953, lng: -46.6862 },
  { name: "PelaPata Perdizes", neighborhood: "Perdizes", rating: 4.8, services: ["Banho", "Tosa"], lat: -23.5341, lng: -46.6754 },
  { name: "DogHaus Brooklin", neighborhood: "Brooklin", rating: 4.7, services: ["Banho", "Creche"], lat: -23.6166, lng: -46.6912 },
  { name: "Faro Fino Tatuapé", neighborhood: "Tatuapé", rating: 4.6, services: ["Banho", "Tosa"], lat: -23.5407, lng: -46.5763 },
  { name: "Pet Atelier Jardins", neighborhood: "Jardins", rating: 5.0, services: ["Banho", "Tosa", "Spa"], lat: -23.5641, lng: -46.6593 },
  { name: "Bicho Bom Santana", neighborhood: "Santana", rating: 4.7, services: ["Banho", "Tosa"], lat: -23.5048, lng: -46.6258 },
  { name: "Patudos Higienópolis", neighborhood: "Higienópolis", rating: 4.8, services: ["Banho", "Creche"], lat: -23.5414, lng: -46.6555 },
  { name: "Vira-Lata Vila Mariana", neighborhood: "Vila Mariana", rating: 4.9, services: ["Banho", "Tosa", "Creche"], lat: -23.5898, lng: -46.6346 },
];

export type FAQItem = {
  q: string;
  a: string;
  audience: "empresa" | "petshop" | "geral";
};

export const FAQ: FAQItem[] = [
  {
    audience: "empresa",
    q: "O PetWell substitui ou compete com outros benefícios?",
    a: "Não. PetWell ocupa uma categoria nova — bem-estar pet — que não concorre com vale-refeição, plano de saúde ou Gympass. É um benefício complementar de baixo custo e altíssimo NPS, ideal para diferenciação em employer branding.",
  },
  {
    audience: "empresa",
    q: "Como é a cobrança? Pago por todos os funcionários ou só por quem usa?",
    a: "Você paga apenas pelos funcionários que aderirem ao benefício. A adesão é opcional, mensal e pode ser ajustada a qualquer momento via painel do RH. Sem multa, sem fidelidade.",
  },
  {
    audience: "empresa",
    q: "Quantos funcionários precisam ter cachorro para fazer sentido?",
    a: "Dados do IBGE e Abinpet mostram que 44% dos lares em São Paulo têm pelo menos um cão. Em uma empresa de 200 pessoas, isso significa cerca de 70 a 90 elegíveis. O ROI já se paga com a redução de 1 turnover indesejado por ano.",
  },
  {
    audience: "empresa",
    q: "E se o funcionário não tiver cachorro, sente-se excluído?",
    a: "Por isso comunicamos como benefício opcional, junto a um cardápio. Empresas que adotaram relatam que mesmo não-tutores aprovaram a iniciativa: sinaliza cultura de cuidado e atenção a estilos de vida diversos.",
  },
  {
    audience: "empresa",
    q: "Vocês atendem fora de São Paulo?",
    a: "No momento operamos com rede credenciada exclusivamente em São Paulo capital e ABC. Estamos expandindo para Campinas, Rio e Curitiba ao longo de 2026. Empresas com sede fora de SP podem aderir sob plano corporativo customizado.",
  },
  {
    audience: "petshop",
    q: "Como funciona o repasse para o petshop parceiro?",
    a: "O petshop define seus preços de tabela. A PetWell paga a cada serviço executado, com repasse em D+15. Não há mensalidade, taxa de adesão ou exclusividade.",
  },
  {
    audience: "petshop",
    q: "Preciso ter sistema de agendamento próprio?",
    a: "Não. O parceiro recebe acesso a um painel simples para confirmar agendamentos, gerenciar horários e dar baixa nos atendimentos. Funciona em qualquer celular ou computador.",
  },
  {
    audience: "petshop",
    q: "O que a PetWell exige para credenciamento?",
    a: "CNPJ ativo, alvará sanitário em dia, mínimo de 2 anos de operação ou recomendação de cliente, e visita técnica da nossa equipe para validar boas práticas. Sem taxa de cadastro.",
  },
  {
    audience: "geral",
    q: "Como o funcionário usa o benefício?",
    a: "Pelo app PetWell. Ele escolhe o petshop mais próximo, agenda o serviço dentro dos créditos do mês e leva o cão na hora marcada. Pagamento já está coberto pelo plano.",
  },
];

export const STATS = [
  { value: "44%", label: "dos lares em SP têm pelo menos um cão", source: "Abinpet, 2024" },
  { value: "R$ 73 bi", label: "movimentados pelo mercado pet no Brasil", source: "Euromonitor, 2024" },
  { value: "3,2x", label: "mais propensão a aceitar oferta com benefício pet", source: "Pesquisa interna, 2025" },
  { value: "18%", label: "de redução média em turnover voluntário", source: "Cohort PetWell, 2025" },
];

export const COMPANY_LOGOS = [
  "Truvio",
  "Beluga",
  "Norden",
  "Vinea",
  "Krato",
  "Helsing",
  "Pampa.io",
  "Stratta",
];
