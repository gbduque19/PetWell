import Link from "next/link";
import Logo from "./Logo";
import { SITE } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
            O primeiro benefício corporativo B2B de serviços para cães do Brasil. Banho, tosa e creche em
            uma rede credenciada em São Paulo.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            {SITE.city} · {SITE.email} · {SITE.phone}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-700">Empresas</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li><Link href="/empresas" className="hover:text-brand">Como funciona</Link></li>
            <li><Link href="/precos" className="hover:text-brand">Planos</Link></li>
            <li><Link href="/contato" className="hover:text-brand">Solicitar demo</Link></li>
            <li><Link href="/faq" className="hover:text-brand">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-700">Petshops</h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li><Link href="/petshops" className="hover:text-brand">Seja parceiro</Link></li>
            <li><Link href="/blog" className="hover:text-brand">Blog</Link></li>
            <li><Link href="/sobre" className="hover:text-brand">Sobre nós</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="container-page flex flex-col items-start justify-between gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>© {year} PetWell Benefícios Corporativos. CNPJ 00.000.000/0001-00.</span>
          <span>Made in São Paulo · Modelo Gympass aplicado a serviços para cães.</span>
        </div>
      </div>
    </footer>
  );
}
