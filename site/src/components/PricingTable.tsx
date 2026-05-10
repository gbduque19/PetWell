"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { PLANS } from "@/lib/site";

export default function PricingTable() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLANS.map((plan, i) => {
        const isFeatured = !!plan.recommended;
        return (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className={`relative flex flex-col rounded-3xl border p-7 ${
              isFeatured
                ? "border-amber/40 bg-gradient-to-b from-white to-amber-50 shadow-glow"
                : "border-slate-200 bg-white shadow-soft"
            }`}
          >
            {isFeatured && (
              <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-amber px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-800">
                <Sparkles size={12} /> Mais escolhido
              </span>
            )}
            <h3 className="font-display text-2xl font-extrabold text-brand-700">{plan.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{plan.description}</p>

            <div className="mt-6 flex items-end gap-2">
              <span className="text-xs font-semibold text-slate-500">R$</span>
              <span className="font-display text-5xl font-extrabold text-brand-700">
                {plan.priceMonthly}
              </span>
              <span className="pb-2 text-xs font-medium text-slate-500">/funcionário/mês</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {plan.credits} crédito{plan.credits > 1 ? "s" : ""} mensal{plan.credits > 1 ? "is" : ""} ·
              cobrança mensal por ativos
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {plan.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check size={16} className="mt-0.5 text-amber-500" /> {h}
                </li>
              ))}
            </ul>

            <Link
              href="/contato"
              className={`mt-8 ${isFeatured ? "btn-primary" : "btn-secondary"} w-full`}
            >
              Falar com especialista
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
