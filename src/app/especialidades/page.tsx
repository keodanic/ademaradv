import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { IconeArea } from "@/components/IconeArea";
import { PageLink } from "@/components/PageLink";
import {
  botaoPrimario,
  botaoPrimarioEscuro,
  classeH2,
  Container,
  Destaque,
  Eyebrow,
  InnerHero,
} from "@/components/ui";
import { areas, faq, type Area } from "@/data/advogado";

export const metadata: Metadata = {
  title: "Especialidades",
  description:
    "Regularização, usucapião, inventário, retificação de área, due diligence e contratos imobiliários em Teresina - PI.",
};

function Painel({ area, escuro }: { area: Area; escuro: boolean }) {
  const tom = escuro ? "escuro" : "claro";
  const corpo = escuro ? "text-body-dark" : "text-body-light";
  const acento = escuro ? "text-copper-light" : "text-copper-deep";
  const [palavra, ...resto] = area.titulo.split(" ");

  return (
    <section
      id={area.slug}
      className={escuro ? "bg-[#16181A]" : "bg-[#FAF9F5]"}
    >
      <Container className="grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <Eyebrow tom={tom}>{`${area.codigo} // Área de atuação`}</Eyebrow>
          <h2
            className={`mt-6 text-3xl font-medium leading-tight sm:text-4xl ${escuro ? "text-limestone" : "text-basalt"}`}
          >
            <Destaque tom={tom}>{palavra}</Destaque> {resto.join(" ")}
          </h2>
          <p
            className={`mt-6 text-lg leading-relaxed tracking-normal ${corpo}`}
          >
            {area.problema}
          </p>
          <div className="mt-7 border-l-2 border-copper pl-5">
            <span className={`cadastral ${acento}`}>Risco evitado</span>
            <p
              className={`mt-2 text-base leading-relaxed tracking-normal ${corpo}`}
            >
              {area.risco}
            </p>
          </div>
          <PageLink
            href={`/contato?assunto=${area.slug}`}
            className={`mt-9 ${escuro ? botaoPrimarioEscuro : botaoPrimario}`}
          >
            Consultar sobre esta área
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="size-5 shrink-0"
            />
          </PageLink>
        </div>

        <div
          className={`self-start border p-7 lg:p-9 ${
            escuro
              ? "border-copper/28 bg-blueprint"
              : "border-line bg-limestone"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <span className={`cadastral ${acento}`}>Entregáveis técnicos</span>
            <IconeArea
              slug={area.slug}
              className={`size-8 ${escuro ? "text-copper-light" : "text-copper"}`}
            />
          </div>
          <ul className="mt-6">
            {area.entregaveis.map((item) => (
              <li
                key={item}
                className={`flex gap-4 border-t py-4 text-lg leading-relaxed tracking-normal ${corpo} ${
                  escuro ? "border-limestone/10" : "border-basalt/10"
                }`}
              >
                <Check
                  aria-hidden
                  strokeWidth={1.5}
                  className={`mt-1 size-5 shrink-0 ${escuro ? "text-copper-light" : "text-copper"}`}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export default function Especialidades() {
  return (
    <>
      <InnerHero
        atual="Especialidades"
        titulo={
          <>
            Atuação especializada em{" "}
            <Destaque tom="escuro">Direito Imobiliário</Destaque>
          </>
        }
      >
        <p className="mt-6 max-w-2xl text-lg leading-relaxed tracking-normal text-body-dark">
          Seis frentes de trabalho, do exame da matrícula ao registro, em
          imóveis urbanos e rurais.
        </p>
      </InnerHero>

      {areas.map((area, indice) => (
        <Painel key={area.slug} area={area} escuro={indice % 2 === 1} />
      ))}

      <section className="border-t border-copper/28 bg-[#16181A]">
        <Container className="py-20 lg:py-28">
          <Eyebrow tom="escuro">Perguntas frequentes</Eyebrow>
          <h2 className={`mb-12 mt-6 text-limestone ${classeH2}`}>
            Dúvidas <Destaque tom="escuro">práticas</Destaque> sobre imóveis
          </h2>
          <Accordion itens={faq} />
        </Container>
      </section>
    </>
  );
}
