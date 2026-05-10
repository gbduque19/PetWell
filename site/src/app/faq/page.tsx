import type { Metadata } from "next";
import Section from "@/components/Section";
import FAQ from "@/components/FAQ";
import { FAQS } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ — Perguntas frequentes do RH sobre o benefício PetWell",
  description:
    "Tudo que o RH precisa saber: tributação, integração, rede credenciada, créditos mensais e implementação do benefício pet PetWell.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="bg-hero-grid">
        <div className="container-page py-20 text-center">
          <span className="chip mx-auto">FAQ</span>
          <h1 className="h-display mx-auto mt-5 max-w-3xl">
            Tudo que o RH pergunta antes de fechar.
          </h1>
          <p className="lede mx-auto mt-5 max-w-2xl">
            Tributação, integração, créditos mensais e funcionamento da rede. Se sua dúvida não
            estiver aqui, é só falar com a gente.
          </p>
        </div>
      </section>

      <Section>
        <FAQ />
      </Section>
    </>
  );
}
