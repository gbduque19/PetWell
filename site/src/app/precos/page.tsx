import type { Metadata } from "next";
import Section from "@/components/Section";
import PricingTable from "@/components/PricingTable";
import FAQ from "@/components/FAQ";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Planos e preços — Basic, Plus e Premium",
  description:
    "Planos PetWell para empresas: Basic R$59, Plus R$99 e Premium R$149 por funcionário ativo/mês. Banho, tosa e creche em SP, modelo Gympass.",
  alternates: { canonical: "/precos" },
};

const COMPARISON = [
  { f: "Créditos por funcionário/mês", basic: "1", plus: "3", premium: "6" },
  { f: "Banho", basic: "Sim", plus: "Sim", premium: "Sim" },
  { f: "Tosa higiênica", basic: "Sim", plus: "Sim", premium: "Sim" },
  { f: "Tosa completa", basic: "—", plus: "Sim", premium: "Sim" },
  { f: "Creche (dias/mês)", basic: "—", plus: "1", premium: "Até 4" },
  { f: "Adestramento básico", basic: "—", plus: "—", premium: "Sim" },
  { f: "Suporte ao funcionário", basic: "Email", plus: "Chat", premium: "Telefônico" },
  { f: "Customer Success dedicado", basic: "—", plus: "—", premium: "Sim" },
  { f: "Integração com TOTVS/Senior", basic: "Planilha", plus: "Sim", premium: "API + SSO" },
  { f: "Onboarding pet-friendly", basic: "Digital", plus: "Digital", premium: "Workshop presencial" },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-hero-grid">
        <div className="container-page py-20 text-center">
          <span className="chip mx-auto">Planos</span>
          <h1 className="h-display mx-auto mt-5 max-w-3xl">
            Cobrança apenas por funcionário ativo. Sem mínimo, sem multa.
          </h1>
          <p className="lede mx-auto mt-5 max-w-2xl">
            Comece com o Basic e cresça conforme a adesão. Trocas e upgrades sem custo nos primeiros
            90 dias. Cobrança mensal por NF-e.
          </p>
        </div>
      </section>

      <Section>
        <PricingTable />
      </Section>

      <Section eyebrow="Comparativo" title="Tudo que está incluído em cada plano">
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-50 text-brand-700">
              <tr>
                <th className="px-5 py-4 font-semibold">Recurso</th>
                <th className="px-5 py-4 font-semibold">Basic R$59</th>
                <th className="px-5 py-4 font-semibold">Plus R$99</th>
                <th className="px-5 py-4 font-semibold">Premium R$149</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, i) => (
                <tr key={row.f} className={i % 2 ? "bg-bg" : "bg-white"}>
                  <td className="px-5 py-3 font-medium text-brand-700">{row.f}</td>
                  <td className="px-5 py-3 text-slate-700">{row.basic}</td>
                  <td className="px-5 py-3 text-slate-700">{row.plus}</td>
                  <td className="px-5 py-3 text-slate-700">{row.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-700 p-6 text-white">
          <div>
            <h3 className="font-display text-xl font-bold">Tem time acima de 500 funcionários?</h3>
            <p className="text-sm text-white/80">
              Plano Enterprise com pricing customizado, SLA dedicado e integração com Workday e SAP
              SuccessFactors.
            </p>
          </div>
          <Link href="/contato" className="btn-primary">
            Falar com vendas
          </Link>
        </div>
      </Section>

      <Section eyebrow="Dúvidas" title="Perguntas frequentes sobre os planos">
        <FAQ />
      </Section>
    </>
  );
}
