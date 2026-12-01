"use client";

import { ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { advogado, areas, tiposImovel, type AreaSlug } from "@/data/advogado";
import { linkWhatsApp } from "@/lib/whatsapp";
import { botaoPrimario } from "./ui";

/** Lê ?assunto= e reinicia a seleção sempre que o assunto da URL mudar. */
export function ConfiguradorComAssunto() {
  const parametro = useSearchParams().get("assunto");
  const area = areas.find(({ slug }) => slug === parametro);
  return <ConfiguradorCaso key={area?.slug} assuntoInicial={area?.slug} />;
}

const classeCampo =
  "mt-2 w-full rounded-none border border-basalt/25 bg-vellum px-4 py-3 text-base text-basalt placeholder:text-meta-light focus:border-copper";
const classeLegenda = "font-display text-xl font-medium text-basalt";
const classeRotulo = "text-base font-medium text-basalt";

function Opcao({
  nome,
  rotulo,
  valor,
  marcado,
  aoMarcar,
}: {
  nome: string;
  rotulo: string;
  valor: string;
  marcado: boolean;
  aoMarcar: () => void;
}) {
  return (
    <label
      className={`relative flex cursor-pointer items-center gap-3 border px-4 py-3 text-base leading-snug transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-copper ${
        marcado
          ? "border-copper bg-basalt text-limestone"
          : "border-line bg-vellum text-body-light hover:border-copper"
      }`}
    >
      <input
        type="radio"
        name={nome}
        value={valor}
        checked={marcado}
        onChange={aoMarcar}
        className="sr-only"
      />
      <span
        aria-hidden
        className={`size-3.5 shrink-0 border ${marcado ? "border-copper-light bg-copper-light" : "border-meta-light"}`}
      />
      {rotulo}
    </label>
  );
}

export function ConfiguradorCaso({
  assuntoInicial = areas[0].slug,
}: {
  assuntoInicial?: AreaSlug;
}) {
  const [assunto, setAssunto] = useState<AreaSlug>(assuntoInicial);
  const [tipo, setTipo] = useState<string>(tiposImovel[0]);
  const [erroNome, setErroNome] = useState(false);

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const dados = new FormData(formulario);
    const ler = (campo: string) => String(dados.get(campo) ?? "").trim();
    const nome = ler("nome");

    if (!nome) {
      setErroNome(true);
      formulario.querySelector<HTMLInputElement>("#nome")?.focus();
      return;
    }

    const local = ler("local");
    const situacao = ler("situacao");
    const linhas = [
      `*Nome:* ${nome}`,
      `*Assunto:* ${areas.find(({ slug }) => slug === assunto)?.assunto}`,
      `*Tipo de imóvel:* ${tipo}`,
      local && `*Cidade / Bairro:* ${local}`,
      situacao && `*Situação atual:* ${situacao}`,
    ].filter(Boolean);
    const mensagem = `Olá, ${advogado.nomeProfissional}. Gostaria de solicitar uma análise do meu caso imobiliário.\n\n${linhas.join("\n")}`;

    window.open(linkWhatsApp(mensagem), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-10">
      <fieldset>
        <legend className={classeLegenda}>Assunto</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {areas.map(({ slug, assunto: rotulo }) => (
            <Opcao
              key={slug}
              nome="assunto"
              valor={slug}
              rotulo={rotulo}
              marcado={assunto === slug}
              aoMarcar={() => setAssunto(slug)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={classeLegenda}>Tipo de imóvel</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {tiposImovel.map((opcao) => (
            <Opcao
              key={opcao}
              nome="tipo"
              valor={opcao}
              rotulo={opcao}
              marcado={tipo === opcao}
              aoMarcar={() => setTipo(opcao)}
            />
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className={classeRotulo}>
            Seu Nome *
          </label>
          <input
            id="nome"
            name="nome"
            autoComplete="name"
            required
            maxLength={120}
            aria-invalid={erroNome}
            aria-describedby={erroNome ? "erro-nome" : undefined}
            onChange={() => setErroNome(false)}
            className={classeCampo}
          />
          {erroNome && (
            <p
              id="erro-nome"
              role="alert"
              className="mt-2 text-base leading-relaxed tracking-normal text-copper-deep"
            >
              Informe seu nome para montar o resumo.
            </p>
          )}
        </div>
        <div>
          <label htmlFor="local" className={classeRotulo}>
            Cidade / Bairro do Imóvel
          </label>
          <input
            id="local"
            name="local"
            maxLength={120}
            className={classeCampo}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="situacao" className={classeRotulo}>
            Situação Atual
          </label>
          <textarea
            id="situacao"
            name="situacao"
            rows={5}
            maxLength={1000}
            placeholder="Ex.: possui matrícula, contrato de gaveta, posse antiga..."
            className={`${classeCampo} resize-y leading-relaxed`}
          />
        </div>
      </div>

      <div>
        <button type="submit" className={`w-full sm:w-auto ${botaoPrimario}`}>
          Enviar resumo pelo WhatsApp
          <ArrowRight
            aria-hidden
            strokeWidth={1.5}
            className="size-5 shrink-0"
          />
        </button>
        <p className="mt-4 text-base leading-relaxed tracking-normal text-body-light">
          O resumo abre no seu WhatsApp para você revisar e enviar. Este site
          não armazena os dados preenchidos.
        </p>
      </div>
    </form>
  );
}
