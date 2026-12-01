"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Rola ao topo a cada troca de página, preservando âncoras e voltar/avançar. */
export function ScrollManager() {
  const pathname = usePathname();
  const anterior = useRef(pathname);
  const viaHistorico = useRef(false);

  useEffect(() => {
    const aoVoltar = () => {
      viaHistorico.current = true;
    };
    const aoClicar = () => {
      viaHistorico.current = false;
    };
    window.addEventListener("popstate", aoVoltar);
    document.addEventListener("click", aoClicar, true);
    return () => {
      window.removeEventListener("popstate", aoVoltar);
      document.removeEventListener("click", aoClicar, true);
    };
  }, []);

  useEffect(() => {
    if (anterior.current === pathname) return;
    anterior.current = pathname;
    if (viaHistorico.current || window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}
