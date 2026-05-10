import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { POSTS } from "@/lib/blog";
import { ArrowRight, BookOpenText } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — Insights de RH, mercado pet e benefícios",
  description:
    "Pillar pages e cluster posts sobre benefícios corporativos inovadores, saúde e bem-estar pet, mercado pet no Brasil e cultura organizacional pet-friendly.",
  alternates: { canonical: "/blog" },
};

export default function Page() {
  const featured = POSTS[0];
  const rest = POSTS.slice(1);

  return (
    <>
      <Section className="!pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Blog PetWell</span>
          <h1 className="h1 mt-5">Insights para RH, founders e o mercado pet brasileiro.</h1>
          <p className="lead mt-6">
            Pillar pages com benchmarks, cluster posts com playbooks. Sem fofura — só conteúdo que
            ajuda você a tomar decisão.
          </p>
        </div>

        <article className="mt-14 grid gap-8 overflow-hidden rounded-3xl border border-petrol-100 bg-white shadow-soft lg:grid-cols-[1.2fr_1fr]">
          <div className="aspect-[16/10] bg-gradient-to-br from-petrol-700 via-petrol-800 to-petrol-900 p-8 text-white sm:p-12 lg:aspect-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold text-petrol-900">
              <BookOpenText className="h-3.5 w-3.5" /> Pillar
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-4 text-petrol-100/85">{featured.excerpt}</p>
          </div>
          <div className="flex flex-col p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700/70">
              {featured.pillar} · {featured.readingTime}
            </p>
            <div className="mt-3 text-sm text-petrol-800/85">
              Por {featured.author.name}, {featured.author.role}
            </div>
            <div className="flex-1" />
            <Link href={`/blog/${featured.slug}`} className="btn-primary mt-8 self-start">
              Ler artigo completo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card group transition hover:-translate-y-0.5 hover:shadow-glow">
              <span className="inline-flex rounded-full bg-petrol-50 px-3 py-1 text-[11px] font-semibold text-petrol-700">
                {p.category} · {p.pillar}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-petrol-900 group-hover:text-amber-600">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-petrol-800/85">{p.excerpt}</p>
              <p className="mt-5 text-xs text-petrol-700/70">
                {p.author.name} · {p.readingTime}
              </p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
