# PetWell — site institucional

Site institucional + landing de parceiros para a **PetWell**, o primeiro benefício
corporativo de serviços para cães do Brasil (modelo Gympass).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 3
- Framer Motion (animações de entrada e estados)
- lucide-react (ícones)
- Deploy-ready na Vercel

## Como rodar

```bash
cd site
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run start
```

## Estrutura

```
site/
├─ app/
│  ├─ page.tsx                       # Home (hero dual, ROI, mapa, dashboard, planos, FAQ)
│  ├─ como-funciona-empresa/         # Fluxo do RH
│  ├─ como-funciona-petshop/         # Fluxo do parceiro
│  ├─ planos/                        # Tabela comparativa Basic / Plus / Premium
│  ├─ sobre/                         # História, time, manifesto
│  ├─ blog/                          # Pillar pages e cluster posts (SEO)
│  ├─ faq/                           # FAQ unificado com schema FAQPage
│  ├─ demo/                          # Form de demo (RH)
│  ├─ parceiros/                     # Form de credenciamento (petshop)
│  ├─ sitemap.ts / robots.ts         # SEO técnico
│  └─ layout.tsx                     # Metadata, OG, JSON-LD Organization
├─ components/                       # Hero, RoiCalculator, PartnerMap, HrDashboard...
├─ lib/site-data.ts                  # Planos, depoimentos, FAQ, parceiros (mock)
└─ lib/blog.ts                       # Conteúdo do blog (3 posts iniciais)
```

## Páginas implementadas

| Rota | Objetivo |
|------|----------|
| `/` | Home com hero dual (empresa × petshop), ROI, mapa, dashboard demo, planos, depoimentos |
| `/como-funciona-empresa` | Passo a passo para o RH + dashboard ao vivo |
| `/como-funciona-petshop` | Vantagens e credenciamento para o parceiro |
| `/planos` | Tabela comparativa completa Basic / Plus / Premium |
| `/sobre` | Manifesto, história, time, investidores |
| `/blog` | Listagem com 1 pillar + 2 cluster posts |
| `/blog/[slug]` | Artigo com schema `Article` |
| `/faq` | FAQ por público com schema `FAQPage` |
| `/demo` | Formulário de demo para empresas (com `?plano=` deep-link) |
| `/parceiros` | Formulário de credenciamento de petshops |

## Componentes interativos

- **Hero dual** (`components/Hero.tsx`) — separa os dois públicos no primeiro dobramento
- **RoiCalculator** (`components/RoiCalculator.tsx`) — sliders + simulação de retenção
- **PartnerMap** (`components/PartnerMap.tsx`) — mapa SVG com 12 petshops mockados em SP
- **HrDashboard** (`components/HrDashboard.tsx`) — KPIs, gráfico de barras, mix de serviços
- **PlansTable** (`components/PlansTable.tsx`) — cartão destacado para o "mais escolhido"
- **DemoForm** (`components/DemoForm.tsx`) — submissão simulada com estado de loading/success

## SEO técnico

- `metadataBase` + Open Graph + Twitter card configurados em `app/layout.tsx`
- JSON-LD `Organization` no layout, `FAQPage` em `/faq`, `Article` em cada post
- `app/sitemap.ts` cobre todas as rotas estáticas e o blog dinâmico
- `app/robots.ts` libera crawl e aponta o sitemap
- Headings hierárquicas (H1 único por página) e `alternates.canonical` em todas as rotas
- Mobile-first com Tailwind, prefers-reduced-motion respeitado em `Section.FadeUp`

## Identidade visual

- **Azul petróleo** `#1B4F72` (primário)
- **Laranja âmbar** `#F39C12` (acento)
- **Branco** `#FAFBFC` (fundo)
- Tipografia: Plus Jakarta Sans (display) + Inter (body), via Google Fonts

## Integração de formulários

`components/DemoForm.tsx` simula o envio (`setTimeout` 1.1s). Em produção, troque o
`onSubmit` por um POST para o endpoint do CRM (HubSpot, RD Station, Pipefy etc.) ou
para uma rota `app/api/lead/route.ts`.

## Deploy

Pronto para Vercel:

```bash
vercel --prod
```

Ou rode `npm run build` em qualquer ambiente Node 18+.
