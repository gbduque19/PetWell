import Link from "next/link";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-petrol-100 bg-white">
      <div className="container-tight grid gap-10 py-14 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-petrol-700/80">
            O primeiro benefício corporativo de serviços para cães do Brasil. Empresas oferecem,
            funcionários usam, petshops parceiros executam.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={SITE.social.linkedin} className="btn-ghost text-xs" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={SITE.social.instagram} className="btn-ghost text-xs" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">Empresas</p>
          <ul className="mt-4 space-y-2 text-sm text-petrol-800">
            <li><Link href="/como-funciona-empresa" className="hover:text-amber-600">Como funciona</Link></li>
            <li><Link href="/planos" className="hover:text-amber-600">Planos e preços</Link></li>
            <li><Link href="/#roi" className="hover:text-amber-600">Calculadora de ROI</Link></li>
            <li><Link href="/demo" className="hover:text-amber-600">Agendar demo</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">Petshops</p>
          <ul className="mt-4 space-y-2 text-sm text-petrol-800">
            <li><Link href="/como-funciona-petshop" className="hover:text-amber-600">Como ser parceiro</Link></li>
            <li><Link href="/parceiros" className="hover:text-amber-600">Cadastro de parceiro</Link></li>
            <li><Link href="/#mapa" className="hover:text-amber-600">Rede credenciada</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-petrol-700">PetWell</p>
          <ul className="mt-4 space-y-2 text-sm text-petrol-800">
            <li><Link href="/sobre" className="hover:text-amber-600">Sobre nós</Link></li>
            <li><Link href="/blog" className="hover:text-amber-600">Blog</Link></li>
            <li><Link href="/faq" className="hover:text-amber-600">FAQ</Link></li>
            <li><a href={`mailto:${SITE.email}`} className="hover:text-amber-600">Contato</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-petrol-100">
        <div className="container-tight flex flex-col gap-2 py-5 text-xs text-petrol-700/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PetWell Benefícios Corporativos Ltda. CNPJ 56.402.118/0001-40.</p>
          <div className="flex gap-4">
            <Link href="/faq">Privacidade</Link>
            <Link href="/faq">Termos</Link>
            <span>{SITE.address}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
