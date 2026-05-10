import type { Metadata } from "next";
import Link from "next/link";
import { Section, FadeUp } from "@/components/Section";
import { HowItWorks } from "@/components/HowItWorks";
import { HrDashboard } from "@/components/HrDashboard";
import { Testimonials } from "@/components/Testimonials";
import { ArrowRight, Users, ShieldCheck, Sparkles, Calendar, FileBarChart, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Como funciona para empresas",
  description:
    "Implante o PetWell como benefício corporativo em até 7 dias. Veja o passo a passo para o RH, o que o funcionário recebe e como a empresa acompanha a adoção e o ROI.",
  alternates: { canonical: "/como-funciona-empresa" },
};

export default function Page() {
  return (
    <>
      <Section className="!pb-12 !pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Para empresas</span>
          <h1 className="h1 mt-5">
            7 dias para implantar. <span className="text-amber-600">5 minutos por mês</span> para gerir.
          </h1>
          <p className="lead mt-6">
            PetWell entra como benefício opcional na sua folha. Sem rasgar contrato, sem rever
            política de benefícios, sem comitê. Veja exatamente o que muda no seu dia a dia.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/demo" className="btn-primary">Agendar demo <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/planos" className="btn-ghost">Ver planos</Link>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="h2">Como o RH ativa o benefício</h2>
          <p className="lead mt-4">3 etapas. Sem integração obrigatória com folha.</p>
        </div>
        <div className="mt-10">
          <HowItWorks
            steps={[
              {
                title: "Reunião de kickoff",
                desc: "30 minutos com seu CSM. Definimos plano, elegibilidade (todos x áreas), data de lançamento e modelo de comunicação.",
              },
              {
                title: "Lançamento ao time",
                desc: "Enviamos kit de divulgação pronto: e-mail, post Slack, Q&A para gestores. Funcionário ativa em 2 cliques.",
              },
              {
                title: "Acompanhamento mensal",
                desc: "Painel com adesão, NPS, mix de uso e ROI estimado. Reuniões trimestrais de sucesso com seu CSM.",
              },
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="h2">Como o funcionário usa</h2>
          <p className="lead mt-4">Mais simples que pedir um Uber.</p>
        </div>
        <div className="mt-10">
          <HowItWorks
            steps={[
              {
                title: "Cadastra o pet",
                desc: "Nome, raça, idade e foto. Histórico de vacinação opcional. Valida em menos de 1 minuto.",
              },
              {
                title: "Escolhe um petshop",
                desc: "Vê o mapa com a rede credenciada, filtra por bairro e serviço, lê avaliações de outros tutores.",
              },
              {
                title: "Agenda e pronto",
                desc: "Confirma horário direto no app. Sai do trabalho, leva o cão, busca limpinho. Zero atrito de pagamento.",
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="muted">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow"><FileBarChart className="h-3 w-3" /> Painel de gestão</span>
            <h2 className="h2 mt-4">Visibilidade que vira argumento de board.</h2>
            <p className="lead mt-4 max-w-2xl">
              Adesão por área, NPS interno, evolução temporal e ROI estimado. Exporte para PDF ou
              CSV em 1 clique.
            </p>
          </div>
        </div>
        <FadeUp>
          <HrDashboard />
        </FadeUp>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: <Users className="h-5 w-5" />, t: "Sem mínimo de adesão", d: "Você paga só por quem aderiu. Adesão flutua mês a mês sem impacto contratual." },
            { icon: <ShieldCheck className="h-5 w-5" />, t: "LGPD nativo", d: "Dados do funcionário ficam na nossa cloud com criptografia AES-256. RH só vê dados agregados." },
            { icon: <Sparkles className="h-5 w-5" />, t: "Onboarding incluso", d: "Kit de comunicação, vídeo de lançamento, sessão Q&A com líderes. Tudo white-label se quiser." },
            { icon: <Calendar className="h-5 w-5" />, t: "Sem fidelidade", d: "Contrato mensal renovável. Cancele com aviso prévio de 30 dias, sem multa." },
            { icon: <Zap className="h-5 w-5" />, t: "API + SSO", d: "Integração via SAML 2.0 com Google Workspace, Microsoft 365 e Okta. Gestão pelo seu HRIS." },
            { icon: <FileBarChart className="h-5 w-5" />, t: "Reporte para o board", d: "Relatórios trimestrais com NPS, retenção e benchmark vs. mercado já formatados." },
          ].map((b) => (
            <div key={b.t} className="card">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-petrol-50 text-petrol-700">
                {b.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-petrol-900">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-petrol-800/85">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="h2">O que dizem RHs que já implantaram</h2>
        </div>
        <Testimonials />
      </Section>

      <Section>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-petrol-700 to-petrol-900 p-10 text-white sm:p-14">
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Pronto para uma demo com os seus números?
              </h2>
              <p className="mt-4 text-petrol-100/85">
                Levamos 30 minutos. Você sai com simulação de ROI, proposta e cronograma de implantação.
              </p>
            </div>
            <Link href="/demo" className="btn-accent justify-self-start lg:justify-self-end">
              Agendar agora <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
