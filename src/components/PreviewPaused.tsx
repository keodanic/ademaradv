import { Clock, MessageCircle } from "lucide-react";
import { clientName, previewConfig } from "@/data/client";

/** Tela única exibida em todas as rotas enquanto previewConfig.isPaused for true. */
export function PreviewPaused() {
  const { agencyName, contactName, whatsappNumber } = previewConfig;
  const mensagem = `Olá, ${contactName}! Acessei o link da prévia do site (${clientName}) e gostaria de reativar para conversarmos.`;

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#09090B] px-5 py-10">
      <div className="w-full max-w-lg border border-white/10 bg-white/[0.03] p-7 text-center sm:p-12">
        <span className="inline-flex items-center gap-2 border border-white/15 px-3 py-1.5 text-sm text-zinc-300">
          <Clock aria-hidden strokeWidth={1.5} className="size-4 shrink-0" />
          {agencyName} • Ambiente de Demonstração
        </span>
        <h1 className="mt-8 text-3xl font-medium leading-tight text-zinc-50 sm:text-4xl">
          Prévia temporariamente desativada
        </h1>
        <p className="mt-5 text-lg leading-relaxed tracking-normal text-zinc-400">
          O período de visualização desta demonstração foi encerrado. O projeto
          continua salvo com a nossa equipe e pode ser reativado a qualquer
          momento.
        </p>
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensagem)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 flex min-h-14 w-full items-center justify-center gap-3 bg-zinc-50 px-5 py-4 text-lg font-semibold leading-tight text-zinc-950 transition-colors hover:bg-zinc-300"
        >
          <MessageCircle
            aria-hidden
            strokeWidth={1.5}
            className="size-6 shrink-0"
          />
          Solicitar reativação com a {contactName}
        </a>
      </div>
      <footer className="mt-8 text-sm text-zinc-400">
        Desenvolvido por {agencyName}
      </footer>
    </main>
  );
}
