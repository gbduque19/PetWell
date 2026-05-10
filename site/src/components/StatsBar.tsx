"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "44%", label: "dos lares em SP têm cachorro" },
  { value: "3,2x", label: "mais propensão de aceitar oferta com benefício pet" },
  { value: "R$ 59", label: "custo inicial por funcionário ativo" },
  { value: "14 dias", label: "do contrato à ativação do benefício" },
];

export default function StatsBar() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="container-page grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="text-center sm:text-left"
          >
            <div className="font-display text-3xl font-extrabold text-brand-700">{s.value}</div>
            <div className="mt-1 text-xs font-medium text-slate-500">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
