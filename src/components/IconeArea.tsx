import {
  Building2,
  Compass,
  FileCheck2,
  Landmark,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { AreaSlug } from "@/data/advogado";

const icones: Record<AreaSlug, LucideIcon> = {
  regularizacao: Building2,
  usucapiao: Landmark,
  inventario: Scale,
  retificacao: Compass,
  "due-diligence": ShieldCheck,
  contratos: FileCheck2,
};

export function IconeArea({
  slug,
  className,
}: {
  slug: AreaSlug;
  className?: string;
}) {
  const Icone = icones[slug];
  return <Icone aria-hidden strokeWidth={1.5} className={className} />;
}
