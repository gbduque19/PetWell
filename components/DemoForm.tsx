"use client";

import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

export function DemoForm({
  defaultPlan,
  audience = "empresa",
}: {
  defaultPlan?: string;
  audience?: "empresa" | "petshop";
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    // Simulated integration: in production this would POST to /api/lead
    // (HubSpot, RD Station, Pipefy etc.)
    await new Promise((r) => setTimeout(r, 1100));
    setStatus("ok");
  }

  if (audience === "petshop") {
    return (
      <Wrapper status={status}>
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="Nome do petshop" name="petshop" placeholder="Ex.: PetClub Pinheiros" required />
          <Field label="Bairro" name="bairro" placeholder="Ex.: Pinheiros" required />
          <Field label="Responsável" name="responsavel" placeholder="Nome de quem cuida da operação" required />
          <Field label="WhatsApp" name="phone" placeholder="(11) 90000-0000" required type="tel" />
          <Field label="E-mail" name="email" type="email" placeholder="contato@seupetshop.com.br" required />
          <Field
            label="Quantos atendimentos/mês de banho e tosa?"
            name="volume"
            placeholder="Ex.: 220"
          />
          <Submit status={status} label="Quero ser parceiro" />
        </form>
      </Wrapper>
    );
  }

  return (
    <Wrapper status={status}>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nome" name="nome" placeholder="Como podemos te chamar" required />
          <Field label="E-mail corporativo" name="email" type="email" placeholder="voce@empresa.com" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Empresa" name="empresa" placeholder="Razão social" required />
          <Field label="Cargo" name="cargo" placeholder="Ex.: Head of People" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Tamanho da empresa"
            name="size"
            options={[
              "Até 50 funcionários",
              "51 a 200",
              "201 a 500",
              "501 a 1.000",
              "Mais de 1.000",
            ]}
          />
          <Select
            label="Plano de interesse"
            name="plano"
            defaultValue={defaultPlan}
            options={["Ainda não sei", "Basic — R$59", "Plus — R$99", "Premium — R$149"]}
          />
        </div>
        <Field label="Telefone (opcional)" name="phone" placeholder="(11) 90000-0000" type="tel" />
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-petrol-700">
            Conta um pouco do contexto
          </span>
          <textarea
            name="msg"
            rows={4}
            className="mt-2 w-full rounded-xl border border-petrol-100 bg-white px-4 py-3 text-sm text-petrol-900 outline-none focus:border-petrol-500 focus:ring-2 focus:ring-petrol-200"
            placeholder="Quantos colaboradores em SP, prazo de implantação, dúvidas..."
          />
        </label>
        <p className="text-[11px] leading-relaxed text-petrol-700/70">
          Ao enviar você concorda com nossa política de privacidade. Não compartilhamos dados com
          terceiros.
        </p>
        <Submit status={status} label="Agendar demonstração" />
      </form>
    </Wrapper>
  );
}

function Wrapper({ status, children }: { status: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-petrol-100 bg-white p-6 shadow-soft sm:p-8">
      <AnimatePresence mode="wait">
        {status === "ok" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <CheckCircle2 className="h-14 w-14 text-emerald-500" />
            <h3 className="h3 mt-4">Recebemos seu contato!</h3>
            <p className="mt-2 max-w-md text-sm text-petrol-800/85">
              Um especialista PetWell vai falar com você em até 1 dia útil. Enquanto isso, dá uma olhada
              em alguns cases no nosso blog.
            </p>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-petrol-700">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-petrol-100 bg-white px-4 py-3 text-sm text-petrol-900 outline-none focus:border-petrol-500 focus:ring-2 focus:ring-petrol-200"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
  defaultValue,
}: {
  label: string;
  name: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-petrol-700">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-xl border border-petrol-100 bg-white px-4 py-3 text-sm text-petrol-900 outline-none focus:border-petrol-500 focus:ring-2 focus:ring-petrol-200"
      >
        <option value="">Selecione...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Submit({ status, label }: { status: string; label: string }) {
  return (
    <button
      type="submit"
      disabled={status === "loading"}
      className="btn-primary w-full disabled:opacity-70"
    >
      {status === "loading" ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
        </>
      ) : (
        label
      )}
    </button>
  );
}
