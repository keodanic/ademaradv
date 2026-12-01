"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href" | "scroll"> & {
  href: string;
};

/** Link interno: âncoras usam o scroll do Next; páginas usam o ScrollManager. */
export function PageLink({ href, onClick, ...props }: Props) {
  const pathname = usePathname();
  const temAncora = href.includes("#");
  const mesmaPagina = href.split(/[?#]/)[0] === pathname;

  return (
    <Link
      {...props}
      href={href}
      scroll={temAncora}
      onClick={(evento) => {
        onClick?.(evento);
        const novaAba = evento.metaKey || evento.ctrlKey || evento.shiftKey;
        if (mesmaPagina && !temAncora && !novaAba) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
    />
  );
}
