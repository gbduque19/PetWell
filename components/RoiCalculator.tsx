"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign, Sparkles } from "lucide-react";

const PCT_PET_OWNERS_SP = 0.44; // Abinpet 2024
const TURNOVER_REDUCTION = 0.18; // PetWell cohort
const REPLACEMENT_COST_MULTIPLIER = 0.6; // 6 meses de salário

const PLAN_PRICE: Record<string, number> = { basic: 59, plus: 99, premium: 149 };

export function RoiCalculator() {
  const [employees, setEmployees] = useState(200);
  const [avgSalary, setAvgSalary] = useState(8500);
  const [adoption, setAdoption] = useState(60); // % dos elegíveis
  const [plan, setPlan] = useState<"basic" | "plus" | "premium">("plus");

  const data = useMemo(() => {
    const eligible = Math.round(employees * PCT_PET_OWNERS_SP);
    const adopters = Math.round(eligible * (adoption / 100));
    const monthlyCost = adopters * PLAN_PRICE[plan];
    const annualCost = monthlyCost * 12;

    const baselineTurnoverRate = 0.18; // padrão CLT corporativo médio
    const baselineLeavers = employees * baselineTurnoverRate;
    const adopterTurnover = baselineTurnoverRate * (1 - TURNOVER_REDUCTION);
    const newLeavers = (employees - adopters) * baselineTurnoverRate + adopters * adopterTurnover;
    const turnoverAvoided = Math.max(0, baselineLeavers - newLeavers);
    const replacementSaving = turnoverAvoided * avgSalary * 12 * REPLACEMENT_COST_MULTIPLIER;

    const roi = annualCost > 0 ? (replacementSaving - annualCost) / annualCost : 0;

    return {
      eligible,
      adopters,
      monthlyCost,
      annualCost,
      replacementSaving,
      turnoverAvoided,
      roi,
    };
  }, [employees, avgSalary, adoption, plan]);

  const fmt = (n: number) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

  return (
    <div id="roi" className="grid gap-8 rounded-3xl border border-petrol-100 bg-white p-6 shadow-soft lg:grid-cols-2 lg:p-10">
      <div>
        <span className="eyebrow"><Sparkles className="h-3 w-3" /> Calculadora de ROI</span>
        <h3 className="h3 mt-4">
          Quanto a sua empresa <span className="text-amber-600">economiza</span> com PetWell?
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-petrol-800/85">
          Baseado em dados de mercado: 44% dos lares em SP têm cão (Abinpet 2024), turnover voluntário
          médio de 18% e custo de reposição de ~6 meses de salário.
        </p>

        <div className="mt-6 space-y-5">
          <Field label={`Funcionários elegíveis (CLT em SP)`} value={employees}>
            <input
              type="range"
              min={20}
              max={1000}
              step={10}
              value={employees}
              onChange={(e) => setEmployees(parseInt(e.target.value))}
              className="w-full accent-amber-500"
              aria-label="Número de funcionários"
            />
            <div className="flex justify-between text-[11px] text-petrol-700/60">
              <span>20</span><span>1.000</span>
            </div>
          </Field>

          <Field label="Salário médio (R$)" value={fmt(avgSalary)}>
            <input
              type="range"
              min={3000}
              max={25000}
              step={500}
              value={avgSalary}
              onChange={(e) => setAvgSalary(parseInt(e.target.value))}
              className="w-full accent-amber-500"
              aria-label="Salário médio"
            />
          </Field>

          <Field label="Adesão estimada entre tutores" value={`${adoption}%`}>
            <input
              type="range"
              min={20}
              max={100}
              step={5}
              value={adoption}
              onChange={(e) => setAdoption(parseInt(e.target.value))}
              className="w-full accent-amber-500"
              aria-label="Taxa de adesão"
            />
          </Field>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-petrol-700">
              Plano
            </label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["basic", "plus", "premium"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPlan(p)}
                  className={`rounded-xl border px-3 py-2 text-sm font-medium capitalize transition ${
                    plan === p
                      ? "border-petrol-700 bg-petrol-700 text-white"
                      : "border-petrol-100 bg-white text-petrol-800 hover:border-petrol-200"
                  }`}
                >
                  {p}
                  <span className="ml-1 text-[11px] opacity-70">R${PLAN_PRICE[p]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-to-br from-petrol-700 to-petrol-900 p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
          Resultado estimado · 12 meses
        </p>

        <motion.div
          key={data.roi}
          initial={{ scale: 0.96, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-3"
        >
          <p className="font-display text-5xl font-extrabold leading-none">
            {Math.round(data.roi * 100)}%
          </p>
          <p className="mt-1 text-sm text-petrol-100/80">retorno sobre investimento (ROI)</p>
        </motion.div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <Stat icon={<Users className="h-4 w-4" />} label="Tutores elegíveis" value={`${data.eligible}`} />
          <Stat icon={<Users className="h-4 w-4" />} label="Aderentes estimados" value={`${data.adopters}`} />
          <Stat icon={<DollarSign className="h-4 w-4" />} label="Custo anual" value={fmt(data.annualCost)} />
          <Stat icon={<TrendingUp className="h-4 w-4" />} label="Turnover evitado" value={`${data.turnoverAvoided.toFixed(1)} pessoas`} />
        </div>

        <div className="mt-6 rounded-xl bg-white/10 p-4">
          <p className="text-[11px] uppercase tracking-wider text-amber-300">
            Economia em reposição de talentos
          </p>
          <p className="font-display text-3xl font-bold">{fmt(data.replacementSaving)}</p>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-petrol-100/60">
          Estimativa orientativa baseada em estudo Gallup, dados Abinpet 2024 e cohort PetWell de
          empresas com 50–500 colaboradores. Resultado real varia por setor e cultura.
        </p>
      </div>
    </div>
  );
}

function Field({ label, value, children }: { label: string; value: string | number; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-petrol-700">{label}</label>
        <span className="text-sm font-semibold text-petrol-900">{value}</span>
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/10 p-3">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-amber-300">
        {icon}
        {label}
      </div>
      <p className="mt-1 text-base font-semibold">{value}</p>
    </div>
  );
}
