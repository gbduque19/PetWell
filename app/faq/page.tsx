import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "FAQ — Perguntas frequentes",
  description:
    "Respostas para empresas, petshops e funcionários sobre como funciona o benefício corporativo PetWell.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <>
      <Section className="!pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Perguntas frequentes</span>
          <h1 className="h1 mt-5">Respostas diretas, sem rodeios.</h1>
          <p className="lead mt-6">
            Não achou o que procurava? <Link href="/demo" className="text-amber-600 underline">Fale com a gente</Link>.
          </p>
        </div>

        <div className="mt-14 space-y-12">
          <div>
            <h2 className="h3">Para empresas</h2>
            <div className="mt-5"><FaqAccordion filter="empresa" /></div>
          </div>
          <div>
            <h2 className="h3">Para petshops</h2>
            <div className="mt-5"><FaqAccordion filter="petshop" /></div>
          </div>
          <div>
            <h2 className="h3">Para o funcionário</h2>
            <div className="mt-5"><FaqAccordion filter="geral" /></div>
          </div>
        </div>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
