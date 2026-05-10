export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Pillar" | "Cluster";
  pillar: "Benefícios corporativos" | "Saúde & bem-estar pet" | "Mercado pet" | "Cultura organizacional";
  readingTime: string;
  date: string;
  author: { name: string; role: string };
  body: { kind: "p" | "h2" | "ul" | "quote"; text?: string; items?: string[] }[];
};

export const POSTS: BlogPost[] = [
  {
    slug: "beneficio-pet-corporativo",
    title: "Benefício pet corporativo: o que é, como funciona e por que está crescendo no Brasil",
    excerpt:
      "Pillar guide sobre benefícios pet corporativos: definição, modalidades, ROI, cases e tendências para 2026.",
    category: "Pillar",
    pillar: "Benefícios corporativos",
    readingTime: "12 min",
    date: "2026-04-22",
    author: { name: "Beatriz Antunes", role: "CEO PetWell" },
    body: [
      { kind: "p", text: "Benefício pet corporativo é qualquer auxílio oferecido pela empresa que cubra serviços, saúde ou conveniências relacionadas aos animais de estimação dos colaboradores. No Brasil, a categoria saiu da experimentação em 2024 e virou linha relevante na pauta de Total Rewards de empresas com mais de 50 funcionários." },
      { kind: "h2", text: "Modalidades existentes hoje no mercado" },
      { kind: "ul", items: [
        "Convênios diretos com petshops e clínicas (negociação ponta-a-ponta da empresa)",
        "Plano de saúde pet em parceria com seguradoras (Petlove Saúde, Allianz Pet)",
        "Auxílio-pet em folha (cash benefit fixo, sem rede credenciada)",
        "Benefício pet em rede credenciada — modelo PetWell, inspirado em Gympass",
      ] },
      { kind: "h2", text: "Por que o modelo Gympass venceu no bem-estar humano" },
      { kind: "p", text: "O Wellhub provou que empresa não quer gerir rede, e funcionário não quer fidelidade. A empresa paga por adesão, o funcionário escolhe o parceiro mais próximo, a rede cresce sozinha. Esse modelo, aplicado a pet, reduz drasticamente a fricção para o RH adotar e para o colaborador usar." },
      { kind: "h2", text: "Quanto custa, em média" },
      { kind: "p", text: "Planos pet corporativos no Brasil variam de R$ 39 (auxílio simbólico) a R$ 240 (premium veterinário). O ponto de equilíbrio para benefícios usados de fato fica entre R$ 80 e R$ 130 por funcionário/mês. PetWell opera nessa faixa com créditos de banho, tosa e creche." },
      { kind: "h2", text: "ROI: como medir" },
      { kind: "p", text: "Use 4 indicadores: 1) adesão (% de elegíveis que ativaram), 2) NPS interno do benefício, 3) impacto em retenção entre aderentes vs. não-aderentes, 4) score de employer branding em pesquisas externas (Glassdoor, LinkedIn). Empresas PetWell reportam adesão acima de 80% e queda de 18% em turnover voluntário entre aderentes." },
      { kind: "quote", text: "Pet virou uma das primeiras três perguntas que candidato sênior faz na entrevista. Quem ainda não tem é assimétrico em recrutamento." },
      { kind: "h2", text: "Tendências para 2026" },
      { kind: "ul", items: [
        "Saúde pet entrando como obrigação em CCT de tecnologia",
        "Benefício pet em programas de retenção de mães e pais (vínculo emocional)",
        "Crescimento de creches corporativas pet-friendly",
        "Crédito pet usado como argumento em pacotes de relocation",
      ] },
    ],
  },
  {
    slug: "retencao-talentos-millennials",
    title: "Retenção de talentos millennials: por que pet é argumento de fechamento",
    excerpt:
      "Cluster page: dados, depoimentos e playbooks de empresas que usam benefício pet para reter geração que coloca o cão como prioridade.",
    category: "Cluster",
    pillar: "Cultura organizacional",
    readingTime: "9 min",
    date: "2026-03-15",
    author: { name: "Lucas Azevedo", role: "Head of Growth" },
    body: [
      { kind: "p", text: "73% dos millennials brasileiros consideram o pet membro da família (Mintel, 2024). Em pesquisa interna PetWell, 24% dos profissionais entre 28 e 40 anos dizem ter recusado uma oferta de emprego que não contemplava o cuidado com seu pet — seja por carga horária, rigidez de presença ou ausência de benefício." },
      { kind: "h2", text: "Por que pet é diferente de outros benefícios de bem-estar" },
      { kind: "p", text: "Diferente de academia ou terapia, pet impõe rotina inegociável: precisa ser banhado, tosado, levado ao veterinário e acompanhado. Funcionário não cancela o cachorro. Se a empresa ajuda nessa rotina, ganha lealdade." },
      { kind: "h2", text: "O que medir antes de implantar" },
      { kind: "ul", items: [
        "% de funcionários que se identificam como tutores",
        "Score de NPS do programa de benefícios atual",
        "Custo médio de reposição de talento por área",
        "Taxa de turnover voluntário nos últimos 12 meses",
      ] },
      { kind: "h2", text: "Playbook: como anunciar para o time" },
      { kind: "p", text: "Empresas que tiveram melhor adesão lançaram com 3 elementos: vídeo do CEO falando sobre cultura de cuidado, Q&A síncrono com o RH para tirar dúvidas e kit boas-vindas no Slack com gif de cachorro. Comunicação morna mata adesão de qualquer benefício." },
    ],
  },
  {
    slug: "mercado-pet-brasil",
    title: "Mercado pet no Brasil em 2026: dados, oportunidades e o papel das empresas",
    excerpt:
      "Pillar com panorama completo do mercado pet brasileiro e como o setor B2B se conecta com benefícios corporativos.",
    category: "Pillar",
    pillar: "Mercado pet",
    readingTime: "11 min",
    date: "2026-02-28",
    author: { name: "Fernanda Couto", role: "Head of Network" },
    body: [
      { kind: "p", text: "O Brasil é o terceiro maior mercado pet do mundo, atrás apenas de EUA e China. Em 2025 movimentou R$ 73 bilhões — crescimento de 9,2% real ano-contra-ano (Euromonitor). Banho, tosa e creche são as categorias com maior recorrência mensal." },
      { kind: "h2", text: "Por que serviços (não produtos) são a próxima fronteira" },
      { kind: "p", text: "Comida e medicamentos têm alta concorrência de marketplace e farmácia. Serviços, ao contrário, dependem de localização, confiança e agenda — exatamente os atributos que o B2B com rede credenciada resolve melhor que o varejo aberto." },
      { kind: "h2", text: "Distribuição da rede em São Paulo" },
      { kind: "p", text: "São Paulo capital concentra 12.400 estabelecimentos pet ativos, dos quais cerca de 4.200 oferecem banho/tosa formal. PetWell trabalha com curadoria seletiva: cerca de 3% desse universo passa pelo nosso onboarding técnico, garantindo padrão consistente para o tutor corporativo." },
      { kind: "h2", text: "O que muda quando empresa entra como pagadora" },
      { kind: "ul", items: [
        "Recorrência mensal sai do esporádico para garantida",
        "Pagamento sai do dia para D+15 com nota fiscal — favorece petshops formalizados",
        "Indicadores de qualidade sobem (rating mínimo, alvará, formação)",
        "Janelas ociosas (segunda a quinta de manhã) ganham demanda nova",
      ] },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
