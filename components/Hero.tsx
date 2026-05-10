"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Store, ShieldCheck, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-petrol" aria-hidden />
      <div className="absolute inset-0 bg-grid-faint [background-size:36px_36px] opacity-40" aria-hidden />

      <div className="container-tight relative grid gap-10 pb-16 pt-12 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Pioneiro no Brasil · Modelo Gympass
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="h1 mt-5"
          >
            O benefício corporativo que <span className="text-amber-600">reduz turnover</span> e
            mostra cuidado pelo time.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="lead mt-6 max-w-xl"
          >
            PetWell é o primeiro benefício pet B2B do Brasil: créditos mensais de banho, tosa e creche
            em uma rede credenciada de petshops em São Paulo. Você paga por funcionário, igual ao Gympass.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/demo" className="btn-primary">
              Agendar demonstração para o RH
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/planos" className="btn-ghost">
              Ver planos e preços
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-petrol-700/80"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-amber-500" />
              Sem multa, sem fidelidade
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-amber-500" />
              +120 petshops parceiros em SP
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-amber-500" />
              Já adotado por empresas de tech, advocacia e logística
            </span>
          </motion.div>
        </div>

        {/* Dual audience cards */}
        <div className="grid gap-4 lg:col-span-5">
          <AudienceCard
            tone="petrol"
            icon={<Building2 className="h-5 w-5" />}
            tag="Para empresas"
            title="Quero oferecer como benefício"
            desc="Atraia, retenha e engaje seu time com um benefício diferenciado. ROI medido em redução de turnover."
            cta="Agendar demo para o RH"
            href="/demo"
          />
          <AudienceCard
            tone="amber"
            icon={<Store className="h-5 w-5" />}
            tag="Para petshops"
            title="Quero ser parceiro"
            desc="Encha sua agenda nos dias mais fracos com clientes recorrentes. Sem mensalidade, repasse em D+15."
            cta="Cadastrar meu petshop"
            href="/parceiros"
          />
        </div>
      </div>
    </section>
  );
}

function AudienceCard({
  tone,
  icon,
  tag,
  title,
  desc,
  cta,
  href,
}: {
  tone: "petrol" | "amber";
  icon: React.ReactNode;
  tag: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
}) {
  const styles =
    tone === "petrol"
      ? "border-petrol-200 bg-gradient-to-br from-petrol-700 to-petrol-900 text-white"
      : "border-amber-300 bg-gradient-to-br from-amber-50 to-white text-petrol-900";
  const ctaCls = tone === "petrol" ? "btn-accent" : "btn-primary";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: tone === "petrol" ? 0.18 : 0.28 }}
      className={`group flex items-start gap-5 rounded-3xl border p-6 shadow-soft transition hover:-translate-y-0.5 ${styles}`}
    >
      <div
        className={`flex h-11 w-11 flex-none items-center justify-center rounded-2xl ${
          tone === "petrol" ? "bg-white/15 text-amber-300" : "bg-petrol-700 text-white"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1">
        <p className={`text-[11px] font-semibold uppercase tracking-wider ${tone === "petrol" ? "text-amber-300" : "text-petrol-700"}`}>
          {tag}
        </p>
        <p className="mt-1 font-display text-xl font-bold leading-snug">{title}</p>
        <p className={`mt-2 text-sm leading-relaxed ${tone === "petrol" ? "text-petrol-100/85" : "text-petrol-800/85"}`}>
          {desc}
        </p>
        <Link href={href} className={`${ctaCls} mt-4`}>
          {cta} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  );
}
