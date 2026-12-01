import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { FotoImprensa, Retrato } from "@/components/Fotos";
import { PageLink } from "@/components/PageLink";
import {
  botaoPrimario,
  classeH2,
  Container,
  Destaque,
  Eyebrow,
  InnerHero,
} from "@/components/ui";
import { advogado, linhaDoTempo } from "@/data/advogado";

export const metadata: Metadata = {
  title: "O Advogado",
  description: `Biografia, formação e trajetória institucional de ${advogado.nomeCompleto}, ${advogado.oab}.`,
};

export default function OAdvogado() {
  return (
    <>
      <InnerHero
        atual="O Advogado"
        titulo={
          <>
            Dr. Ademar <Destaque tom="escuro">Canabrava Júnior</Destaque>
          </>
        }
      >
        <span className="cadastral mt-7 inline-block bg-steel px-3 py-1 text-limestone">
          {advogado.oab}
        </span>
      </InnerHero>

      <section className="bg-limestone">
        <Container className="grid items-start gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="space-y-14 lg:col-span-5">
            <Retrato />
            <div className="mx-auto w-full max-w-[430px] border border-line bg-vellum p-6">
              <span className="cadastral mb-5 block text-copper-deep">
                Imprensa & Trajetória
              </span>
              <FotoImprensa tom="claro" />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <Eyebrow tom="claro">Biografia e formação</Eyebrow>
            <h2 className={`mt-6 text-basalt ${classeH2}`}>
              Advocacia construída em <Destaque tom="claro">Teresina</Destaque>
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-body-light">
              <p className="tracking-normal">
                {advogado.nomeCompleto} soma mais de {advogado.anosExperiencia}{" "}
                anos de experiência em Direito Imobiliário, regularização
                fundiária e segurança patrimonial em Teresina e no Piauí, com
                inscrição {advogado.oab}.
              </p>
              <p className="tracking-normal">
                Com graduação em Direito concluída em 2010, fundou em{" "}
                {advogado.anoFundacao} a {advogado.escritorio}, da qual é
                sócio-administrador. São mais de {advogado.processos} processos
                com atuação jurídica registrada.
              </p>
              <p className="tracking-normal">
                À prática jurídica soma-se a formação complementar em Ciência
                Política, na Universidade Federal do Piauí (UFPI), e a
                experiência de gestão na administração pública, como ex-Diretor
                de Habilitação do Detran-PI e ex-Superintendente Executivo da
                SAAD Norte. Essa vivência amplia sua visão prática sobre
                questões urbanas, fundiárias e regulatórias.
              </p>
              <p className="tracking-normal">
                É membro de comissões da OAB-PI, nas áreas de Segurança Pública
                e Direitos de Trânsito, e recebeu em 2022 o diploma Amigo do 2º
                BEC.
              </p>
            </div>

            <ol className="mt-10 border-t border-basalt/12">
              {advogado.formacao.map(({ titulo, detalhe }, indice) => (
                <li
                  key={titulo}
                  className="flex gap-6 border-b border-basalt/12 py-5"
                >
                  <span className="cadastral shrink-0 pt-1.5 text-copper-deep">{`0${indice + 1} //`}</span>
                  <div>
                    <h3 className="text-xl font-medium text-basalt">
                      {titulo}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed tracking-normal text-body-light">
                      {detalhe}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <PageLink href="/contato" className={`mt-10 ${botaoPrimario}`}>
              Consultar caso
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-5" />
            </PageLink>
          </div>
        </Container>
      </section>

      <section className="planta-escura bg-basalt">
        <Container className="py-20 lg:py-28">
          <Eyebrow tom="escuro">2010 – Atual</Eyebrow>
          <h2 className={`mt-6 text-limestone ${classeH2}`}>
            Linha do tempo <Destaque tom="escuro">institucional</Destaque>
          </h2>
          <ol className="ml-1.5 mt-14 max-w-4xl border-l border-[#A8643B]">
            {linhaDoTempo.map(({ periodo, titulo, detalhe }) => (
              <li
                key={periodo}
                className="relative grid gap-3 pb-12 pl-8 last:pb-0 md:grid-cols-[10rem_1fr] md:gap-8 md:pl-12"
              >
                <span
                  aria-hidden
                  className="absolute -left-[6px] top-2.5 size-[11px] border border-copper-light bg-basalt"
                />
                <span className="pt-0.5 font-mono text-lg text-copper-light">
                  {periodo}
                </span>
                <div>
                  <h3 className="text-2xl font-medium leading-snug text-limestone">
                    {titulo}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed tracking-normal text-body-dark">
                    {detalhe}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
