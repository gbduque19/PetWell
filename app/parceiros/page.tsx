import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { DemoForm } from "@/components/DemoForm";
import { CheckCircle2, MapPin, Wallet, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Cadastre seu petshop como parceiro",
  description:
    "Encha sua agenda nos dias mais fracos com clientes corporativos recorrentes. Cadastre seu petshop na rede PetWell — sem mensalidade, repasse em D+15.",
  alternates: { canonical: "/parceiros" },
};

export default function Page() {
  return (
    <Section className="!pt-16">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Cadastro de parceiro</span>
          <h1 className="h1 mt-5">
            Vamos ocupar suas <span className="text-amber-600">cadeiras vagas</span>.
          </h1>
          <p className="lead mt-6">
            Cadastre seu petshop em 5 minutos. Visitamos você em 7 dias, assina o contrato digital e
            começa a receber tutores PetWell na semana seguinte.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              { icon: <Wallet className="h-5 w-5" />, t: "Sem mensalidade ou taxa de cadastro", d: "Você só recebe — repasse em D+15 via Pix com NF automática." },
              { icon: <Users className="h-5 w-5" />, t: "Tutores recorrentes", d: "Cada funcionário PetWell tem créditos mensais. Volta no seu petshop sempre." },
              { icon: <MapPin className="h-5 w-5" />, t: "Visibilidade no app e no mapa", d: "Apareça com fotos e avaliações para milhares de tutores em São Paulo." },
              { icon: <CheckCircle2 className="h-5 w-5" />, t: "Sem exclusividade", d: "Continua atendendo seus clientes atuais e outras plataformas. Sem amarras." },
            ].map((b) => (
              <li key={b.t} className="flex gap-4">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-petrol-50 text-petrol-700">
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
          <DemoForm audience="petshop" />
        </div>
      </div>
    </Section>
  );
}
