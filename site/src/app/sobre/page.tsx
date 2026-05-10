import type { Metadata } from "next";
import Section from "@/components/Section";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre a PetWell — Pioneiros em benefício pet corporativo no Brasil",
  description:
    "A PetWell nasceu em São Paulo para resolver um problema invisível: o cachorro do seu funcionário. Conheça o time e a missão.",
  alternates: { canonical: "/sobre" },
};

const MILESTONES = [
  { year: "2024", title: "Pesquisa de mercado", description: "Mapeamento de 1.200 RHs em SP. Identificada a lacuna de benefício pet B2B." },
  { year: "2025 Q1", title: "Piloto com 8 empresas", description: "200 funcionários ativos, NPS 78 e adesão de 64% nos primeiros 60 dias." },
  { year: "2025 Q3", title: "Rede 80+ petshops", description: "Cobertura completa de SP capital e principais cidades da RMSP." },
  { year: "2026", title: "Expansão nacional", description: "Início da operação no Rio de Janeiro, Campinas e Belo Horizonte." },
];

const TEAM = [
  { name: "Bruno Tavares", role: "CEO & Cofundador", bio: "10 anos em RH em techs unicórnios. Ex-Cubo Itaú." },
  { name: "Letícia Kawai", role: "COO & Cofundadora", bio: "Operações em healthtech. Construiu rede de +500 clínicas." },
  { name: "Diego Vasconcelos", role: "Head of Growth", bio: "Crescimento B2B em SaaS. Ex-Conta Azul e Pipefy." },
  { name: "Ana Paula Quiroga", role: "Head of Veterinary", bio: "Médica-veterinária. Curadoria e qualidade da rede." },
];

export default function SobrePage() {
  return (
    <>
      <section className="bg-hero-grid">
        <div className="container-page py-20">
          <span className="chip">Sobre nós</span>
          <h1 className="h-display mt-5 max-w-3xl">
            O cachorro é parte da família — e até hoje nenhum benefício corporativo enxergou isso.
          </h1>
          <p className="lede mt-5 max-w-2xl">
            A PetWell nasceu em São Paulo, em 2024, com a missão de levar para o mundo corporativo o
            que o Gympass fez com bem-estar físico: transformar um serviço fragmentado em um
            benefício previsível, escalável e mensurável.
          </p>
        </div>
      </section>

      <Section eyebrow="Missão" title="Cuidar de quem cuida">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Para o tutor",
              d: "Tornar acessível um cuidado completo do cachorro, sem aumentar o orçamento da família.",
            },
            {
              t: "Para a empresa",
              d: "Entregar um benefício de alto NPS com custo previsível e impacto direto em retenção.",
            },
            {
              t: "Para o petshop",
              d: "Levar agenda recorrente e financeira saudável para a rede credenciada de SP.",
            },
          ].map((b) => (
            <div key={b.t} className="card">
              <h3 className="font-display text-xl font-bold text-brand-700">{b.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Linha do tempo" title="A jornada da PetWell">
        <ol className="relative space-y-6 border-l-2 border-amber-200 pl-6">
          {MILESTONES.map((m) => (
            <li key={m.year} className="relative">
              <span className="absolute -left-[31px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber" />
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-600">{m.year}</div>
              <div className="font-display text-xl font-bold text-brand-700">{m.title}</div>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">{m.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Time" title="Construído por quem entende RH e operações pet">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((p) => (
            <div key={p.name} className="card">
              <div className="h-32 rounded-xl bg-gradient-to-br from-brand-100 via-amber-100 to-amber-200" />
              <h3 className="mt-4 font-display text-lg font-bold text-brand-700">{p.name}</h3>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-600">{p.role}</div>
              <p className="mt-2 text-sm text-slate-600">{p.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="section">
        <div className="container-page text-center">
          <h2 className="h-section">Quer cuidar de quem cuida do time da sua empresa?</h2>
          <p className="lede mx-auto mt-3 max-w-xl">
            Em 30 minutos mostramos um business case real para o seu RH.
          </p>
          <div className="mt-6">
            <Link href="/contato" className="btn-primary">Agendar conversa</Link>
          </div>
        </div>
      </section>
    </>
  );
}
