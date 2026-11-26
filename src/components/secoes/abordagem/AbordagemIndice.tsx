import { Icone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { ANCORAS } from "@/content/conteudo";
import type { SecaoProps } from "../tipos";

/**
 * Texto fixo na lateral (sobre o fundo, sem cartão) e, ao lado, os temas como linhas grandes
 * separadas por filetes: número em disco roxo, nome em Playfair e seta que aparece no hover.
 */
export function AbordagemIndice({ c, tom }: SecaoProps) {
  const a = c.abordagem;
  if (!a) return null;
  const [lead, ...resto] = a.texto.split(/\n\s*\n/);
  return (
    <Secao id={ANCORAS.abordagem} tom={tom}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 0% 0%, color-mix(in oklab, var(--cor-destaque) 16%, transparent), transparent 40%), radial-gradient(ellipse at 100% 100%, color-mix(in oklab, var(--cor-marca) 12%, transparent), transparent 46%)",
        }}
      />
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-acento uppercase">
            <span aria-hidden className="h-px w-8 bg-acento" />
            Abordagem
          </p>
          <h2 className="titulo t-2 mt-4">{a.titulo}</h2>
          <p className="t-lead mt-6 text-texto">{lead}</p>
          {resto.map((p) => (
            <p key={p} className="mt-4 text-texto-suave">{p}</p>
          ))}
          {a.observacao && (
            <p className="mt-8 flex w-fit max-w-full items-center gap-3 rounded-4xl border border-[color-mix(in_oklab,var(--cor-destaque)_65%,var(--cor-marca-contraste))] bg-[color-mix(in_oklab,var(--cor-marca-contraste)_88%,var(--cor-destaque))] py-2.5 pr-5 pl-2.5 text-[0.95rem] font-semibold text-marca shadow-[0_8px_20px_-12px_var(--cor-tinta)]">
              <span className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: "var(--cor-marca)", color: "var(--cor-marca-contraste)" }}>
                <Icone nome="Hourglass" className="size-[1.1rem]" strokeWidth={2} />
              </span>
              {a.observacao}
            </p>
          )}
        </div>

        <div>
          <h3 className="titulo t-3">{a.temasTitulo ?? "Para quem é"}</h3>
          <ol className="mt-6 border-t border-linha">
            {a.temas.map((t, i) => (
              <li
                key={t}
                className="group flex items-center gap-5 border-b border-linha px-2 py-5 transition duration-300 hover:bg-cartao/70 sm:px-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold" style={{ background: "var(--cor-marca)", color: "var(--cor-marca-contraste)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="titulo flex-1 text-[clamp(1.05rem,1.5vw,1.2rem)] leading-snug">{t}</span>
                <Icone nome="ArrowRight" className="size-5 shrink-0 -translate-x-2 text-acento opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Secao>
  );
}
