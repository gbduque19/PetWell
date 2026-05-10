"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Store, ArrowRight, Sparkles } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Hero() {
  return (
    <section className="bg-hero-grid">
      <div className="container-page pt-16 pb-16 sm:pt-24 sm:pb-20">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="text-center">
          <motion.span variants={itemVariants} className="chip">
            <Sparkles size={14} className="text-amber" />
            Pioneiro no Brasil — modelo Gympass para cães
          </motion.span>
          <motion.h1 variants={itemVariants} className="h-display mt-6">
            O benefício corporativo que a sua equipe<br className="hidden sm:block" />{" "}
            <span className="bg-gradient-to-r from-brand-600 to-amber bg-clip-text text-transparent">
              vai realmente usar.
            </span>
          </motion.h1>
          <motion.p variants={itemVariants} className="lede mx-auto mt-6 max-w-2xl">
            PetWell é o primeiro benefício B2B de banho, tosa e creche para cães do Brasil. A empresa
            paga por funcionário ativo, o time agenda em uma rede credenciada de petshops em São
            Paulo. Sem fricção, com ROI mensurável.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2"
        >
          <AudienceCard
            tag="Para empresas"
            icon={<Building2 size={20} />}
            title="RH que quer reter talentos"
            description="Ofereça um benefício que 44% dos lares paulistas usariam. Custo previsível por funcionário ativo, integração com TOTVS e Senior, dashboard com ROI estimado."
            ctaLabel="Solicitar demo"
            ctaHref="/contato"
            secondaryHref="/empresas"
            secondaryLabel="Como funciona"
            accent="brand"
          />
          <AudienceCard
            tag="Para petshops"
            icon={<Store size={20} />}
            title="Petshop que quer agenda cheia"
            description="Receba clientes recorrentes da PetWell, com repasses semanais e gestão de agenda. Credenciamento em 7 dias, sem mensalidade fixa."
            ctaLabel="Quero ser parceiro"
            ctaHref="/petshops#cadastro"
            secondaryHref="/petshops"
            secondaryLabel="Saiba mais"
            accent="amber"
          />
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="show"
          className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-wider text-brand-600/80"
        >
          <span>+80 petshops na rede</span>
          <span className="text-brand-200">•</span>
          <span>50–500 funcionários</span>
          <span className="text-brand-200">•</span>
          <span>Cobertura SP capital + RMSP</span>
          <span className="text-brand-200">•</span>
          <span>Setup em 14 dias</span>
        </motion.div>
      </div>
    </section>
  );
}

type AudienceCardProps = {
  tag: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  accent: "brand" | "amber";
};

function AudienceCard(props: AudienceCardProps) {
  const accentBg = props.accent === "brand" ? "bg-brand-700" : "bg-amber-500";
  const accentText = props.accent === "brand" ? "text-white" : "text-brand-800";
  const buttonClass = props.accent === "brand" ? "btn-primary" : "btn-primary";

  return (
    <motion.div variants={itemVariants} className="card group flex flex-col">
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentBg} ${accentText}`}>
          {props.icon}
        </span>
        <span className="chip">{props.tag}</span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold text-brand-700">{props.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{props.description}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href={props.ctaHref} className={buttonClass}>
          {props.ctaLabel}
          <ArrowRight size={16} />
        </Link>
        <Link href={props.secondaryHref} className="btn-secondary">
          {props.secondaryLabel}
        </Link>
      </div>
    </motion.div>
  );
}
