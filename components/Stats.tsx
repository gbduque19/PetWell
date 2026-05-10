"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/site-data";

export function Stats() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: i * 0.08 }}
          className="rounded-2xl border border-petrol-100 bg-white p-5 shadow-soft"
        >
          <p className="font-display text-3xl font-extrabold text-petrol-900">{s.value}</p>
          <p className="mt-1 text-sm leading-snug text-petrol-800">{s.label}</p>
          <p className="mt-2 text-[10px] uppercase tracking-wider text-petrol-700/60">
            {s.source}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

export function LogoCloud({ logos }: { logos: string[] }) {
  return (
    <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-4 lg:grid-cols-8">
      {logos.map((l) => (
        <div
          key={l}
          className="flex h-12 items-center justify-center rounded-lg bg-white text-sm font-semibold tracking-tight text-petrol-700/70 ring-1 ring-petrol-100"
        >
          {l}
        </div>
      ))}
    </div>
  );
}
