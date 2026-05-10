import Link from "next/link";
import { Section } from "@/components/Section";

export default function NotFound() {
  return (
    <Section className="!pt-24">
      <div className="mx-auto max-w-xl text-center">
        <span className="eyebrow">404</span>
        <h1 className="h1 mt-4">Essa página foi passear.</h1>
        <p className="lead mt-4">
          Mas tem um cãozinho esperando voltar para casa. Vamos te levar ao lugar certo.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">Voltar para a home</Link>
          <Link href="/demo" className="btn-ghost">Agendar uma demo</Link>
        </div>
      </div>
    </Section>
  );
}
