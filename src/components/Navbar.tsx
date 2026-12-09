"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/constants";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/*
        A barra tem fundo SEMPRE. Antes ela era transparente no topo e só
        ganhava fundo depois de 40 px de rolagem, por um ouvinte de scroll em
        JavaScript — e enquanto isso o logo passava por cima de texto e foto.
        Agora é CSS puro: nada a esperar, nada que possa falhar. 09/12/2026.
      */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-clape-dark/92 shadow-lg backdrop-blur-md">
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
          aria-label="Navegação principal"
        >
          <Link href="/" aria-label="CLAPE — página inicial" className="shrink-0">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-clape-cream/80 transition-colors hover:text-clape-orange"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/*
            Um botão laranja só, e ele é o WhatsApp — regra do dono, no guia
            de marca. A reserva fica como link ao lado.
          */}
          <div className="hidden items-center gap-5 lg:flex">
            <Link
              href="/#lista-espera"
              className="text-sm font-semibold text-clape-cream/80 underline decoration-clape-cream/30 underline-offset-4 transition hover:text-clape-amber hover:decoration-clape-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clape-amber"
            >
              Reservar
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-clape-orange px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-clape-amber hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clape-amber focus-visible:ring-offset-2"
            >
              Falar com a CLAPE
            </a>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-clape-cream lg:hidden"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-clape-dark-deep px-6 py-24 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
            >
              <ul className="flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="text-lg font-medium text-clape-cream"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center justify-center rounded-full bg-clape-orange px-6 py-3 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-clape-amber hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clape-amber"
                onClick={() => setMobileOpen(false)}
              >
                Falar com a CLAPE
              </a>
              <Link
                href="/#lista-espera"
                className="mt-5 text-base font-semibold text-clape-cream/80 underline decoration-clape-cream/30 underline-offset-4 transition hover:text-clape-amber"
                onClick={() => setMobileOpen(false)}
              >
                Prefiro deixar os meus dados
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
