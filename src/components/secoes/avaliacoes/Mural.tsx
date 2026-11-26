"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

type Item = { nome: string; texto: string; destaque?: string; quando?: string };

/**
 * Carrossel centralizado: o depoimento ativo no meio, em destaque, e os vizinhos
 * esmaecidos nas laterais. Navega por rolagem/arrasto, toque no vizinho ou pontos.
 */
export function Mural({ itens }: { itens: Item[] }) {
  const lista = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    const ul = lista.current;
    if (!ul) return;
    const aoRolar = () => {
      const meio = ul.scrollLeft + ul.clientWidth / 2;
      let melhor = 0;
      let menor = Infinity;
      (Array.from(ul.children) as HTMLElement[]).forEach((li, i) => {
        const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - meio);
        if (d < menor) {
          menor = d;
          melhor = i;
        }
      });
      setAtual(melhor);
    };
    ul.addEventListener("scroll", aoRolar, { passive: true });
    return () => ul.removeEventListener("scroll", aoRolar);
  }, []);

  const irPara = (i: number) => {
    const li = lista.current?.children[i] as HTMLElement | undefined;
    li?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <>
      <ul
        ref={lista}
        className="mt-12 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-[10vw] py-8 [scrollbar-width:none] md:mt-14 md:gap-8 md:px-[calc(50%-18rem)] [&::-webkit-scrollbar]:hidden"
      >
        {itens.map((d, i) => {
          const ativo = i === atual;
          return (
            <li
              key={d.nome + i}
              onClick={() => !ativo && irPara(i)}
              className={`flex w-[80vw] shrink-0 snap-center transition duration-500 md:w-[36rem] ${
                ativo ? "scale-100 opacity-100" : "scale-[0.92] cursor-pointer opacity-75 blur-[1px]"
              }`}
            >
              {/* data-tom="claro": cartão claro com texto escuro, contraste alto sobre o fundo roxo */}
              <figure data-tom="claro" style={{ backgroundColor: "var(--cor-cartao-depoimento, var(--fundo))" }} className="flex w-full flex-col items-center rounded-[1.75rem] px-6 py-10 text-center shadow-[0_40px_80px_-40px_var(--cor-tinta)] md:px-12 md:py-12">
                <Quote aria-hidden className="size-9 fill-current text-acento" />
                {d.destaque && <p className="titulo t-3 mt-6 leading-[1.2]">{d.destaque}</p>}
                <blockquote className="mt-4 text-texto-suave">{d.texto}</blockquote>
                <figcaption className="mt-auto pt-8 leading-tight">
                  <strong className="block font-semibold text-acento">{d.nome}</strong>
                  <span className="text-sm text-texto-suave">{d.quando ?? "Paciente"}</span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      {itens.length > 1 && (
        <div className="flex items-center justify-center" role="group" aria-label="Escolher depoimento">
          <button
            type="button"
            onClick={() => irPara(atual - 1)}
            disabled={atual === 0}
            aria-label="Depoimento anterior"
            className="mr-4 hidden size-12 place-items-center rounded-full border border-linha transition hover:bg-texto hover:text-fundo disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-texto md:grid"
          >
            <ArrowLeft className="size-5" />
          </button>
          {itens.map((d, i) => (
            <button
              key={d.nome + i}
              type="button"
              onClick={() => irPara(i)}
              aria-label={`Depoimento ${i + 1} de ${itens.length}`}
              aria-current={i === atual}
              className="grid h-6 min-w-6 place-items-center"
            >
              {/* área de toque de 24px; o pontinho visível continua do mesmo tamanho */}
              <span aria-hidden className={`block h-2 rounded-full transition-all ${i === atual ? "w-6 bg-acento" : "w-2 bg-acento/35"}`} />
            </button>
          ))}
          <button
            type="button"
            onClick={() => irPara(atual + 1)}
            disabled={atual === itens.length - 1}
            aria-label="Próximo depoimento"
            className="ml-4 hidden size-12 place-items-center rounded-full border border-linha transition hover:bg-texto hover:text-fundo disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-texto md:grid"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}
