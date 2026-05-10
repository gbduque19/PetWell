import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { DemoForm } from "@/components/DemoForm";
import { CheckCircle2, Clock, ShieldCheck, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Agendar demonstração",
  description:
    "Em 30 minutos você sai com proposta na mão. Demonstração ao vivo do dashboard e simulação de ROI com seus números.",
  alternates: { canonical: "/demo" },
};

export default function Page({ searchParams }: { searchParams: { plano?: string } }) {
  return (
    <Section className="!pt-16">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Agende uma conversa</span>
          <h1 className="h1 mt-5">
            30 minutos. Você sai com <span className="text-amber-600">proposta na mão</span>.
          </h1>
          <p className="lead mt-6">
            Conta um pouco do contexto da sua empresa. Um especialista PetWell volta em até 1 dia útil
            com agenda e proposta inicial.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              { icon: <Clock className="h-5 w-5" />, t: "Reunião de 30 minutos", d: "Demo do dashboard, simulação de ROI ao vivo, proposta comercial customizada." },
              { icon: <TrendingUp className="h-5 w-5" />, t: "Levantamento de impacto", d: "Trazemos benchmark do seu setor: adesão esperada, redução de turnover e impacto em employer branding." },
              { icon: <ShieldCheck className="h-5 w-5" />, t: "Sem compromisso", d: "Receba a proposta, leve para o board, decida no seu tempo. Não tem follow-up agressivo." },
              { icon: <CheckCircle2 className="h-5 w-5" />, t: "Implantação em 7 dias", d: "Após assinatura, time de Customer Success conduz o lançamento ao seu time." },
            ].map((b) => (
              <li key={b.t} className="flex gap-4">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  {b.icon}
                </span>
                <div>
                  <p className="font-display text-base font-bold text-petrol-900">{b.t}</p>
                  <p className="text-sm leading-relaxed text-petrol-800/85">{b.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <DemoForm defaultPlan={searchParams.plano} />
        </div>
      </div>
    </Section>
  );
}
