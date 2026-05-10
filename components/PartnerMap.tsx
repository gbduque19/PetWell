"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";
import { PARTNERS } from "@/lib/site-data";

const BOUNDS = {
  minLat: -23.65,
  maxLat: -23.49,
  minLng: -46.74,
  maxLng: -46.55,
};

function project(lat: number, lng: number) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * 100;
  const y = (1 - (lat - BOUNDS.minLat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 100;
  return { x, y };
}

const FILTERS = ["Todos", "Banho", "Tosa", "Creche"] as const;

export function PartnerMap() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Todos");
  const [active, setActive] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      PARTNERS.filter((p) =>
        filter === "Todos" ? true : p.services.some((s) => s.toLowerCase().includes(filter.toLowerCase())),
      ),
    [filter],
  );

  return (
    <div id="mapa" className="overflow-hidden rounded-3xl border border-petrol-100 bg-white shadow-soft">
      <div className="grid lg:grid-cols-[1fr_360px]">
        <div className="relative aspect-[4/3] bg-petrol-50/60">
          <div className="absolute inset-0 bg-grid-faint [background-size:32px_32px]" />
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden
          >
            <path
              d="M10,30 C20,18 35,22 45,28 C55,34 65,28 78,32 C90,36 92,55 86,68 C78,82 60,85 44,80 C28,75 12,68 10,52 Z"
              fill="rgba(27,79,114,0.06)"
              stroke="rgba(27,79,114,0.15)"
              strokeWidth="0.4"
            />
            <path d="M0,55 L100,48" stroke="rgba(27,79,114,0.12)" strokeWidth="0.3" />
            <path d="M0,40 L100,36" stroke="rgba(27,79,114,0.12)" strokeWidth="0.3" />
            <path d="M48,0 L52,100" stroke="rgba(27,79,114,0.12)" strokeWidth="0.3" />
          </svg>

          <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-petrol-700 shadow-soft">
            São Paulo · Capital
          </div>

          {visible.map((p, i) => {
            const { x, y } = project(p.lat, p.lng);
            const isActive = active === p.name;
            return (
              <motion.button
                key={p.name}
                onMouseEnter={() => setActive(p.name)}
                onFocus={() => setActive(p.name)}
                onClick={() => setActive(p.name)}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                aria-label={`Petshop ${p.name} em ${p.neighborhood}`}
              >
                <span className="relative flex h-3.5 w-3.5">
                  <span className={`absolute inline-flex h-full w-full rounded-full ${isActive ? "animate-ping bg-amber-400" : "bg-amber-500/40"}`}></span>
                  <span className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white ${isActive ? "bg-amber-500" : "bg-petrol-700"}`}></span>
                </span>
                {isActive && (
                  <div className="pointer-events-none absolute left-1/2 top-5 z-10 w-44 -translate-x-1/2 rounded-xl bg-white p-2.5 text-left shadow-soft ring-1 ring-petrol-100">
                    <p className="text-[11px] font-semibold text-petrol-900">{p.name}</p>
                    <p className="text-[10px] text-petrol-700/70">{p.neighborhood}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      {p.rating}
                    </p>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="border-t border-petrol-100 lg:border-l lg:border-t-0">
          <div className="flex flex-wrap gap-2 border-b border-petrol-100 p-4">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  filter === f
                    ? "bg-petrol-700 text-white"
                    : "bg-petrol-50 text-petrol-700 hover:bg-petrol-100"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <ul className="max-h-[420px] overflow-y-auto divide-y divide-petrol-100">
            {visible.map((p) => (
              <li key={p.name}>
                <button
                  onMouseEnter={() => setActive(p.name)}
                  onFocus={() => setActive(p.name)}
                  className={`flex w-full items-start gap-3 p-4 text-left transition hover:bg-petrol-50 ${
                    active === p.name ? "bg-amber-50/60" : ""
                  }`}
                >
                  <MapPin className="mt-0.5 h-4 w-4 flex-none text-amber-500" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-petrol-900">{p.name}</p>
                    <p className="text-xs text-petrol-700/70">{p.neighborhood}</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {p.services.map((s) => (
                        <span key={s} className="rounded-full bg-petrol-50 px-2 py-0.5 text-[10px] font-medium text-petrol-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      {p.rating}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
