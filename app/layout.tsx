import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — O Gympass para cães. Benefício corporativo pet.`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "benefício corporativo pet",
    "benefício pet para funcionários",
    "gympass para cachorro",
    "banho e tosa convênio empresa",
    "creche para cachorro benefício",
    "employer branding pets",
    "retenção de talentos millennials",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE.url,
    title: `${SITE.name} — Benefício corporativo pet, modelo Gympass`,
    description: SITE.description,
    siteName: SITE.name,
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "PetWell — benefício pet corporativo",
      },
    ],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.json",
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Benefício pet corporativo`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.svg`,
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Paulista, 1106",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "01310-100",
    addressCountry: "BR",
  },
  sameAs: [SITE.social.linkedin, SITE.social.instagram],
  description: SITE.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-bg font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-petrol-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </body>
    </html>
  );
}
