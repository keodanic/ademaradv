import Image from "next/image";
import { advogado, fotos } from "@/data/advogado";

/** Retrato principal em moldura arquitetônica deslocada. */
export function Retrato() {
  return (
    <figure className="relative mx-auto w-full max-w-[460px] pb-3 pr-3">
      <span
        aria-hidden
        className="absolute bottom-0 left-3 right-0 top-3 border border-copper/45"
      />
      <div className="relative border border-[#A8643B]/45 bg-[#1F2327] p-2">
        <div className="aspect-[4/5] overflow-hidden">
          {/* O leve zoom deixa fora do quadro a placa comercial da tenda. */}
          <Image
            src={fotos.retrato.src}
            width={fotos.retrato.largura}
            height={fotos.retrato.altura}
            alt={fotos.retrato.alt}
            sizes="(min-width: 1024px) 560px, 100vw"
            preload
            className="h-full w-full origin-[48%_22%] scale-[1.2] object-cover object-top"
          />
        </div>
        <figcaption className="border-t border-[#A8643B]/50 bg-[#16181A] p-4">
          <span className="block font-display text-xl text-limestone">
            {advogado.nomeProfissional}
          </span>
          <span className="cadastral mt-1 block text-copper-light">
            {advogado.oab} • {advogado.area}
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

/** Foto de 455x341: sempre compacta, nunca acima de 380px. */
export function FotoImprensa({ tom }: { tom: "claro" | "escuro" }) {
  return (
    <figure className="w-full max-w-[380px]">
      <Image
        src={fotos.imprensa.src}
        width={fotos.imprensa.largura}
        height={fotos.imprensa.altura}
        alt={fotos.imprensa.alt}
        sizes="380px"
        className="aspect-[4/3] w-full max-w-[380px] border border-[#A8643B]/35 object-cover"
      />
      <figcaption
        className={`cadastral mt-3 ${tom === "escuro" ? "text-meta-dark" : "text-meta-light"}`}
      >
        {fotos.imprensa.legenda}
      </figcaption>
    </figure>
  );
}
