"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function Accordion({
  itens,
}: {
  itens: readonly { pergunta: string; resposta: string }[];
}) {
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <div className="border-t border-limestone/15">
      {itens.map(({ pergunta, resposta }, indice) => {
        const ativo = aberto === indice;
        return (
          <div key={pergunta} className="border-b border-limestone/15">
            <h3>
              <button
                type="button"
                id={`faq-botao-${indice}`}
                aria-expanded={ativo}
                aria-controls={`faq-painel-${indice}`}
                onClick={() => setAberto(ativo ? null : indice)}
                className="group flex w-full items-start gap-5 py-6 text-left"
              >
                <span className="cadastral mt-2 shrink-0 text-copper-light">
                  {`0${indice + 1} //`}
                </span>
                <span className="flex-1 text-xl leading-snug text-limestone transition-colors group-hover:text-copper-light">
                  {pergunta}
                </span>
                <ChevronDown
                  aria-hidden
                  strokeWidth={1.5}
                  className={`mt-1 size-5 shrink-0 text-copper-light transition-transform ${ativo ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div
              id={`faq-painel-${indice}`}
              role="region"
              aria-labelledby={`faq-botao-${indice}`}
              inert={!ativo}
              className={`grid transition-[grid-template-rows] duration-300 ${ativo ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 text-lg leading-relaxed tracking-normal text-body-dark">
                  {resposta}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
