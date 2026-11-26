import { Foto } from "@/components/ui/Foto";
import { Icone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { ANCORAS } from "@/content/conteudo";
import type { SecaoProps } from "../tipos";

/**
 * Cartão dividido na diagonal: foto clara à esquerda e painel na cor da marca à direita,
 * e os pilares em pílulas claras com ícones na cor da marca para destacar as informações práticas.
 */
export function SobreDiagonal({ c, tom }: SecaoProps) {
  const { sobre } = c;
  return (
    <Secao id={ANCORAS.sobre} tom={tom}>
      <div className="container-site">
        <div className="relative isolate overflow-hidden flex flex-col rounded-[2rem] bg-fundo shadow-[0_40px_90px_-45px_color-mix(in_oklab,var(--cor-marca)_60%,transparent)] md:grid md:min-h-[34rem] md:grid-cols-[0.9fr_1.1fr]">
          <div
            className="relative order-2 min-h-[30rem] md:order-none md:min-h-0"
            style={{ background: "radial-gradient(circle at 30% 25%, color-mix(in oklab, var(--cor-destaque) 28%, var(--cor-fundo)), var(--cor-fundo) 70%)" }}
          >
            <div className="absolute inset-x-8 top-8 bottom-0 overflow-hidden rounded-t-[999px] shadow-[0_24px_50px_-24px_color-mix(in_oklab,var(--cor-tinta)_50%,transparent)] md:inset-x-[14%] md:top-[10%]">
              <Foto foto={c.fotos.sobre} className="[&_img]:object-top" sizes="(min-width: 1280px) 400px, (min-width: 768px) 34vw, 80vw" />
            </div>
          </div>

          <div
            data-tom="marca"
            className="relative order-1 px-6 pt-12 pb-10 sm:px-10 md:order-none md:mt-0 md:-ml-[9%] md:flex md:flex-col md:justify-center md:py-14 md:pr-14 md:pl-[calc(9%+3rem)] md:[clip-path:polygon(11%_0,100%_0,100%_100%,0_100%)]"
            style={{ backgroundImage: "radial-gradient(ellipse at 100% 0%, color-mix(in oklab, var(--cor-marca-contraste) 16%, transparent), transparent 60%)" }}
          >
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[color-mix(in_oklab,var(--cor-destaque)_50%,var(--cor-marca-contraste))] uppercase">
              <span aria-hidden className="h-px w-8 bg-current" />
              Sobre
            </p>
            <h2 className="titulo t-2 mt-4 max-w-[16ch]">{sobre.titulo}</h2>
            <p className="t-lead medida mt-6 whitespace-pre-line text-texto">{sobre.texto}</p>
            {sobre.pilares.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-3">
                {sobre.pilares.map((p) => (
                  <li key={p.titulo} className="flex min-h-14 max-w-full items-center gap-2.5 rounded-full border border-[color-mix(in_oklab,var(--cor-destaque)_65%,var(--cor-marca-contraste))] bg-[color-mix(in_oklab,var(--cor-marca-contraste)_88%,var(--cor-destaque))] py-2 pr-4 pl-2 text-[0.95rem] font-bold text-marca shadow-[0_8px_20px_-12px_var(--cor-tinta)]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: "var(--cor-marca)", color: "var(--cor-marca-contraste)" }}>
                      <Icone nome={p.icone} className="size-[1.15rem]" strokeWidth={2} />
                    </span>
                    {p.titulo}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Secao>
  );
}
