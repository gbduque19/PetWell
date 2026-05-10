"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site-data";

const COLORS = ["#1B4F72", "#F39C12", "#143E5C"];

export function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {TESTIMONIALS.map((t, i) => (
        <motion.figure
          key={t.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: i * 0.1 }}
          className="flex h-full flex-col rounded-3xl border border-petrol-100 bg-white p-6 shadow-soft"
        >
          <Quote className="h-7 w-7 text-amber-500" />
          <blockquote className="mt-3 flex-1 text-base leading-relaxed text-petrol-900">
            "{t.quote}"
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 border-t border-petrol-100 pt-4">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ background: COLORS[i % COLORS.length] }}
              aria-hidden
            >
              {t.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div>
              <p className="text-sm font-semibold text-petrol-900">{t.name}</p>
              <p className="text-xs text-petrol-700/70">
                {t.role} · {t.company}
              </p>
            </div>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
