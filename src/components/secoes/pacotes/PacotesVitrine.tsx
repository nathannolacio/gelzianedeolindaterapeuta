import { Sparkles } from "lucide-react";
import { Secao } from "@/components/ui/Secao";
import { ANCORAS } from "@/content/conteudo";
import type { SecaoProps } from "../tipos";
import { CabecalhoPlanos, linkPlano, ListaPlano, PrecoPlano } from "./partes";

/**
 * Vitrine: três cartões claros e o plano em destaque em roxo, mais alto, com
 * etiqueta dourada. Botão em pílula com seta num círculo; lista abaixo de um filete.
 */
export function PacotesVitrine({ c, tom }: SecaoProps) {
  const p = c.pacotes;
  if (!p?.planos?.length) return null;
  return (
    <Secao id={ANCORAS.pacotes} tom={tom} className="isolate">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, color-mix(in oklab, var(--cor-marca) 10%, transparent), transparent 60%), radial-gradient(ellipse at 4% 6%, color-mix(in oklab, var(--cor-destaque) 12%, transparent), transparent 36%)",
        }}
      />
      <div className="container-site">
        <CabecalhoPlanos c={c} />

        <ul className="mx-auto mt-14 grid max-w-6xl items-center gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-5">
          {p.planos.map((plano) => {
            const d = plano.destaque;
            return (
              <li
                key={plano.nome}
                data-tom={d ? "marca" : "claro"}
                className={`relative isolate flex flex-col overflow-hidden rounded-[1.75rem] ${
                  d
                    ? "px-7 py-10 shadow-[0_40px_90px_-40px_color-mix(in_oklab,var(--cor-marca)_75%,transparent)] sm:px-9 lg:py-14"
                    : "border border-linha px-7 py-9 shadow-[0_24px_50px_-40px_color-mix(in_oklab,var(--cor-marca)_60%,transparent)] sm:px-9"
                }`}
                style={
                  d
                    ? {
                        backgroundImage:
                          "radial-gradient(ellipse at 0% 0%, color-mix(in oklab, var(--cor-destaque) 22%, transparent), transparent 42%), radial-gradient(ellipse at 100% 18%, color-mix(in oklab, var(--cor-marca-contraste) 22%, transparent), transparent 50%), radial-gradient(ellipse at 50% 110%, color-mix(in oklab, var(--cor-tinta) 55%, transparent), transparent 60%), linear-gradient(160deg, color-mix(in oklab, var(--cor-marca-contraste) 12%, var(--cor-marca)) 0%, var(--cor-marca) 45%, color-mix(in oklab, var(--cor-tinta) 40%, var(--cor-marca)) 100%)",
                      }
                    : undefined
                }
              >
                {d && (
                  <span aria-hidden className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-72">
                    {[100, 72, 46].map((t) => (
                      <span key={t} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-linha opacity-60" style={{ width: t + "%", height: t + "%" }} />
                    ))}
                  </span>
                )}

                {d && plano.selo && (
                  <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--cor-destaque)_45%,transparent)] bg-[color-mix(in_oklab,var(--cor-tinta)_30%,transparent)] px-3.5 py-1.5 text-[0.7rem] font-bold tracking-[0.16em] text-texto uppercase shadow-[inset_0_1px_0_color-mix(in_oklab,var(--cor-marca-contraste)_45%,transparent),0_6px_18px_-8px_color-mix(in_oklab,var(--cor-destaque)_50%,transparent)] backdrop-blur-md">
                    <Sparkles aria-hidden className="size-3.5 text-acento" strokeWidth={2.25} />
                    {plano.selo}
                  </span>
                )}
                <h3 className="titulo text-[1.6rem] leading-tight lining-nums">{plano.nome}</h3>
                <p className={`mt-2 text-[0.95rem] ${d ? "text-texto" : "text-texto-suave"}`}>{plano.descricao}</p>

                <PrecoPlano p={plano} className="mt-7" />

                <a
                  href={linkPlano(c, plano)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex min-h-14 w-full items-center justify-center rounded-2xl px-6 font-semibold transition duration-200 ${
                    d
                      ? "bg-acento text-sobre-acento hover:brightness-110"
                      : "border border-linha bg-[color-mix(in_oklab,var(--acento)_7%,transparent)] text-acento hover:bg-[color-mix(in_oklab,var(--acento)_14%,transparent)]"
                  }`}
                >
                  {plano.botao ?? "Quero este"}
                </a>

                <hr className="my-8 border-linha" />
                <ListaPlano itens={plano.inclui} className="text-[0.95rem]" />
              </li>
            );
          })}
        </ul>

        {p.planosNota && <p className="mx-auto mt-10 max-w-xl text-center text-sm text-texto-suave">{p.planosNota}</p>}
      </div>
    </Secao>
  );
}
