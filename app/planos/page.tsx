import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { PlansTable } from "@/components/PlansTable";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Check, X } from "lucide-react";
import { PLANS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Planos e preços",
  description:
    "PetWell Basic R$59, Plus R$99 e Premium R$149 por funcionário/mês. Sem mensalidade fixa, sem multa. Você paga apenas pelos colaboradores que aderem.",
  alternates: { canonical: "/planos" },
};

const COMPARISON: { feature: string; basic: boolean | string; plus: boolean | string; premium: boolean | string }[] = [
  { feature: "Banho mensal incluso", basic: true, plus: true, premium: true },
  { feature: "Tosa higiênica", basic: true, plus: true, premium: true },
  { feature: "Tosa completa", basic: false, plus: true, premium: true },
  { feature: "Day care na creche", basic: false, plus: "1/mês", premium: "ilimitado" },
  { feature: "Reagendamento sem custo", basic: false, plus: true, premium: true },
  { feature: "Telemedicina veterinária 24h", basic: false, plus: false, premium: true },
  { feature: "Banho premium em parceiros selecionados", basic: false, plus: false, premium: true },
  { feature: "Painel para o RH", basic: true, plus: true, premium: true },
  { feature: "Relatórios por área", basic: false, plus: true, premium: true },
  { feature: "Onboarding com kit", basic: false, plus: true, premium: true },
  { feature: "Gestor de conta dedicado", basic: false, plus: false, premium: true },
];

export default function Page() {
  return (
    <>
      <Section className="!pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Planos</span>
          <h1 className="h1 mt-5">
            Você paga apenas pelos funcionários que <span className="text-amber-600">realmente usam</span>.
          </h1>
          <p className="lead mt-6">
            Sem mensalidade fixa, sem fidelidade, sem multa. Reajuste anual capeado pelo IPCA.
            Cancelamento com 30 dias de aviso.
          </p>
        </div>
        <div className="mt-12">
          <PlansTable />
        </div>
      </Section>

      <Section tone="muted">
        <h2 className="h2 text-center">Comparativo completo</h2>
        <div className="mx-auto mt-10 overflow-x-auto rounded-3xl border border-petrol-100 bg-white shadow-soft">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-petrol-50/60 text-left">
                <th className="px-5 py-4 font-semibold text-petrol-900">Recurso</th>
                {PLANS.map((p) => (
                  <th key={p.slug} className="px-5 py-4 text-center font-semibold text-petrol-900">
                    {p.name}
                    <span className="block text-[11px] font-normal text-petrol-700/70">R$ {p.price}/mês</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-petrol-100">
              {COMPARISON.map((row) => (
                <tr key={row.feature}>
                  <td className="px-5 py-4 text-petrol-900">{row.feature}</td>
                  {(["basic", "plus", "premium"] as const).map((k) => {
                    const v = row[k];
                    return (
                      <td key={k} className="px-5 py-4 text-center text-petrol-800">
                        {v === true ? (
                          <Check className="mx-auto h-5 w-5 text-emerald-500" />
                        ) : v === false ? (
                          <X className="mx-auto h-5 w-5 text-petrol-300" />
                        ) : (
                          <span className="text-xs font-semibold text-petrol-900">{v}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-center text-xs text-petrol-700/70">
          Empresas com mais de 500 funcionários têm condições corporativas customizadas.
          <Link href="/demo" className="ml-1 text-amber-600 underline">Falar com vendas</Link>.
        </p>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="eyebrow">Antes de assinar</span>
            <h2 className="h2 mt-4">Dúvidas comuns sobre cobrança e contrato.</h2>
          </div>
          <FaqAccordion filter="empresa" />
        </div>
      </Section>
    </>
  );
}
