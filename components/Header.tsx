"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";

const NAV = [
  {
    label: "Para empresas",
    children: [
      { label: "Como funciona", href: "/como-funciona-empresa" },
      { label: "Planos e preços", href: "/planos" },
      { label: "Calculadora de ROI", href: "/#roi" },
      { label: "Dashboard demo", href: "/#dashboard" },
    ],
  },
  {
    label: "Para petshops",
    children: [
      { label: "Seja parceiro", href: "/como-funciona-petshop" },
      { label: "Cadastrar petshop", href: "/parceiros" },
    ],
  },
  { label: "Sobre", href: "/sobre" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-petrol-100/60 bg-white/85 backdrop-blur-md">
      <div className="container-tight flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Página inicial PetWell">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((item) =>
            "children" in item && item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-petrol-700 hover:bg-petrol-50">
                  {item.label}
                  <ChevronDown className="h-4 w-4" />
                </button>
                {openMenu === item.label && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-64 rounded-2xl border border-petrol-100 bg-white p-2 shadow-soft">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="block rounded-xl px-3 py-2 text-sm text-petrol-800 hover:bg-petrol-50"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                className="rounded-full px-4 py-2 text-sm font-medium text-petrol-700 hover:bg-petrol-50"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/parceiros" className="btn-ghost">
            Sou petshop
          </Link>
          <Link href="/demo" className="btn-primary">
            Agendar demo
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-petrol-100 bg-white text-petrol-700"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-petrol-100 bg-white">
          <div className="container-tight space-y-1 py-4">
            {NAV.map((item) =>
              "children" in item && item.children ? (
                <details key={item.label} className="group rounded-xl">
                  <summary className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-petrol-800">
                    {item.label}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="ml-2 mt-1 space-y-1 border-l border-petrol-100 pl-3">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm text-petrol-700 hover:bg-petrol-50"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-petrol-800 hover:bg-petrol-50"
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="flex flex-col gap-2 pt-3">
              <Link href="/parceiros" className="btn-ghost w-full" onClick={() => setOpen(false)}>
                Sou petshop
              </Link>
              <Link href="/demo" className="btn-primary w-full" onClick={() => setOpen(false)}>
                Agendar demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
