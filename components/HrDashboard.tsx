"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Smile, ChevronUp, BarChart3, Filter } from "lucide-react";

const usageByMonth = [
  { m: "Jan", v: 38 },
  { m: "Fev", v: 52 },
  { m: "Mar", v: 64 },
  { m: "Abr", v: 71 },
  { m: "Mai", v: 79 },
  { m: "Jun", v: 86 },
  { m: "Jul", v: 91 },
];

const departments = [
  { name: "Engenharia", users: 28, usage: 92 },
  { name: "Produto", users: 14, usage: 88 },
  { name: "Marketing", users: 9, usage: 78 },
  { name: "Comercial", users: 12, usage: 71 },
  { name: "Operações", users: 7, usage: 64 },
];

const services = [
  { name: "Banho", pct: 48, color: "#1B4F72" },
  { name: "Tosa higiênica", pct: 27, color: "#3A678D" },
  { name: "Creche", pct: 18, color: "#F39C12" },
  { name: "Tosa completa", pct: 7, color: "#F8CA56" },
];

export function HrDashboard() {
  const max = Math.max(...usageByMonth.map((m) => m.v));
  return (
    <div id="dashboard" className="overflow-hidden rounded-3xl border border-petrol-100 bg-white shadow-glow">
      <div className="flex items-center justify-between border-b border-petrol-100 bg-petrol-50/60 px-5 py-3">
        <div className="flex items-center gap-2 text-xs text-petrol-700">
          <span className="flex h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-3 font-mono">painel.petwell.com.br/rh</span>
        </div>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-petrol-700 ring-1 ring-petrol-100">
          DEMO ao vivo
        </span>
      </div>

      <div className="grid gap-5 p-6 lg:grid-cols-3">
        <KpiCard icon={<Users className="h-4 w-4" />} label="Aderentes ativos" value="91" delta="+12% vs. mês anterior" />
        <KpiCard icon={<TrendingUp className="h-4 w-4" />} label="Taxa de uso mensal" value="87%" delta="+4 p.p." />
        <KpiCard icon={<Smile className="h-4 w-4" />} label="NPS interno" value="78" delta="categoria: excelente" />

        <div className="rounded-2xl border border-petrol-100 p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">
                Adesões ativas (últimos 7 meses)
              </p>
              <p className="mt-1 text-sm text-petrol-800/70">Crescimento orgânico via indicação interna</p>
            </div>
            <button className="inline-flex items-center gap-1 rounded-full border border-petrol-100 px-2 py-1 text-[11px] text-petrol-700">
              <Filter className="h-3 w-3" /> Filtrar
            </button>
          </div>
          <div className="mt-4 flex h-44 items-end gap-3">
            {usageByMonth.map((d, i) => (
              <motion.div
                key={d.m}
                initial={{ height: 0 }}
                whileInView={{ height: `${(d.v / max) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                className="group relative flex-1 rounded-t-md bg-gradient-to-t from-petrol-700 to-petrol-500"
              >
                <span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 text-[10px] font-semibold text-petrol-900 group-hover:block">
                  {d.v}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-petrol-700/60">
            {usageByMonth.map((d) => (
              <span key={d.m}>{d.m}</span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-petrol-100 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">Mix de serviços</p>
          <ul className="mt-4 space-y-3">
            {services.map((s) => (
              <li key={s.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-petrol-900">{s.name}</span>
                  <span className="font-mono text-petrol-700">{s.pct}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-petrol-50">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.pct}%` }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ background: s.color }}
                    className="h-full"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-petrol-100 p-5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">
              Adesão por área
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600">
              <BarChart3 className="h-3 w-3" /> exportar CSV
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {departments.map((d) => (
              <div key={d.name} className="rounded-xl bg-petrol-50/60 p-3">
                <p className="text-xs font-semibold text-petrol-900">{d.name}</p>
                <p className="text-[11px] text-petrol-700/70">{d.users} aderentes</p>
                <div className="mt-2 flex items-end gap-2">
                  <span className="font-display text-2xl font-bold text-petrol-900">{d.usage}%</span>
                  <span className="inline-flex items-center text-[10px] font-semibold text-emerald-600">
                    <ChevronUp className="h-3 w-3" />
                    uso
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ icon, label, value, delta }: { icon: React.ReactNode; label: string; value: string; delta: string }) {
  return (
    <div className="rounded-2xl border border-petrol-100 p-5">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-petrol-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-petrol-700">
        {icon}
        {label}
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-petrol-900">{value}</p>
      <p className="mt-1 text-[11px] font-semibold text-emerald-600">{delta}</p>
    </div>
  );
}
