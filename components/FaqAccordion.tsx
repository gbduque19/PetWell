"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ, FAQItem } from "@/lib/site-data";

export function FaqAccordion({ filter = "geral" }: { filter?: FAQItem["audience"] | "todas" }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = FAQ.filter((f) => (filter === "todas" ? true : f.audience === filter || filter === "geral"));

  return (
    <ul className="divide-y divide-petrol-100 overflow-hidden rounded-2xl border border-petrol-100 bg-white shadow-soft">
      {items.map((item, i) => (
        <li key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
            aria-expanded={open === i}
          >
            <span className="font-display text-base font-semibold text-petrol-900">{item.q}</span>
            <Plus
              className={`h-5 w-5 flex-none text-amber-500 transition-transform ${open === i ? "rotate-45" : ""}`}
            />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-sm leading-relaxed text-petrol-800/85">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}
