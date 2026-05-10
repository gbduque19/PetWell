"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site";

export default function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {TESTIMONIALS.map((t, i) => (
        <motion.figure
          key={t.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
          className="card flex h-full flex-col"
        >
          <Quote size={22} className="text-amber-500" />
          <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-6 border-t border-slate-100 pt-4 text-sm">
            <div className="font-semibold text-brand-700">{t.name}</div>
            <div className="text-xs text-slate-500">
              {t.role} · {t.company}
            </div>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
