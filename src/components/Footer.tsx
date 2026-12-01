import { Clock, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { advogado, areas, navegacao } from "@/data/advogado";
import { PageLink } from "./PageLink";
import { Container } from "./ui";

function Coluna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <span className="cadastral block text-copper-light">{titulo}</span>
      <div className="mt-5">{children}</div>
    </div>
  );
}

const classeLink =
  "text-base text-body-dark transition-colors hover:text-copper-light";
const classeIcone = "mt-1 size-5 shrink-0 text-copper-light";

export function Footer() {
  return (
    <footer className="border-t border-[#F3F1EC]/10 bg-[#111315]">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="block font-display text-xl leading-snug text-limestone">
            {advogado.marcaCompleta}
          </span>
          <p className="mt-4 text-base leading-relaxed tracking-normal text-body-dark">
            Regularização, usucapião, inventário, retificação de área, análise
            documental e contratos imobiliários em Teresina e no Piauí.
          </p>
          <span className="cadastral mt-5 inline-block bg-steel px-3 py-1 text-limestone">
            {advogado.oab}
          </span>
        </div>

        <Coluna titulo="Navegação">
          <ul className="space-y-3">
            {navegacao.map(({ href, rotulo }) => (
              <li key={href}>
                <PageLink href={href} className={classeLink}>
                  {rotulo}
                </PageLink>
              </li>
            ))}
          </ul>
        </Coluna>

        <Coluna titulo="Especialidades">
          <ul className="space-y-3">
            {areas.map(({ slug, titulo }) => (
              <li key={slug} className="leading-snug">
                <PageLink
                  href={`/especialidades#${slug}`}
                  className={classeLink}
                >
                  {titulo}
                </PageLink>
              </li>
            ))}
          </ul>
        </Coluna>

        <Coluna titulo="Localização & Contato">
          <ul className="space-y-4 text-base leading-relaxed text-body-dark">
            <li className="flex gap-3">
              <MapPin aria-hidden strokeWidth={1.5} className={classeIcone} />
              <a
                href={advogado.endereco.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-copper-light"
              >
                {advogado.endereco.linha}
                <br />
                {advogado.endereco.cep}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden strokeWidth={1.5} className={classeIcone} />
              <a
                href={advogado.telefone.link}
                className="hover:text-copper-light"
              >
                {advogado.telefone.formatado}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden strokeWidth={1.5} className={classeIcone} />
              <span>
                {advogado.horarios.map(({ dias, horas }) => (
                  <span key={dias} className="block">
                    {dias}: {horas}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </Coluna>
      </Container>

      <div className="border-t border-limestone/10">
        <Container className="flex flex-col gap-3 py-6 lg:flex-row lg:justify-between lg:gap-12">
          <p className="text-base leading-relaxed tracking-normal text-meta-dark">
            © {advogado.marcaCompleta}
          </p>
          <p className="text-base leading-relaxed tracking-normal text-meta-dark">
            {advogado.notaEtica}
          </p>
        </Container>
      </div>
    </footer>
  );
}
