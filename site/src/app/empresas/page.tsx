import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import HowItWorks from "@/components/HowItWorks";
import HRDashboard from "@/components/HRDashboard";
import ROICalculator from "@/components/ROICalculator";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Para empresas — Benefício pet corporativo para o seu RH",
  description:
    "Como a PetWell funciona para empresas: modelo Gympass aplicado a banho, tosa e creche para cães. Integração com TOTVS e Senior, dashboard de adesão e ROI.",
  alternates: { canonical: "/empresas" },
};

export default function EmpresasPage() {
  return (
    <>
      <section className="bg-hero-grid">
        <div className="container-page py-20">
          <span className="chip">Para empresas</span>
          <h1 className="h-display mt-5 max-w-3xl">
            Um benefício que diferencia o seu RH na guerra por talentos.
          </h1>
          <p className="lede mt-5 max-w-2xl">
            44% dos lares paulistas têm cachorro — e nenhum benefício corporativo do Brasil resolve
            isso. Seja o RH que sai na frente, com custo previsível e ROI mensurável.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contato" className="btn-primary">
              Solicitar demo
            </Link>
            <Link href="/precos" className="btn-secondary">
              Ver planos
            </Link>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Por que agora"
        title="O benefício que falta no portfólio do seu RH"
        description="Plano de saúde virou commodity, vale-refeição também. A PetWell entrega diferenciação real para o público que mais migra de empresa: profissionais qualificados, urbanos, com pet em casa."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Retenção mensurável",
              d: "Estudos internos apontam queda de 12–18% na rotatividade do público elegível ao longo de 12 meses.",
            },
            {
              t: "Employer branding",
              d: "Pioneirismo em benefício pet vira história em LinkedIn, Glassdoor e nas suas campanhas de atração.",
            },
            {
              t: "Custo previsível",
              d: "Faturamento por funcionário ativo — paga pelo que usa, com nota fiscal mensal e dedutibilidade.",
            },
          ].map((b) => (
            <div key={b.t} className="card">
              <h3 className="font-display text-xl font-bold text-brand-700">{b.t}</h3>
              <p className="mt-3 text-sm text-slate-600">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Como funciona" title="Em 3 passos para a empresa, em 3 passos para o time">
        <HowItWorks />
      </Section>

      <Section
        eyebrow="Gestão"
        title="Dashboard do RH com indicadores que importam"
        description="Adesão, NPS interno, cobertura por região e cálculo de retenção. Exportável em CSV, PDF e via API REST."
      >
        <HRDashboard />
      </Section>

      <Section eyebrow="ROI" title="Calcule o impacto na sua empresa">
        <ROICalculator />
      </Section>

      <Section eyebrow="Casos" title="O que dizem gestores que já implementaram">
        <Testimonials />
      </Section>
    </>
  );
}
