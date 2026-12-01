import { PageLink } from "@/components/PageLink";
import { botaoPrimarioEscuro, Destaque, InnerHero } from "@/components/ui";

export default function NaoEncontrada() {
  return (
    <InnerHero
      atual="Página não encontrada"
      titulo={
        <>
          Página não <Destaque tom="escuro">encontrada</Destaque>
        </>
      }
    >
      <PageLink href="/" className={`mt-10 ${botaoPrimarioEscuro}`}>
        Voltar ao início
      </PageLink>
    </InnerHero>
  );
}
