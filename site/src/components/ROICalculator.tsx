"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp } from "lucide-react";

const PLAN_PRICES = { Basic: 59, Plus: 99, Premium: 149 } as const;
type PlanName = keyof typeof PLAN_PRICES;

// Heurísticas de mercado utilizadas no cálculo (referencial, ajustável):
// - 44% dos lares em SP têm cachorro (IBGE 2023)
// - Custo médio de turnover ≈ 6× salário mensal de quem sai
// - Benefício pet reduz turnover em ~12% no público elegível (estudo PetWell)
const PET_OWNERSHIP = 0.44;
const TURNOVER_BASELINE = 0.18;
const TURNOVER_REDUCTION = 0.12;
const TURNOVER_COST_MULTIPLIER = 6;

export default function ROICalculator() {
  const [employees, setEmployees] = useState(120);
  const [avgSalary, setAvgSalary] = useState(7500);
  const [plan, setPlan] = useState<PlanName>("Plus");

  const result = useMemo(() => {
    const eligible = Math.round(employees * PET_OWNERSHIP);
    const adoption = Math.round(eligible * 0.7); // 70% de adesão entre elegíveis
    const annualBenefitCost = adoption * PLAN_PRICES[plan] * 12;
    const turnoverPeople = eligible * TURNOVER_BASELINE;
    const turnoverAvoided = turnoverPeople * TURNOVER_REDUCTION;
    const annualSavings = turnoverAvoided * avgSalary * TURNOVER_COST_MULTIPLIER;
    const netROI = annualSavings - annualBenefitCost;
    const roiMultiple = annualBenefitCost > 0 ? annualSavings / annualBenefitCost : 0;
    return { eligible, adoption, annualBenefitCost, annualSavings, netROI, roiMultiple };
  }, [employees, avgSalary, plan]);

  const fmt = (n: number) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="card grid gap-8 md:grid-cols-2"
    >
      <div>
        <span className="chip">
          <Calculator size={14} className="text-amber" />
          Calculadora de ROI
        </span>
        <h3 className="h-section mt-4">Quanto você economiza em retenção?</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Estimativa baseada em 44% de funcionários com cão em casa, 70% de adesão ao benefício e
          redução de 12% no turnover do público elegível. Use para construir o business case
          interno.
        </p>

        <div className="mt-6 space-y-5">
          <Field label={`Funcionários elegíveis: ${employees}`}>
            <input
              type="range"
              min={20}
              max={1000}
              step={10}
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </Field>

          <Field label={`Salário médio mensal: ${fmt(avgSalary)}`}>
            <input
              type="range"
              min={3000}
              max={25000}
              step={500}
              value={avgSalary}
              onChange={(e) => setAvgSalary(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </Field>

          <Field label="Plano contratado">
            <div className="flex gap-2">
              {(Object.keys(PLAN_PRICES) as PlanName[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPlan(p)}
                  className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold transition ${
                    plan === p
                      ? "bg-brand-700 text-white"
                      : "border border-slate-200 bg-white text-brand-700 hover:border-brand-300"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Field>
        </div>
      </div>

      <div className="rounded-2xl bg-brand-700 p-7 text-white">
        <div className="flex items-center gap-2 text-amber-300">
          <TrendingUp size={18} />
          <span className="text-xs font-semibold uppercase tracking-wider">Resultado estimado /ano</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-6">
          <Stat label="Funcionários com pet" value={result.eligible.toString()} />
          <Stat label="Adesão estimada" value={result.adoption.toString()} />
          <Stat label="Custo do benefício" value={fmt(result.annualBenefitCost)} />
          <Stat label="Economia em retenção" value={fmt(result.annualSavings)} highlight />
        </div>
        <div className="mt-7 rounded-xl bg-white/5 p-5">
          <div className="text-xs uppercase tracking-wider text-amber-300">ROI líquido anual</div>
          <div className="mt-1 font-display text-4xl font-extrabold">
            {result.netROI >= 0 ? fmt(result.netROI) : "—"}
          </div>
          <div className="mt-1 text-xs text-white/70">
            Múltiplo de retorno:{" "}
            <span className="font-semibold text-amber-300">{result.roiMultiple.toFixed(1)}×</span>{" "}
            sobre o investimento
          </div>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-white/60">
          Modelo de cálculo simplificado para demonstração. Em uma demo, validamos com seus dados de
          headcount, base salarial e taxa de turnover real.
        </p>
      </div>
    </motion.div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-white/60">{label}</div>
      <div
        className={`mt-1 font-display text-2xl font-extrabold ${
          highlight ? "text-amber-300" : "text-white"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
