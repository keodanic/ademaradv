import type { ReactNode } from "react";
import { PageLink } from "./PageLink";

type Tom = "claro" | "escuro";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tom,
  centralizado = false,
}: {
  children: ReactNode;
  tom: Tom;
  centralizado?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 ${centralizado ? "flex-col" : ""}`}
    >
      <span aria-hidden className="h-[1px] w-10 shrink-0 bg-[#A8643B]/60" />
      <span
        className={`cadastral ${tom === "escuro" ? "text-copper-light" : "text-copper-deep"}`}
      >
        {children}
      </span>
    </div>
  );
}

/** Destaque em itálico cobre dos títulos principais. */
export function Destaque({ children, tom }: { children: ReactNode; tom: Tom }) {
  return (
    <span
      className={`italic font-normal ${tom === "escuro" ? "text-[#C27B4F]" : "text-[#A8643B]"}`}
    >
      {children}
    </span>
  );
}

export const classeH2 =
  "text-3xl font-medium leading-[1.15] sm:text-4xl lg:text-[2.75rem]";

const baseBotao =
  "inline-flex items-center justify-center gap-3 rounded-none px-6 py-4 text-base font-semibold uppercase leading-tight tracking-[0.04em] transition-colors";

export const botaoPrimario = `${baseBotao} bg-copper text-vellum hover:bg-copper-deep`;
export const botaoPrimarioEscuro = `${baseBotao} bg-copper text-vellum hover:bg-copper-light hover:text-basalt`;
export const botaoSecundarioEscuro = `${baseBotao} border border-limestone/25 text-limestone hover:border-copper-light`;
export const botaoSecundarioClaro = `${baseBotao} border border-basalt/25 text-basalt hover:border-copper hover:text-copper-deep`;

export function InnerHero({
  atual,
  titulo,
  children,
}: {
  atual: string;
  titulo: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="planta-escura bg-basalt">
      <Container className="py-16 lg:py-24">
        <nav aria-label="Você está em" className="cadastral text-meta-dark">
          <PageLink href="/" className="hover:text-copper-light">
            Início
          </PageLink>
          <span aria-hidden className="mx-2">
            /
          </span>
          <span aria-current="page" className="text-copper-light">
            {atual}
          </span>
        </nav>
        <h1 className="mt-8 max-w-4xl text-4xl font-medium leading-[1.08] text-limestone lg:text-6xl">
          {titulo}
        </h1>
        {children}
      </Container>
    </section>
  );
}
