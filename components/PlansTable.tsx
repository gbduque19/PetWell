"use client";

import { motion } from "framer-motion";
import { Check, X, Star } from "lucide-react";
import Link from "next/link";
import { PLANS } from "@/lib/site-data";

export function PlansTable() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLANS.map((plan, i) => {
        const featured = !!plan.highlight;
        return (
          <motion.div
            key={plan.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`relative flex flex-col rounded-3xl border p-7 ${
              featured
                ? "border-amber-500 bg-gradient-to-b from-white to-amber-50 shadow-glow"
                : "border-petrol-100 bg-white shadow-soft"
            }`}
          >
            {featured && (
              <span className="absolute -top-3 left-7 inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-petrol-900">
                <Star className="h-3.5 w-3.5" /> Mais escolhido
              </span>
            )}
            <header>
              <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">{plan.name}</p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-display text-4xl font-extrabold text-petrol-900">
                  R$ {plan.price}
                </span>
                <span className="text-sm text-petrol-700/70">/funcionário/mês</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-petrol-800/85">{plan.description}</p>
              <p className="mt-3 text-xs font-medium text-petrol-700/70">
                Indicado para: {plan.recommendedFor}
              </p>
            </header>

            <ul className="mt-6 space-y-3 text-sm text-petrol-800">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-amber-500" />
                  <span>{f}</span>
                </li>
              ))}
              {plan.notIncluded?.map((f) => (
                <li key={f} className="flex gap-2 text-petrol-700/50">
                  <X className="mt-0.5 h-4 w-4 flex-none" />
                  <span className="line-through">{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex-1" />
            <Link
              href={`/demo?plano=${plan.slug}`}
              className={featured ? "btn-accent w-full" : "btn-primary w-full"}
            >
              Quero esse plano
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
