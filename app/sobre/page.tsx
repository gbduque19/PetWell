import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { Stats } from "@/components/Stats";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre a PetWell",
  description:
    "PetWell foi fundada em São Paulo em 2024 com uma tese simples: o pet deixou de ser um detalhe e virou variável crítica em retenção de talentos. Conheça nossa história.",
  alternates: { canonical: "/sobre" },
};

const TEAM = [
  { name: "Beatriz Antunes", role: "Co-founder & CEO", bio: "10 anos em produto B2B (Wellhub, Loft). Fundadora do programa pet-friendly da Wellhub Brasil." },
  { name: "Diego Moraes", role: "Co-founder & CTO", bio: "Engenheiro com passagens por Nubank e iFood. Construiu marketplaces de saúde e logística." },
  { name: "Fernanda Couto", role: "Head of Network", bio: "12 anos em operações de varejo pet. Liderou expansão da Petz no estado de SP." },
  { name: "Lucas Azevedo", role: "Head of Growth", bio: "Ex-RD Station e Stone. Especialista em GTM B2B com ICP de RH e People." },
];

export default function Page() {
  return (
    <>
      <Section className="!pt-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">Nossa história</span>
            <h1 className="h1 mt-5">
              Pet deixou de ser detalhe.{" "}
              <span className="text-amber-600">Virou variável de retenção.</span>
            </h1>
            <p className="lead mt-6">
              A PetWell nasceu em 2024 quando Beatriz, então diretora de pessoas em uma scale-up,
              perdeu três engenheiros sêniores no mesmo trimestre — todos citaram, na entrevista de
              desligamento, dificuldade de equilibrar rotina com o cachorro como motivo recorrente.
            </p>
            <p className="mt-4 text-base leading-relaxed text-petrol-800/85 sm:text-lg">
              A pesquisa pós-saída mostrou um padrão: 73% dos millennials consideram pet membro da
              família, mas nenhum benefício formal endereçava isso. O Gympass tinha resolvido bem
              estar humano. Faltava resolver o do pet — e o impacto que isso tem na produtividade do
              tutor.
            </p>
            <p className="mt-4 text-base leading-relaxed text-petrol-800/85 sm:text-lg">
              Construímos a PetWell com a tese de que <strong>cuidar do pet é cuidar do funcionário</strong>.
              Em 18 meses, atendemos mais de 90 empresas em São Paulo e operamos uma rede com 120+
              petshops parceiros.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-petrol-700 to-petrol-900 p-8 text-white shadow-glow">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Manifesto</p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug">
              "Empresas que tratam pet como família contratam pessoas que tratam o trabalho como
              missão."
            </p>
            <p className="mt-6 text-sm text-petrol-100/80">
              — Beatriz Antunes, CEO
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="h2">PetWell em números</h2>
        </div>
        <Stats />
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Time</span>
          <h2 className="h2 mt-4">Construído por gente de RH e gente de marketplace.</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((p, i) => (
            <div key={p.name} className="card">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white"
                style={{ background: i % 2 ? "#F39C12" : "#1B4F72" }}
              >
                {p.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-petrol-900">{p.name}</h3>
              <p className="text-xs text-amber-600">{p.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-petrol-800/85">{p.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Investidores</span>
          <h2 className="h2 mt-4">Apoiados por quem conhece marketplace B2B no Brasil.</h2>
          <p className="lead mt-4">
            Captamos R$ 12 milhões em rodada Seed em 2025 com Atlantico, Maya Capital e anjos
            ex-Wellhub, ex-iFood e ex-Loft.
          </p>
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl bg-gradient-to-br from-petrol-700 to-petrol-900 p-10 text-white sm:p-14">
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Vai pôr pet no portfólio de benefícios?
            </h2>
            <Link href="/demo" className="btn-accent justify-self-start lg:justify-self-end">Agendar demo</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
