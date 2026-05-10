"use client";

import { motion } from "framer-motion";

type Step = { title: string; desc: string };

export function HowItWorks({ steps, eyebrow }: { steps: Step[]; eyebrow?: string }) {
  return (
    <div>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <ol className="mt-6 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <motion.li
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.08 }}
            className="relative rounded-2xl border border-petrol-100 bg-white p-6 shadow-soft"
          >
            <span className="font-display text-5xl font-extrabold text-amber-500/30">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 font-display text-lg font-bold text-petrol-900">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-petrol-800/85">{s.desc}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
