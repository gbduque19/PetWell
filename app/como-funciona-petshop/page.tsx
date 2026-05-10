import type { Metadata } from "next";
import Link from "next/link";
import { Section, FadeUp } from "@/components/Section";
import { HowItWorks } from "@/components/HowItWorks";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowRight, Wallet, Calendar, Users, Smartphone, Star, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Seja petshop parceiro PetWell",
  description:
    "Encha sua agenda nos dias mais fracos com clientes recorrentes. Sem mensalidade, sem exclusividade, repasse em D+15. Veja como se credenciar.",
  alternates: { canonical: "/como-funciona-petshop" },
};

export default function Page() {
  return (
    <>
      <Section className="!pb-12 !pt-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">Para petshops</span>
            <h1 className="h1 mt-5">
              Encha sua agenda <span className="text-amber-600">nos dias mais fracos</span>.
            </h1>
            <p className="lead mt-6">
              PetWell traz clientes corporativos recorrentes para o seu petshop. Sem mensalidade,
              sem exclusividade, sem mexer no seu sistema. Você atende, a gente repassa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/parceiros" className="btn-primary">Quero ser parceiro <ArrowRight className="h-4 w-4" /></Link>
              <a href="#faq-petshop" className="btn-ghost">Tirar dúvidas primeiro</a>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-petrol-800 sm:grid-cols-3">
              <Pill icon={<Wallet className="h-4 w-4" />} label="Sem mensalidade" />
              <Pill icon={<Calendar className="h-4 w-4" />} label="Repasse em D+15" />
              <Pill icon={<Star className="h-4 w-4" />} label="Sem exclusividade" />
            </div>
          </div>

          <FadeUp>
            <div className="relative rounded-3xl border border-petrol-100 bg-white p-6 shadow-glow">
              <div className="rounded-2xl bg-petrol-50/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">
                  Sua semana com PetWell
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {[
                    { d: "Seg", v: "12 atendimentos", n: "+5 PetWell" },
                    { d: "Ter", v: "9 atendimentos", n: "+4 PetWell" },
                    { d: "Qua", v: "14 atendimentos", n: "+7 PetWell" },
                    { d: "Qui", v: "11 atendimentos", n: "+6 PetWell" },
                    { d: "Sex", v: "16 atendimentos", n: "+5 PetWell" },
                  ].map((r) => (
                    <li key={r.d} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-soft">
                      <span className="font-mono text-xs text-petrol-700">{r.d}</span>
                      <span className="text-petrol-900">{r.v}</span>
                      <span className="text-xs font-semibold text-amber-600">{r.n}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11px] leading-relaxed text-petrol-700/70">
                  Petshop parceiro médio: +27% de atendimentos em segunda a quinta após 90 dias.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="h2">Como o credenciamento funciona</h2>
          <p className="lead mt-4">3 etapas. A primeira leva 5 minutos.</p>
        </div>
        <div className="mt-10">
          <HowItWorks
            steps={[
              {
                title: "Você se cadastra online",
                desc: "Preenche um formulário curto: CNPJ, alvará, fotos e tabela de preços. A gente confere e marca uma visita.",
              },
              {
                title: "Visita técnica + assinatura",
                desc: "Nossa equipe visita o petshop, valida boas práticas e assina contrato digital. Sem taxa de cadastro.",
              },
              {
                title: "Você ativa e começa a receber",
                desc: "Acesso ao painel de agendamentos. Recebe os primeiros tutores PetWell em 7 dias e a remuneração em D+15.",
              },
            ]}
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: <Users className="h-5 w-5" />, t: "Clientes recorrentes", d: "Tutor PetWell tem créditos mensais — volta todo mês para banho, tosa ou creche." },
            { icon: <Smartphone className="h-5 w-5" />, t: "Painel simples", d: "Confirme agendamentos, dê baixa em atendimentos e veja o repasse pelo celular." },
            { icon: <Wallet className="h-5 w-5" />, t: "Repasse rápido", d: "Você define o preço, recebe em D+15 via Pix. Nota fiscal automática." },
            { icon: <ShieldCheck className="h-5 w-5" />, t: "Sem exclusividade", d: "Continue atendendo seus clientes atuais e outras plataformas. Sem amarras." },
            { icon: <Calendar className="h-5 w-5" />, t: "Agenda otimizada", d: "Indicamos os tutores nos seus horários ociosos: você sobe a taxa de ocupação sem aumentar custo fixo." },
            { icon: <Star className="h-5 w-5" />, t: "Marketing grátis", d: "Apareça no app e no mapa do site PetWell — visibilidade entre milhares de tutores qualificados." },
          ].map((b) => (
            <div key={b.t} className="card">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                {b.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-petrol-900">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-petrol-800/85">{b.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" id="faq-petshop">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="eyebrow">Dúvidas frequentes</span>
            <h2 className="h2 mt-4">As perguntas que todo petshop faz antes de assinar.</h2>
            <Link href="/parceiros" className="btn-primary mt-6">
              Quero ser parceiro <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <FaqAccordion filter="petshop" />
        </div>
      </Section>
    </>
  );
}

function Pill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-petrol-100">
      <span className="text-amber-500">{icon}</span>
      {label}
    </span>
  );
}
