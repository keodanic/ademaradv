import { advogado } from "@/data/advogado";

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${advogado.telefone.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const mensagemPadrao = `Olá, ${advogado.nomeProfissional}. Gostaria de solicitar uma análise sobre um caso de Direito Imobiliário.`;
