"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, MapPin, BadgeCheck } from "lucide-react";

const KPIS = [
  { icon: <Users size={16} />, label: "Adesão", value: "62%", trend: "+8 pp vs. mês anterior" },
  { icon: <BadgeCheck size={16} />, label: "NPS interno", value: "78", trend: "Top 3 dos benefícios" },
  { icon: <TrendingUp size={16} />, label: "Retenção +", value: "12%", trend: "no público elegível" },
  { icon: <MapPin size={16} />, label: "Cobertura", value: "94%", trend: "dos elegíveis em SP" },
];

const USAGE = [
  { region: "Pinheiros / V. Madalena", value: 92 },
  { region: "Itaim / V. Olímpia", value: 84 },
  { region: "Moema / Brooklin", value: 71 },
  { region: "Tatuapé / Mooca", value: 58 },
  { region: "Santana / Zona Norte", value: 46 },
  { region: "Saúde / Ipiranga", value: 38 },
];

const SERVICE_MIX = [
  { label: "Banho", value: 48, color: "#1B4F72" },
  { label: "Tosa", value: 31, color: "#3270A8" },
  { label: "Creche", value: 21, color: "#F39C12" },
];

export default function HRDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="chip">Demonstração — dashboard do RH</span>
          <h3 className="h-section mt-3">Use real do benefício, em tempo real</h3>
        </div>
        <div className="text-xs text-slate-500">Empresa demo · 240 elegíveis · maio/2026</div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPIS.map((k) => (
          <div key={k.label} className="rounded-2xl border border-slate-200 bg-bg p-4">
            <div className="flex items-center gap-2 text-brand-600">
              {k.icon}
              <span className="text-[11px] font-semibold uppercase tracking-wider">{k.label}</span>
            </div>
            <div className="mt-2 font-display text-3xl font-extrabold text-brand-700">{k.value}</div>
            <div className="text-xs text-amber-600">{k.trend}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-brand-700">Uso por região (% adesão)</span>
            <span className="text-xs text-slate-500">Últimos 30 dias</span>
          </div>
          <div className="space-y-3">
            {USAGE.map((u, i) => (
              <div key={u.region}>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>{u.region}</span>
                  <span className="font-semibold text-brand-700">{u.value}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${u.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.05 }}
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-amber-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-brand-700">Mix de serviços</span>
            <span className="text-xs text-slate-500">Maio</span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full">
            {SERVICE_MIX.map((s) => (
              <div
                key={s.label}
                style={{ width: `${s.value}%`, backgroundColor: s.color }}
                className="h-full"
              />
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICE_MIX.map((s) => (
              <li key={s.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                  {s.label}
                </span>
                <span className="font-semibold text-brand-700">{s.value}%</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
            Reporting exportável em CSV/PDF e API REST para integração com TOTVS, Senior e Workday.
          </div>
        </div>
      </div>
    </motion.div>
  );
}
