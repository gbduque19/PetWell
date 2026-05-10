import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Blog PetWell — Benefícios corporativos, retenção e mercado pet",
  description:
    "Conteúdos para RH e People sobre benefícios corporativos inovadores, retenção de talentos millennials e o mercado pet brasileiro.",
  alternates: { canonical: "/blog" },
};

const POSTS = [
  {
    slug: "como-pets-aumentam-produtividade",
    cluster: "Pets & Trabalho",
    title: "Como pets em casa aumentam a produtividade no home office",
    excerpt:
      "Estudos da Virginia Commonwealth University apontam queda de 11% no estresse percebido em equipes com pet em casa. Veja como traduzir isso em política de RH.",
  },
  {
    slug: "beneficios-inovadores-2026",
    cluster: "Benefícios Corporativos",
    title: "Os 7 benefícios corporativos inovadores que vão definir 2026",
    excerpt:
      "Do Gympass para cães às licenças menstruais e dias de folga para luto pet, mapeamos o que está saindo do óbvio nos pacotes de RH brasileiros.",
  },
  {
    slug: "retencao-millennials-pets",
    cluster: "Retenção de Talentos",
    title: "Por que millennials e Gen Z escolhem empresa pelo benefício pet",
    excerpt:
      "Pesquisa LinkedIn 2025: 38% dos profissionais até 35 anos consideram benefícios pet ao avaliar uma proposta. Como o seu RH se posiciona?",
  },
  {
    slug: "mercado-pet-brasil-2026",
    cluster: "Mercado Pet Brasil",
    title: "Mercado pet brasileiro: R$ 75 bi e crescendo 12% ao ano",
    excerpt:
      "Brasil é o terceiro maior mercado pet do mundo. Entenda os drivers do crescimento e como capturar valor via benefício corporativo.",
  },
  {
    slug: "employer-branding-petfriendly",
    cluster: "Employer Branding",
    title: "Employer branding pet-friendly: do escritório que aceita cães ao benefício formal",
    excerpt:
      "Aceitar cachorro no escritório virou padrão. O próximo passo é formalizar isso como benefício mensurável no portfólio de RH.",
  },
  {
    slug: "como-justificar-investimento-rh",
    cluster: "Business Case RH",
    title: "Como justificar à diretoria um investimento em benefício pet",
    excerpt:
      "Modelo de business case com ROI de retenção, NPS interno e impacto em employer branding. Template editável para o seu deck.",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="bg-hero-grid">
        <div className="container-page py-20">
          <span className="chip">Blog</span>
          <h1 className="h-display mt-5 max-w-3xl">
            Conteúdo para RH que pensa fora da caixa.
          </h1>
          <p className="lede mt-5 max-w-2xl">
            Análises, dados e templates sobre benefícios corporativos inovadores, retenção de
            talentos e o mercado pet brasileiro.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="card group flex h-full flex-col transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="h-32 rounded-xl bg-gradient-to-br from-brand-100 via-white to-amber-100" />
              <div className="mt-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600">
                  {p.cluster}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-brand-700 group-hover:text-brand-600">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
              </div>
              <span className="mt-5 text-xs font-semibold text-amber-600 group-hover:underline">
                Ler artigo →
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
