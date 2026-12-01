import { Clock, MapPin, Phone, Scale, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import {
  ConfiguradorCaso,
  ConfiguradorComAssunto,
} from "@/components/ConfiguradorCaso";
import {
  botaoSecundarioClaro,
  classeH2,
  Container,
  Destaque,
  Eyebrow,
  InnerHero,
} from "@/components/ui";
import { advogado } from "@/data/advogado";
import { linkWhatsApp, mensagemPadrao } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato & Consulta",
  description: `Triagem de caso imobiliário pelo WhatsApp ${advogado.telefone.formatado} e atendimento em ${advogado.endereco.linha}.`,
};

function Ficha({
  icone: Icone,
  titulo,
  children,
}: {
  icone: LucideIcon;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <div className="border border-line bg-vellum p-6 lg:p-7">
      <div className="flex items-center gap-3">
        <Icone aria-hidden strokeWidth={1.5} className="size-6 text-copper" />
        <span className="cadastral text-copper-deep">{titulo}</span>
      </div>
      <div className="mt-4 text-lg leading-relaxed text-body-light">
        {children}
      </div>
    </div>
  );
}

export default function Contato() {
  return (
    <>
      <InnerHero
        atual="Contato"
        titulo={
          <>
            Agende uma análise do seu{" "}
            <Destaque tom="escuro">caso imobiliário</Destaque>
          </>
        }
      />

      <section className="bg-limestone">
        <Container className="grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <Eyebrow tom="claro">Triagem do caso</Eyebrow>
            <h2 className={`mb-10 mt-6 text-basalt ${classeH2}`}>
              Monte o <Destaque tom="claro">resumo</Destaque> do seu caso
            </h2>
            <Suspense fallback={<ConfiguradorCaso />}>
              <ConfiguradorComAssunto />
            </Suspense>
          </div>

          <aside
            aria-label="Contato direto"
            className="space-y-5 lg:col-span-5 lg:pl-6"
          >
            <Ficha icone={MapPin} titulo="Escritório">
              <p className="tracking-normal">
                {advogado.endereco.linha}, {advogado.endereco.cep}
              </p>
              <a
                href={advogado.endereco.maps}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-5 ${botaoSecundarioClaro}`}
              >
                Abrir no Google Maps
              </a>
            </Ficha>

            <Ficha icone={Phone} titulo="Telefone / WhatsApp">
              <a
                href={linkWhatsApp(mensagemPadrao)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-2xl text-basalt hover:text-copper-deep"
              >
                {advogado.telefone.formatado}
              </a>
            </Ficha>

            <Ficha icone={Clock} titulo="Horários">
              <dl className="space-y-1">
                {advogado.horarios.map(({ dias, horas }) => (
                  <div
                    key={dias}
                    className="flex flex-wrap justify-between gap-x-4"
                  >
                    <dt className="font-medium text-basalt">{dias}</dt>
                    <dd>{horas}</dd>
                  </div>
                ))}
              </dl>
            </Ficha>

            <Ficha icone={Scale} titulo="Registro profissional">
              <p className="tracking-normal">
                {advogado.nomeCompleto} • {advogado.oab}
              </p>
            </Ficha>
          </aside>
        </Container>
      </section>
    </>
  );
}
