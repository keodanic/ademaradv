"use client";

import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { advogado, navegacao } from "@/data/advogado";
import { PageLink } from "./PageLink";
import { Container } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAberto(false);
    };
    // No desktop o menu móvel some; fechá-lo libera a rolagem da página.
    const desktop = window.matchMedia("(min-width: 80rem)");
    const aoMudar = () => {
      if (desktop.matches) setAberto(false);
    };
    const aoVoltar = () => setAberto(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", aoTeclar);
    window.addEventListener("popstate", aoVoltar);
    desktop.addEventListener("change", aoMudar);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("popstate", aoVoltar);
      desktop.removeEventListener("change", aoMudar);
    };
  }, [aberto]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#111315] font-mono text-[11px] uppercase text-[#878C91]">
        <Container className="flex items-center justify-between gap-6 py-2">
          <span>
            {advogado.oab} • Direito Imobiliário & Patrimonial
          </span>
          <span className="hidden lg:block">
            {advogado.endereco.bairro}, {advogado.endereco.cidade} •{" "}
            {advogado.horarioResumo}
          </span>
        </Container>
      </div>

      <div className="border-b border-[#F3F1EC]/10 bg-[#16181A]/95 backdrop-blur-md">
        <Container className="flex items-center justify-between gap-6 py-4">
          <PageLink href="/" onClick={fechar} className="block">
            <span className="block font-display text-lg uppercase leading-tight tracking-wide text-[#F3F1EC]">
              {advogado.marca}
            </span>
            <span className="mt-1 block font-mono text-[11px] uppercase text-meta-dark">
              Advocacia Imobiliária • {advogado.oab}
            </span>
          </PageLink>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-6 xl:flex"
          >
            {navegacao.map(({ href, rotulo }) => {
              const ativo = pathname === href;
              return (
                <PageLink
                  key={href}
                  href={href}
                  aria-current={ativo ? "page" : undefined}
                  className={`whitespace-nowrap border-b py-2 text-base uppercase transition-colors ${
                    ativo
                      ? "border-[#C27B4F] text-limestone"
                      : "border-transparent text-body-dark hover:text-copper-light"
                  }`}
                >
                  {rotulo}
                </PageLink>
              );
            })}
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <a
              href={advogado.telefone.link}
              className="inline-flex items-center gap-2 whitespace-nowrap text-base text-body-dark hover:text-copper-light"
            >
              <Phone aria-hidden strokeWidth={1.5} className="size-4" />
              {advogado.telefone.formatado}
            </a>
            <PageLink
              href="/contato"
              className="whitespace-nowrap bg-copper px-5 py-3 text-base font-semibold uppercase text-vellum transition-colors hover:bg-copper-light hover:text-basalt"
            >
              Consultar caso
            </PageLink>
          </div>

          <button
            type="button"
            onClick={() => setAberto((valor) => !valor)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="border border-limestone/25 p-3 text-limestone xl:hidden"
          >
            {aberto ? (
              <X aria-hidden strokeWidth={1.5} className="size-5" />
            ) : (
              <Menu aria-hidden strokeWidth={1.5} className="size-5" />
            )}
          </button>
        </Container>
      </div>

      <div
        id="menu-mobile"
        hidden={!aberto}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-b border-copper/40 bg-basalt xl:hidden"
      >
        <Container className="pb-8 pt-2">
          <nav aria-label="Menu móvel">
            {navegacao.map(({ href, rotulo }, indice) => {
              const ativo = pathname === href;
              return (
                <PageLink
                  key={href}
                  href={href}
                  onClick={fechar}
                  aria-current={ativo ? "page" : undefined}
                  className={`flex items-baseline gap-4 border-b border-limestone/10 py-4 text-lg uppercase ${
                    ativo ? "text-copper-light" : "text-limestone"
                  }`}
                >
                  <span className="cadastral text-meta-dark">{`0${indice + 1} //`}</span>
                  {rotulo}
                </PageLink>
              );
            })}
          </nav>
          <a
            href={advogado.telefone.link}
            className="mt-6 flex items-center gap-3 text-lg text-body-dark"
          >
            <Phone
              aria-hidden
              strokeWidth={1.5}
              className="size-5 text-copper-light"
            />
            {advogado.telefone.formatado}
          </a>
          <PageLink
            href="/contato"
            onClick={fechar}
            className="mt-6 block bg-copper px-6 py-4 text-center text-base font-semibold uppercase text-vellum"
          >
            Consultar caso
          </PageLink>
        </Container>
      </div>
    </header>
  );
}
