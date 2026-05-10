import type { Metadata } from "next";
import Section from "@/components/Section";
import DemoForm from "@/components/DemoForm";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solicitar demo — PetWell para empresas",
  description:
    "Agende uma demo da PetWell para o seu RH. Em 30 minutos preparamos um business case com seus dados de headcount e cobertura geográfica.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <>
      <section className="bg-hero-grid">
        <div className="container-page py-20">
          <span className="chip">Solicitar demo</span>
          <h1 className="h-display mt-5 max-w-3xl">
            30 minutos para entender se a PetWell faz sentido para a sua empresa.
          </h1>
          <p className="lede mt-5 max-w-2xl">
            Preencha os dados — em até 1 dia útil enviamos uma proposta com simulação financeira e
            cobertura de petshops na sua região.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-3">
            <DemoForm />
          </div>
          <aside className="md:col-span-2 space-y-4">
            <div className="card">
              <h3 className="font-display text-lg font-bold text-brand-700">O que esperar da demo</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>· Diagnóstico do seu portfólio de benefícios atual</li>
                <li>· Simulação de adesão por região e ROI estimado</li>
                <li>· Mapeamento de petshops parceiros próximos ao seu time</li>
                <li>· Próximos passos (piloto ou rollout) sem compromisso</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="font-display text-lg font-bold text-brand-700">Outros canais</h3>
              <ul className="mt-3 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-amber-500" /> {SITE.email}
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-amber-500" /> {SITE.phone}
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={16} className="text-amber-500" /> {SITE.city}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
