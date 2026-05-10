"use client";

import { motion } from "framer-motion";
import { Building2, Users, BarChart3, FileSignature, CalendarCheck, PawPrint } from "lucide-react";
import { useState } from "react";

const COMPANY_STEPS = [
  {
    icon: <FileSignature size={20} />,
    title: "Contrato e onboarding",
    description:
      "Em até 14 dias o RH define o plano padrão (Basic, Plus ou Premium), envia a base de elegíveis via API ou planilha e ativa a comunicação interna com o kit oficial PetWell.",
  },
  {
    icon: <Users size={20} />,
    title: "Funcionários ativam o benefício",
    description:
      "Cada colaborador baixa o app, cadastra o pet, escolhe o petshop credenciado mais conveniente e começa a usar os créditos mensais sem qualquer custo adicional.",
  },
  {
    icon: <BarChart3 size={20} />,
    title: "RH acompanha resultados",
    description:
      "Dashboard com adesão, NPS interno, uso por região e cálculo de retorno em retenção. Faturamento mensal por funcionário ativo, sem encargos trabalhistas.",
  },
];

const EMPLOYEE_STEPS = [
  {
    icon: <PawPrint size={20} />,
    title: "Cadastra o pet no app",
    description:
      "Em 2 minutos o tutor adiciona o cachorro, raça, porte e preferências. Sem mensalidade, sem coparticipação obrigatória.",
  },
  {
    icon: <CalendarCheck size={20} />,
    title: "Agenda em um clique",
    description:
      "Escolhe banho, tosa ou creche em qualquer petshop credenciado. Os créditos do plano são debitados automaticamente.",
  },
  {
    icon: <Building2 size={20} />,
    title: "Aproveita um benefício único",
    description:
      "O empregador cuida de quem cuida do seu cachorro. Ranking interno mostra que esse é o benefício com maior NPS após plano de saúde.",
  },
];

export default function HowItWorks() {
  const [tab, setTab] = useState<"company" | "employee">("company");
  const steps = tab === "company" ? COMPANY_STEPS : EMPLOYEE_STEPS;

  return (
    <div>
      <div className="mb-8 inline-flex rounded-full border border-brand/15 bg-white p-1 shadow-soft">
        <button
          onClick={() => setTab("company")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "company" ? "bg-brand-700 text-white" : "text-brand-700"
          }`}
        >
          Para a empresa
        </button>
        <button
          onClick={() => setTab("employee")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "employee" ? "bg-brand-700 text-white" : "text-brand-700"
          }`}
        >
          Para o funcionário
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <motion.div
            key={`${tab}-${step.title}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="card relative overflow-hidden"
          >
            <span className="absolute right-5 top-5 font-display text-5xl font-extrabold text-brand-50">
              0{i + 1}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              {step.icon}
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-brand-700">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
