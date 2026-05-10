import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section, FadeUp } from "@/components/Section";
import { Stats, LogoCloud } from "@/components/Stats";
import { HowItWorks } from "@/components/HowItWorks";
import { PartnerMap } from "@/components/PartnerMap";
import { HrDashboard } from "@/components/HrDashboard";
import { RoiCalculator } from "@/components/RoiCalculator";
import { PlansTable } from "@/components/PlansTable";
import { Testimonials } from "@/components/Testimonials";
import { FaqAccordion } from "@/components/FaqAccordion";
import { COMPANY_LOGOS, SITE } from "@/lib/site-data";
import { ArrowRight, Briefcase, HeartHandshake, BadgePercent } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Logos */}
      <Section tone="muted" className="!py-12">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-petrol-700/70">
          Empresas que oferecem PetWell para seu time
        </p>
        <div className="mt-6">
          <LogoCloud logos={COMPANY_LOGOS} />
        </div>
      </Section>

      {/* Why now / problem */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">Por que agora</span>
            <h2 className="h2 mt-4">
              Os mesmos benefícios não convencem mais a geração que decide o seu turnover.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-petrol-800/85 sm:text-lg">
              Vale-refeição, plano de saúde e Gympass viraram tabela. O que diferencia a sua marca
              empregadora hoje é o que você oferece <em>além</em> do esperado — em uma categoria que
              o seu time já gasta dinheiro todo mês.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-petrol-900">
              {[
                "44% dos lares em São Paulo têm pelo menos um cão (Abinpet, 2024)",
                "73% dos millennials consideram o pet membro da família (Mintel, 2024)",
                "1 em cada 4 funcionários já recusou oferta de emprego que não acomodava o pet",
              ].map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-amber-500" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <FadeUp>
            <Stats />
          </FadeUp>
        </div>
      </Section>

      {/* How it works (company) */}
      <Section tone="muted">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Para empresas</span>
          <h2 className="h2 mt-4">Implantar leva 7 dias. Gerir, 5 minutos por mês.</h2>
          <p className="lead mt-4">
            Você não precisa de RFP, não precisa de comitê. PetWell entra como benefício opcional na
            sua folha, sem rasgar contrato com nenhum fornecedor atual.
          </p>
        </div>
        <div className="mt-12">
          <HowItWorks
            steps={[
              {
                title: "Você escolhe o plano",
                desc: "Basic, Plus ou Premium. Define quem tem acesso (todos, ou áreas específicas) e a contribuição da empresa.",
              },
              {
                title: "Funcionário ativa em 2 cliques",
                desc: "Recebe o convite por e-mail, baixa o app PetWell, cadastra o pet e já agenda o primeiro atendimento.",
              },
              {
                title: "RH acompanha em tempo real",
                desc: "Dashboard com adesão, NPS interno, mix de uso e exportação de relatórios para o board.",
              },
            ]}
          />
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/como-funciona-empresa" className="btn-primary">
            Ver passo a passo completo <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/demo" className="btn-ghost">
            Falar com especialista
          </Link>
        </div>
      </Section>

      {/* HR dashboard demo */}
      <Section id="dashboard">
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span className="eyebrow"><Briefcase className="h-3 w-3" /> Demo ao vivo</span>
            <h2 className="h2 mt-4">
              Painel do RH — visibilidade que <span className="text-amber-600">virou expectativa</span>.
            </h2>
            <p className="lead mt-4 max-w-2xl">
              Adesão por área, NPS interno, mix de serviços, ROI estimado. Tudo em um só lugar e
              pronto para o board.
            </p>
          </div>
          <Link href="/demo" className="btn-primary self-start lg:self-end">
            Quero ver com meus dados <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <FadeUp>
          <HrDashboard />
        </FadeUp>
      </Section>

      {/* ROI calculator */}
      <Section tone="muted">
        <FadeUp>
          <RoiCalculator />
        </FadeUp>
      </Section>

      {/* Partner map */}
      <Section>
        <div className="mb-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span className="eyebrow"><HeartHandshake className="h-3 w-3" /> Rede credenciada</span>
            <h2 className="h2 mt-4">
              +120 petshops parceiros nos bairros onde seu time mora.
            </h2>
            <p className="lead mt-4 max-w-2xl">
              Curadoria com visita técnica, alvará sanitário e nota mínima de 4,5. Seu funcionário
              escolhe o mais próximo e agenda em segundos.
            </p>
          </div>
          <Link href="/como-funciona-petshop" className="btn-ghost self-start lg:self-end">
            É petshop? Cadastre o seu →
          </Link>
        </div>
        <FadeUp>
          <PartnerMap />
        </FadeUp>
      </Section>

      {/* Plans */}
      <Section id="planos" tone="muted">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow"><BadgePercent className="h-3 w-3" /> Planos</span>
          <h2 className="h2 mt-4">Você paga apenas pelos funcionários que aderirem.</h2>
          <p className="lead mt-4">
            Sem mensalidade fixa, sem fidelidade, sem multa. Reajuste anual capeado pelo IPCA.
          </p>
        </div>
        <div className="mt-12">
          <PlansTable />
        </div>
        <p className="mt-6 text-center text-xs text-petrol-700/70">
          Empresas com mais de 500 funcionários: temos plano corporativo com SLA dedicado e contrato anual.
          <Link href="/demo" className="ml-1 text-amber-600 underline">Falar com vendas</Link>.
        </p>
      </Section>

      {/* Testimonials */}
      <Section>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow">Clientes</span>
          <h2 className="h2 mt-4">RHs que pararam de explicar o que é o PetWell.</h2>
          <p className="lead mt-4">Agora explicam por que demoraram tanto para implantar.</p>
        </div>
        <Testimonials />
      </Section>

      {/* FAQ */}
      <Section tone="muted" id="faq">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="eyebrow">Dúvidas frequentes</span>
            <h2 className="h2 mt-4">As 5 perguntas que todo RH faz na primeira call.</h2>
            <p className="lead mt-4">
              Direto ao ponto — sem rodeios de quem nunca conduziu uma negociação de benefício.
            </p>
            <Link href="/faq" className="btn-ghost mt-6 inline-flex">
              Ver FAQ completo
            </Link>
          </div>
          <FaqAccordion filter="empresa" />
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-petrol-700 via-petrol-800 to-petrol-900 p-10 text-white sm:p-14">
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Em 30 minutos você sai com proposta na mão.
              </h2>
              <p className="mt-4 text-petrol-100/85">
                Demonstração ao vivo do dashboard, simulação de ROI com seus números e proposta
                comercial customizada para sua empresa.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/demo" className="btn-accent">
                Agendar demo agora <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`mailto:${SITE.email}`} className="btn-ghost border-white/20 bg-white/10 text-white hover:bg-white/15">
                Prefiro escrever um e-mail
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
