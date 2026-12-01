import { ArrowRight } from "lucide-react";
import { CardCredenciais } from "@/components/CardCredenciais";
import { FotoImprensa } from "@/components/Fotos";
import { IconeArea } from "@/components/IconeArea";
import { PageLink } from "@/components/PageLink";
import {
  botaoPrimarioEscuro,
  botaoSecundarioEscuro,
  classeH2,
  Container,
  Destaque,
  Eyebrow,
} from "@/components/ui";
import {
  advogado,
  areas,
  autoridade,
  marcosInstitucionais,
} from "@/data/advogado";
import { linkWhatsApp, mensagemPadrao } from "@/lib/whatsapp";

function Hero() {
  return (
    <section className="planta-escura bg-basalt">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <span className="block font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-[#C27B4F]">
            Teresina - PI • Mais de 15 anos em Direito Imobiliário
          </span>
          <h1 className="mt-6 text-4xl font-medium leading-[1.08] text-[#F3F1EC] lg:text-6xl">
            Segurança jurídica para o seu{" "}
            <Destaque tom="escuro">patrimônio</Destaque> imobiliário
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed tracking-normal text-[#C6C9CC]">
            Regularização de imóveis urbanos e rurais, usucapião judicial e em
            cartório, inventário, retificação de área, análise de matrículas e
            contratos imobiliários com rigor técnico.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={linkWhatsApp(mensagemPadrao)}
              target="_blank"
              rel="noopener noreferrer"
              className={botaoPrimarioEscuro}
            >
              Solicitar análise pelo WhatsApp
              <ArrowRight
                aria-hidden
                strokeWidth={1.5}
                className="size-5 shrink-0"
              />
            </a>
            <PageLink href="/especialidades" className={botaoSecundarioEscuro}>
              Conhecer especialidades
            </PageLink>
          </div>
          <span className="cadastral mt-10 inline-block bg-steel px-3 py-1 text-limestone">
            {advogado.oab}
          </span>
        </div>
        <div className="lg:col-span-5">
          <CardCredenciais />
        </div>
      </Container>
    </section>
  );
}

function FaixaAutoridade() {
  return (
    <section aria-label="Experiência" className="bg-limestone">
      <Container>
        <dl className="grid divide-y divide-[#16181A]/12 border-b border-[#16181A]/12 md:grid-cols-4 md:divide-x md:divide-y-0">
          {autoridade.map(({ valor, rotulo }) => (
            <div
              key={valor}
              className="flex flex-col-reverse justify-end gap-3 py-8 md:px-6 md:py-12 md:first:pl-0 md:last:pr-0"
            >
              <dt className="cadastral text-meta-light">{rotulo}</dt>
              <dd className="font-display text-3xl font-medium leading-tight text-basalt md:text-xl lg:text-[1.7rem]">
                {valor}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function GridEspecialidades() {
  return (
    <section className="bg-limestone">
      <Container className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow tom="claro" centralizado>
            Áreas de atuação
          </Eyebrow>
          <h2 className={`mt-5 text-basalt ${classeH2}`}>
            Soluções completas em{" "}
            <Destaque tom="claro">Direito Imobiliário</Destaque>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {areas.map((area, indice) => {
            const escuro = indice === 0;
            const moldura = escuro
              ? "border border-basalt bg-[#16181A]"
              : indice === 1
                ? "border border-line border-t-2 border-t-copper bg-[#FAF9F5]"
                : "border border-[#DDD9D0] bg-[#FAF9F5]";
            return (
              <PageLink
                key={area.slug}
                href={`/especialidades#${area.slug}`}
                className={`group flex flex-col rounded-none p-7 transition-colors hover:border-copper lg:p-9 ${moldura}`}
              >
                <span className="flex items-center justify-between">
                  <span
                    className={`cadastral ${escuro ? "text-copper-light" : "text-copper-deep"}`}
                  >
                    {`${area.codigo} //`}
                  </span>
                  <IconeArea
                    slug={area.slug}
                    className={`size-7 ${escuro ? "text-copper-light" : "text-copper"}`}
                  />
                </span>
                <h3
                  className={`mt-8 text-2xl font-medium leading-snug ${escuro ? "text-limestone" : "text-basalt"}`}
                >
                  {area.titulo}
                </h3>
                <p
                  className={`mb-8 mt-4 text-base leading-relaxed tracking-normal ${escuro ? "text-body-dark" : "text-body-light"}`}
                >
                  {area.resumo}
                </p>
                <span
                  className={`mt-auto inline-flex items-center gap-2 text-base font-semibold uppercase ${escuro ? "text-copper-light" : "text-copper-deep"}`}
                >
                  Ver detalhes
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </PageLink>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function BlocoInstitucional() {
  return (
    <section className="bg-basalt">
      <Container className="grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <Eyebrow tom="escuro">Solidez e experiência</Eyebrow>
          <h2 className={`mt-6 text-limestone ${classeH2}`}>
            Mais de uma década protegendo{" "}
            <Destaque tom="escuro">bens, escrituras</Destaque> e contratos
          </h2>
          <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-body-dark">
            <p className="tracking-normal">
              Desde {advogado.anoFundacao}, o {advogado.nomeProfissional} atua
              na {advogado.escritorio}, com domínio tanto da via extrajudicial,
              nos cartórios, quanto da via judicial.
            </p>
            <p className="tracking-normal">
              A vivência em gestão pública e em comissões da OAB-PI amplia a
              leitura prática de questões urbanas, fundiárias e regulatórias em
              Teresina e no Piauí.
            </p>
          </div>
          <PageLink
            href="/o-advogado"
            className={`mt-10 ${botaoSecundarioEscuro}`}
          >
            Conhecer trajetória
            <ArrowRight aria-hidden strokeWidth={1.5} className="size-5" />
          </PageLink>
        </div>

        <div className="lg:col-span-5">
          <div className="w-full max-w-[430px] border border-copper/28 bg-blueprint p-6 lg:ml-auto">
            <FotoImprensa tom="escuro" />
            <span className="cadastral mt-6 block border-t border-copper/40 pt-5 text-copper-light">
              Trajetória pública e institucional • Teresina - PI
            </span>
            <ul className="mt-4 space-y-4">
              {marcosInstitucionais.map(({ titulo, detalhe }) => (
                <li
                  key={titulo}
                  className="text-base leading-relaxed tracking-normal text-body-dark"
                >
                  <strong className="block font-semibold text-limestone">
                    {titulo}
                  </strong>
                  {detalhe}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TriagemRapida() {
  return (
    <section className="border-t border-copper/28 bg-blueprint">
      <Container className="py-20 lg:py-28">
        <Eyebrow tom="escuro">Triagem rápida</Eyebrow>
        <h2 className={`mt-6 max-w-3xl text-limestone ${classeH2}`}>
          Qual é a situação do seu <Destaque tom="escuro">imóvel</Destaque>{" "}
          hoje?
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed tracking-normal text-body-dark">
          Escolha a opção mais próxima do seu caso. O assunto já segue
          selecionado para a página de contato.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {areas.map(({ codigo, slug, triagem }) => (
            <PageLink
              key={slug}
              href={`/contato?assunto=${slug}`}
              className="group flex items-center gap-5 rounded-none border border-[#F3F1EC]/15 bg-[#16181A] p-6 transition-colors hover:border-[#C27B4F]"
            >
              <span className="cadastral shrink-0 text-copper-light">
                {`${codigo} //`}
              </span>
              <span className="flex-1 text-lg leading-snug text-limestone">
                {triagem}
              </span>
              <ArrowRight
                aria-hidden
                strokeWidth={1.5}
                className="size-5 shrink-0 text-copper-light transition-transform group-hover:translate-x-1"
              />
            </PageLink>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function Inicio() {
  return (
    <>
      <Hero />
      <FaixaAutoridade />
      <GridEspecialidades />
      <BlocoInstitucional />
      <TriagemRapida />
    </>
  );
}
