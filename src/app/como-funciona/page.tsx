import {
  ArrowRight,
  Check,
  Minus,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import type { Metadata } from "next";
import { PageLink } from "@/components/PageLink";
import {
  botaoPrimario,
  classeH2,
  Container,
  Destaque,
  Eyebrow,
  InnerHero,
} from "@/components/ui";
import { checklist, comparativo, etapas } from "@/data/advogado";

export const metadata: Metadata = {
  title: "Como Funciona",
  description:
    "Método em quatro etapas, do diagnóstico ao registro, e a diferença da due diligence imobiliária.",
};

export default function ComoFunciona() {
  return (
    <>
      <InnerHero
        atual="Como Funciona"
        titulo={
          <>
            Método claro do <Destaque tom="escuro">diagnóstico</Destaque> ao
            registro
          </>
        }
      >
        <p className="mt-6 max-w-2xl text-lg leading-relaxed tracking-normal text-body-dark">
          O atendimento começa pela matrícula e pelos documentos do imóvel, para
          definir o caminho de cada caso.
        </p>
      </InnerHero>

      <section className="planta-clara bg-limestone">
        <Container className="py-20 lg:py-28">
          <Eyebrow tom="claro">Jornada jurídica</Eyebrow>
          <h2 className={`mt-6 text-basalt ${classeH2}`}>
            Quatro <Destaque tom="claro">etapas</Destaque>, um roteiro definido
          </h2>
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {etapas.map(({ codigo, titulo, detalhe }) => (
              <li
                key={codigo}
                className="border border-line border-t-2 border-t-copper bg-vellum p-7"
              >
                <span className="cadastral text-copper-deep">{`${codigo} //`}</span>
                <h3 className="mt-6 text-2xl font-medium leading-snug text-basalt">
                  {titulo}
                </h3>
                <p className="mt-4 text-base leading-relaxed tracking-normal text-body-light">
                  {detalhe}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-basalt">
        <Container className="py-20 lg:py-28">
          <Eyebrow tom="escuro">Guia prático</Eyebrow>
          <h2 className={`mt-6 max-w-4xl text-limestone ${classeH2}`}>
            O que separa uma negociação{" "}
            <Destaque tom="escuro">segura</Destaque> de um prejuízo
          </h2>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="border border-limestone/15 p-7 lg:p-10">
              <TriangleAlert
                aria-hidden
                strokeWidth={1.5}
                className="size-8 text-meta-dark"
              />
              <h3 className="mt-6 text-2xl font-medium text-limestone">
                {comparativo.sem.titulo}
              </h3>
              <ul className="mt-6">
                {comparativo.sem.itens.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 border-t border-limestone/10 py-4 text-lg leading-relaxed tracking-normal text-body-dark"
                  >
                    <Minus
                      aria-hidden
                      strokeWidth={1.5}
                      className="mt-1 size-5 shrink-0 text-meta-dark"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-copper bg-blueprint p-7 lg:p-10">
              <ShieldCheck
                aria-hidden
                strokeWidth={1.5}
                className="size-8 text-copper-light"
              />
              <h3 className="mt-6 text-2xl font-medium text-limestone">
                {comparativo.com.titulo}
              </h3>
              <ul className="mt-6">
                {comparativo.com.itens.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 border-t border-copper/28 py-4 text-lg leading-relaxed tracking-normal text-body-dark"
                  >
                    <Check
                      aria-hidden
                      strokeWidth={1.5}
                      className="mt-1 size-5 shrink-0 text-copper-light"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-limestone">
        <Container className="py-20 lg:py-28">
          <Eyebrow tom="claro">Checklist</Eyebrow>
          <h2 className={`mt-6 text-basalt ${classeH2}`}>
            Documentos <Destaque tom="claro">úteis</Destaque> para a primeira
            análise
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed tracking-normal text-body-light">
            Reúna o que tiver disponível. A falta de algum item não impede o
            primeiro contato.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {checklist.map(({ titulo, itens }, indice) => (
              <div key={titulo} className="border border-line bg-vellum p-7">
                <span className="cadastral text-copper-deep">{`0${indice + 1} //`}</span>
                <h3 className="mt-4 text-2xl font-medium text-basalt">
                  {titulo}
                </h3>
                <ul className="mt-5">
                  {itens.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-t border-line py-3 text-base leading-relaxed tracking-normal text-body-light"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 size-3.5 shrink-0 border border-copper"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <PageLink href="/contato" className={`mt-12 ${botaoPrimario}`}>
            Consultar caso
            <ArrowRight aria-hidden strokeWidth={1.5} className="size-5" />
          </PageLink>
        </Container>
      </section>
    </>
  );
}
