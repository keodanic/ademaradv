import { notFound } from "next/navigation";
import { previewConfig } from "@/data/client";

/**
 * Destino interno do rewrite em next.config.ts. A tela em si é renderizada pelo
 * layout raiz; com o site ativo, esta rota não existe para o visitante.
 */
export default function PreviaDesativada() {
  if (!previewConfig.isPaused) notFound();
  return null;
}
