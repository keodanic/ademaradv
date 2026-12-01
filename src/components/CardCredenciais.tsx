import { advogado, credenciais } from "@/data/advogado";

/** Ficha institucional da Hero, em moldura arquitetônica deslocada. */
export function CardCredenciais() {
  return (
    <div className="relative mx-auto w-full max-w-[460px] pb-3 pr-3 lg:ml-auto lg:mr-0">
      <span
        aria-hidden
        className="absolute bottom-0 left-3 right-0 top-3 border border-copper/45"
      />
      <div className="relative border border-copper/45 bg-blueprint">
        <div className="border-b border-copper/45 bg-basalt p-6 sm:p-8">
          <span className="block font-display text-2xl leading-snug text-limestone">
            {advogado.nomeProfissional}
          </span>
          <span className="cadastral mt-2 block text-copper-light">
            {advogado.oab} • {advogado.area}
          </span>
        </div>
        <dl className="divide-y divide-limestone/10 px-6 sm:px-8">
          {credenciais.map(({ rotulo, valor, detalhe }) => (
            <div key={rotulo} className="py-5">
              <dt className="cadastral text-meta-dark">{rotulo}</dt>
              <dd className="mt-2 text-lg leading-snug text-limestone">
                {valor}
                <span className="mt-1 block text-base leading-relaxed text-body-dark">
                  {detalhe}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
