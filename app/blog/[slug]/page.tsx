import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/Section";
import { POSTS, getPost } from "@/lib/blog";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site-data";

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = getPost(params.slug);
  if (!p) return { title: "Artigo não encontrado" };
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { title: p.title, description: p.excerpt, type: "article" },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author.name },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.svg` },
    },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article>
        <Section className="!pb-10 !pt-16">
          <div className="mx-auto max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-1 text-xs font-semibold text-petrol-700 hover:text-amber-600">
              <ArrowLeft className="h-3.5 w-3.5" /> Voltar para o blog
            </Link>
            <span className="eyebrow mt-6">{post.category} · {post.pillar}</span>
            <h1 className="h1 mt-4">{post.title}</h1>
            <p className="lead mt-5">{post.excerpt}</p>
            <p className="mt-6 text-sm text-petrol-700/70">
              Por <span className="font-semibold text-petrol-900">{post.author.name}</span>, {post.author.role} · {post.readingTime} de leitura
            </p>
          </div>
        </Section>

        <Section className="!pt-0">
          <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-petrol-900">
            {post.body.map((block, i) => {
              if (block.kind === "p") return <p key={i}>{block.text}</p>;
              if (block.kind === "h2") return <h2 key={i} className="h3 mt-10">{block.text}</h2>;
              if (block.kind === "ul")
                return (
                  <ul key={i} className="list-disc space-y-2 pl-5 text-petrol-800/90">
                    {block.items?.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                );
              if (block.kind === "quote")
                return (
                  <blockquote key={i} className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/60 p-5 font-display text-lg italic text-petrol-900">
                    "{block.text}"
                  </blockquote>
                );
              return null;
            })}
          </div>
        </Section>

        <Section tone="muted">
          <h2 className="h3 text-center">Continue lendo</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card group transition hover:-translate-y-0.5 hover:shadow-glow">
                <span className="inline-flex rounded-full bg-petrol-50 px-3 py-1 text-[11px] font-semibold text-petrol-700">
                  {p.category} · {p.pillar}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-petrol-900 group-hover:text-amber-600">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-petrol-800/85">{p.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                  Ler artigo <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      </article>
    </>
  );
}
