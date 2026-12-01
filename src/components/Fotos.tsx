import Image from "next/image";
import { fotos } from "@/data/advogado";

/** Foto de 455x341: sempre compacta, nunca acima de 380px. */
export function FotoImprensa({ tom }: { tom: "claro" | "escuro" }) {
  return (
    <figure className="w-full max-w-[380px]">
      <div className="aspect-[4/3] overflow-hidden border border-[#A8643B]/35">
        {/* Escala ancorada no topo: corta a marca d'água (a partir de ~77% da altura). */}
        <Image
          src={fotos.imprensa.src}
          width={fotos.imprensa.largura}
          height={fotos.imprensa.altura}
          alt={fotos.imprensa.alt}
          sizes="510px"
          className="h-full w-full origin-[45%_0%] scale-[1.36] object-cover object-top brightness-95 contrast-110 grayscale"
        />
      </div>
      <figcaption
        className={`cadastral mt-3 ${tom === "escuro" ? "text-meta-dark" : "text-meta-light"}`}
      >
        {fotos.imprensa.legenda}
      </figcaption>
    </figure>
  );
}
