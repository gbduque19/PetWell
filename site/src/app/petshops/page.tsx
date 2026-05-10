"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Section from "@/components/Section";
import PartnerMap from "@/components/PartnerMap";
import { CheckCircle2, Loader2, Store, Wallet, CalendarDays, BadgeCheck } from "lucide-react";

const BENEFITS = [
  {
    icon: <Wallet size={20} />,
    title: "Repasse semanal",
    description:
      "Sem mensalidade, sem taxa de adesão. Pagamento toda terça-feira via Pix com nota fiscal automática.",
  },
  {
    icon: <CalendarDays size={20} />,
    title: "Agenda cheia, demanda recorrente",
    description:
      "Funcionários da rede contratante usam o benefício no mesmo bairro do trabalho ou de casa, gerando recorrência.",
  },
  {
    icon: <BadgeCheck size={20} />,
    title: "Selo de petshop credenciado",
    description:
      "Receba o selo PetWell, treinamento de equipe e materiais de comunicação para divulgar a parceria.",
  },
  {
    icon: <Store size={20} />,
    title: "Integração com sua rotina",
    description:
      "Use a webapp PetWell ou integre via API ao seu sistema (Vetus, Pet Sistemas, GestãoVet).",
  },
];

export default function PetshopsPage() {
  return (
    <>
      <section className="bg-hero-grid">
        <div className="container-page py-20">
          <span className="chip">Para petshops</span>
          <h1 className="h-display mt-5 max-w-3xl">
            Encha sua agenda com clientes recorrentes do benefício corporativo PetWell.
          </h1>
          <p className="lede mt-5 max-w-2xl">
            A PetWell é o "Gympass para cães" — empresas pagam pelos serviços do seu petshop como
            benefício para os funcionários. Você ganha previsibilidade, sem mensalidade fixa e com
            repasse semanal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#cadastro" className="btn-primary">
              Quero ser parceiro
            </a>
            <a href="#beneficios" className="btn-secondary">
              Como funciona
            </a>
          </div>
        </div>
      </section>

      <Section
        id="beneficios"
        eyebrow="Por que ser parceiro"
        title="Mais agenda, menos esforço comercial"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {BENEFITS.map((b) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="card flex gap-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                {b.icon}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-700">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Rede"
        title="Onde estão os parceiros hoje"
        description="A PetWell credencia petshops em locais estratégicos da capital paulista, próximos a bairros corporativos e residenciais com alta densidade de tutores."
      >
        <PartnerMap />
      </Section>

      <Section
        eyebrow="Credenciamento"
        title="Cadastre seu petshop em 2 minutos"
        description="Receba contato em até 2 dias úteis. Credenciamento completo em até 7 dias após validação."
        id="cadastro"
      >
        <PartnerForm />
      </Section>
    </>
  );
}

function PartnerForm() {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    petshop: "",
    owner: "",
    phone: "",
    email: "",
    neighborhood: "",
    services: "Banho, Tosa",
  });

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 900);
  };

  if (done) {
    return (
      <div className="card mx-auto max-w-2xl text-center">
        <CheckCircle2 size={36} className="mx-auto text-amber-500" />
        <h3 className="mt-4 font-display text-2xl font-extrabold text-brand-700">
          Cadastro recebido!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Em até 2 dias úteis nosso time de Parcerias entra em contato com {form.owner || "você"}{" "}
          para validar o credenciamento da {form.petshop || "sua loja"}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card mx-auto grid max-w-3xl gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Nome do petshop" value={form.petshop} onChange={(v) => update("petshop", v)} required />
        <Input label="Responsável" value={form.owner} onChange={(v) => update("owner", v)} required />
        <Input label="WhatsApp" value={form.phone} onChange={(v) => update("phone", v)} required />
        <Input label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} required />
        <Input
          label="Bairro principal de atuação"
          value={form.neighborhood}
          onChange={(v) => update("neighborhood", v)}
          required
        />
        <Input
          label="Serviços oferecidos"
          value={form.services}
          onChange={(v) => update("services", v)}
          placeholder="Banho, Tosa, Creche"
          required
        />
      </div>
      <button type="submit" disabled={busy} className="btn-primary mt-2">
        {busy ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Enviando…
          </>
        ) : (
          "Quero credenciar meu petshop"
        )}
      </button>
      <p className="text-[11px] text-slate-500">
        Sem mensalidade, sem taxa de adesão. O repasse é por serviço efetivamente realizado.
      </p>
    </form>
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
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-brand-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
      />
    </label>
  );
}
