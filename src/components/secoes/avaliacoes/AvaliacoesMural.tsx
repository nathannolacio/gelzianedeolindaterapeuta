import { Secao } from "@/components/ui/Secao";
import { ANCORAS } from "@/content/conteudo";
import type { SecaoProps } from "../tipos";
import { Mural } from "./Mural";

/**
 * Depoimentos em cartões lado a lado (grade no computador, carrossel no celular),
 * com anéis decorativos ao fundo.
 */
export function AvaliacoesMural({ c, tom }: SecaoProps) {
  const { avaliacoes } = c;
  return (
    <Secao id={ANCORAS.avaliacoes} tom={tom}>
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-acento/15" />
      <span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-acento/15" />
      <div className="container-site relative text-center">
        <span className="inline-block rounded-full border border-acento/40 px-4 py-1 text-xs font-semibold tracking-[0.16em] text-[color-mix(in_oklab,var(--cor-destaque)_50%,var(--cor-marca-contraste))] uppercase">
          Relatos de pacientes
        </span>
        <h2 className="titulo t-2 mx-auto mt-5 max-w-[18ch]">{avaliacoes.titulo}</h2>
      </div>
      <div className="relative">
        <Mural itens={avaliacoes.itens} />
      </div>
    </Secao>
  );
}
