import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Section from "@/components/Section";
import HowItWorks from "@/components/HowItWorks";
import PricingTable from "@/components/PricingTable";
import ROICalculator from "@/components/ROICalculator";
import PartnerMap from "@/components/PartnerMap";
import HRDashboard from "@/components/HRDashboard";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />

      <Section
        eyebrow="Como funciona"
        title="Setup em 14 dias. Benefício pelo resto do contrato."
        description="Modelo Gympass aplicado a serviços para cães. A empresa paga apenas pelos funcionários ativos no benefício e tem visibilidade total do uso."
      >
        <HowItWorks />
      </Section>

      <Section
        eyebrow="Dashboard do RH"
        title="Reporting que justifica o investimento"
        description="Indicadores de adesão, NPS interno, retenção e cobertura geográfica em tempo real, integrados aos seus sistemas de RH."
      >
        <HRDashboard />
      </Section>

      <Section
        eyebrow="ROI"
        title="Quanto custa não oferecer um benefício único?"
        description="Calcule a economia em retenção que a PetWell pode gerar para a sua empresa. Modelo simplificado, validado em demo com seus dados reais."
      >
        <ROICalculator />
      </Section>

      <Section
        eyebrow="Rede credenciada"
        title="Petshops parceiros em São Paulo"
        description="+80 petshops curados em locais estratégicos de SP capital e da Grande SP. Avaliação mínima 4.5/5 e infraestrutura veterinária validada."
      >
        <PartnerMap />
      </Section>

      <Section
        eyebrow="Planos"
        title="Comece com Basic. Cresça quando o time crescer."
        description="Planos por funcionário ativo, sem compromisso de mínimo de adesão. Trocas e upgrades sem multa nos primeiros 90 dias."
      >
        <PricingTable />
      </Section>

      <Section
        eyebrow="Quem já confia"
        title="Empresas inovadoras de SP que já escolheram a PetWell"
      >
        <Testimonials />
      </Section>

      <Section eyebrow="Dúvidas" title="Perguntas frequentes do RH">
        <FAQ />
      </Section>

      <section className="section">
        <div className="container-page">
          <div className="rounded-3xl bg-brand-700 p-10 text-white shadow-soft sm:p-14">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <span className="chip border-white/20 bg-white/10 text-amber-300">Próximo passo</span>
                <h2 className="h-section mt-4 text-white">
                  Quer mostrar à diretoria um benefício que a equipe vai adorar?
                </h2>
                <p className="mt-3 text-white/80">
                  Em uma demo de 30 minutos preparamos um business case com seus dados de headcount,
                  base salarial e cobertura geográfica em SP.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link href="/contato" className="btn-primary">
                  Agendar demo agora
                </Link>
                <Link href="/precos" className="btn-secondary border-white/20 bg-transparent text-white hover:border-white">
                  Ver planos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
