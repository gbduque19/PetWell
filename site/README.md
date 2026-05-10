# PetWell — Site institucional

> O primeiro benefício corporativo B2B de serviços para cães do Brasil.
> Modelo Gympass aplicado a banho, tosa e creche em uma rede credenciada
> de petshops em São Paulo.

Site oficial em **Next.js 14 (App Router) + TypeScript + Tailwind CSS +
Framer Motion**. Mobile-first, deploy-ready na Vercel.

## Stack

- Next.js 14 (App Router)
- React 18
- TypeScript 5
- Tailwind CSS 3
- Framer Motion 11
- Lucide Icons

## Como rodar localmente

```bash
cd site
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:3000`.

Build de produção:

```bash
npm run build
npm run start
```

## Estrutura

```
site/
├── src/
│   ├── app/                  # App Router pages
│   │   ├── page.tsx          # Home
│   │   ├── empresas/         # Para RH/People
│   │   ├── petshops/         # Para parceiros da rede
│   │   ├── precos/           # Planos Basic / Plus / Premium
│   │   ├── sobre/            # Sobre a PetWell
│   │   ├── blog/             # Hub de conteúdos B2B
│   │   ├── faq/              # FAQ + JSON-LD FAQPage
│   │   ├── contato/          # Formulário de demo
│   │   ├── sitemap.ts        # Sitemap dinâmico
│   │   └── robots.ts         # robots.txt dinâmico
│   ├── components/           # Hero, Pricing, ROI, Map, Dashboard…
│   └── lib/site.ts           # Config + dados (planos, FAQ, parceiros)
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

## Identidade visual

- **Azul petróleo**: `#1B4F72` (brand)
- **Laranja âmbar**: `#F39C12` (amber)
- **Tipografia**: Plus Jakarta Sans (display) + Inter (texto)

## Deploy na Vercel

1. Suba o conteúdo de `site/` em um repositório Git.
2. Importe na Vercel — o framework `Next.js` é detectado automaticamente.
3. Em produção, defina `NEXT_PUBLIC_SITE_URL=https://petwell.com.br` se quiser
   sobrescrever a URL canônica.

## Públicos no mesmo site

O site separa visualmente os dois públicos já no hero da home:

- **Empresas (RH/People)** → CTA principal "Solicitar demo" em `/empresas` e `/contato`.
- **Petshops parceiros** → CTA secundário "Quero ser parceiro" em `/petshops#cadastro`.

## Próximos passos sugeridos

- Conectar formulários a HubSpot / RD Station / Pipedrive.
- Integrar `react-leaflet` no `PartnerMap` quando houver dados reais geocodificados.
- Adicionar páginas individuais de blog (slug-based, MDX).
- Configurar GA4 + GTM + LinkedIn Insight Tag.
