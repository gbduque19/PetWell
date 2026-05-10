"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

type State = "idle" | "submitting" | "success";

export default function DemoForm() {
  const [state, setState] = useState<State>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    employees: "50-100",
    message: "",
  });

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("submitting");
    // Integração simulada — em produção, ligar a HubSpot/RD/Pipedrive.
    setTimeout(() => setState("success"), 900);
  };

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card text-center"
      >
        <CheckCircle2 size={36} className="mx-auto text-amber-500" />
        <h3 className="mt-4 font-display text-2xl font-extrabold text-brand-700">
          Recebemos sua solicitação!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Em até 1 dia útil, nosso time de Customer Success entra em contato com {form.name || "você"}{" "}
          para agendar a demo personalizada para a {form.company || "sua empresa"}.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Seu nome"
          required
          value={form.name}
          onChange={(v) => update("name", v)}
          placeholder="Marina Cordeiro"
        />
        <Input
          label="Email corporativo"
          required
          type="email"
          value={form.email}
          onChange={(v) => update("email", v)}
          placeholder="marina@empresa.com.br"
        />
        <Input
          label="Empresa"
          required
          value={form.company}
          onChange={(v) => update("company", v)}
          placeholder="Loft Engenharia"
        />
        <Input
          label="Cargo"
          required
          value={form.role}
          onChange={(v) => update("role", v)}
          placeholder="Head de People"
        />
        <Field label="Tamanho do time">
          <select
            value={form.employees}
            onChange={(e) => update("employees", e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-brand-700 focus:border-brand-400 focus:outline-none"
          >
            <option>50-100</option>
            <option>101-250</option>
            <option>251-500</option>
            <option>501-1000</option>
            <option>1000+</option>
          </select>
        </Field>
      </div>
      <Field label="Conta um pouco do seu objetivo">
        <textarea
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          rows={4}
          placeholder="Estamos avaliando benefícios diferenciados para o programa de retenção 2026."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-brand-700 focus:border-brand-400 focus:outline-none"
        />
      </Field>

      <button type="submit" disabled={state === "submitting"} className="btn-primary mt-2">
        {state === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Enviando…
          </>
        ) : (
          "Quero conhecer a PetWell"
        )}
      </button>
      <p className="text-[11px] text-slate-500">
        Ao enviar, você aceita nossa{" "}
        <a className="underline hover:text-brand-600" href="#privacidade">
          Política de Privacidade
        </a>{" "}
        em conformidade com a LGPD.
      </p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <Field label={label}>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-brand-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
      />
    </Field>
  );
}
