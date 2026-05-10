"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Star, Search } from "lucide-react";
import { PARTNERS } from "@/lib/site";

export default function PartnerMap() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(PARTNERS[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PARTNERS;
    return PARTNERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.neighborhood.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  const activePartner = PARTNERS.find((p) => p.id === active);

  return (
    <div className="grid gap-6 md:grid-cols-5">
      <div className="md:col-span-3">
        <div className="card relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-brand-50 via-white to-amber-50 p-0">
          {/* Mock SP map shapes */}
          <svg
            viewBox="0 0 100 75"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M 6 0 L 0 0 0 6" fill="none" stroke="rgba(27,79,114,0.06)" strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width="100" height="75" fill="url(#grid)" />
            <path
              d="M5 20 Q 20 10 35 18 T 70 12 T 95 22 L 95 70 Q 80 72 65 65 T 35 68 T 5 60 Z"
              fill="rgba(27,79,114,0.06)"
              stroke="rgba(27,79,114,0.18)"
              strokeWidth="0.4"
            />
            <path d="M0 38 Q 30 32 55 40 T 100 36" stroke="rgba(243,156,18,0.5)" strokeWidth="0.5" fill="none" />
            <path d="M40 0 Q 45 30 50 50 T 60 75" stroke="rgba(27,79,114,0.25)" strokeWidth="0.5" fill="none" />
          </svg>

          {filtered.map((p) => {
            const isActive = p.id === active;
            return (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 ${
                  isActive ? "z-20" : "z-10"
                }`}
                aria-label={`${p.name} em ${p.neighborhood}`}
              >
                <span
                  className={`block rounded-full ${
                    isActive ? "bg-amber" : "bg-brand-700"
                  } p-2 text-white shadow-soft transition group-hover:scale-110`}
                >
                  <MapPin size={14} />
                </span>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-soft"
                  >
                    {p.name} · {p.neighborhood}
                  </motion.span>
                )}
              </button>
            );
          })}

          <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-700 shadow-soft">
            Mock — região metropolitana de SP
          </div>
        </div>
      </div>

      <div className="md:col-span-2">
        <div className="card flex h-full flex-col">
          <label className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar bairro, serviço ou nome"
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
            />
          </label>

          <div className="mt-5 flex-1 space-y-2 overflow-y-auto pr-1" style={{ maxHeight: 360 }}>
            {filtered.map((p) => {
              const isActive = p.id === active;
              return (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    isActive
                      ? "border-amber bg-amber-50"
                      : "border-slate-200 bg-white hover:border-brand-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-brand-700">{p.name}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                      <Star size={12} fill="currentColor" /> {p.rating.toFixed(1)}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">{p.neighborhood} · São Paulo</div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {p.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <p className="px-2 py-6 text-center text-sm text-slate-500">
                Nenhum parceiro encontrado para “{query}”.
              </p>
            )}
          </div>

          {activePartner && (
            <div className="mt-4 rounded-2xl bg-brand-700 p-4 text-white">
              <div className="text-xs uppercase tracking-wider text-amber-300">Selecionado</div>
              <div className="mt-1 font-display text-lg font-extrabold">{activePartner.name}</div>
              <div className="text-xs text-white/70">
                {activePartner.neighborhood} · Avaliação {activePartner.rating.toFixed(1)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
