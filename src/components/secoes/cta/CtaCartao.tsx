import { Detalhe, Forma, SeloCircular } from "@/components/ui/Ornamentos";
import { Botao } from "@/components/ui/Botao";
import { Secao } from "@/components/ui/Secao";
import { ANCORAS } from "@/content/conteudo";
import { linkWhatsapp } from "@/lib/links";
import type { SecaoProps } from "../tipos";

/** Mesmo degradê de fundo do Hero. */
const FUNDO_HERO =
  "radial-gradient(ellipse at 94% 4%, color-mix(in oklab, var(--cor-destaque) 24%, var(--cor-fundo)), transparent 35%), radial-gradient(ellipse at 57% 38%, color-mix(in oklab, var(--cor-marca) 29%, var(--cor-superficie)), transparent 52%), var(--cor-superficie)";

const LINHA_FINA = "border-[color-mix(in_oklab,var(--cor-marca-contraste)_13%,transparent)]";

/**
 * Um cartão na cor da marca sobre o fundo do Hero, com anéis, folha e selo discretos.
 */
export function CtaCartao({ c, tom }: SecaoProps) {
  const { cta, contato, identidade } = c;
  const [linha1, linha2] = (cta.destaque ?? "").split("\n");
  return (
    <Secao id={ANCORAS.cta} tom={tom}>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: FUNDO_HERO }} />
      <div className="container-site relative">
        <div
          data-tom="marca"
          className="relative isolate overflow-hidden rounded-grande px-6 pt-28 pb-16 text-center shadow-[0_40px_90px_-45px_color-mix(in_oklab,var(--cor-marca)_60%,transparent)] sm:px-12 md:py-24"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 100% 0%, color-mix(in oklab, var(--cor-marca-contraste) 12%, transparent), transparent 55%), radial-gradient(ellipse at 14% 100%, color-mix(in oklab, var(--cor-destaque) 12%, transparent), transparent 45%), linear-gradient(120deg, color-mix(in oklab, var(--cor-tinta) 22%, var(--cor-marca)) 0%, var(--cor-marca) 55%, color-mix(in oklab, var(--cor-marca-contraste) 12%, var(--cor-marca)) 100%)",
          }}
        >
          {/* Anéis concêntricos, como no Hero, atrás do conteúdo */}
          <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 md:size-[60rem]">
            {[100, 76, 54].map((tam) => (
              <span key={tam} className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border ${LINHA_FINA}`} style={{ width: tam + "%", height: tam + "%" }} />
            ))}
          </div>
          <span aria-hidden className="absolute top-[22%] right-[14%] hidden size-2.5 rounded-full bg-[var(--cor-destaque)] opacity-70 md:block" />
          <span aria-hidden className="absolute bottom-[20%] left-[12%] hidden size-4 rounded-full border border-[color-mix(in_oklab,var(--cor-destaque)_60%,transparent)] md:block" />

          <Forma estilo={identidade.estilo} cor="var(--cor-marca-contraste)" className="absolute -right-16 -bottom-20 w-64 opacity-10 md:w-96" />
          <Detalhe estilo={identidade.estilo} className="absolute top-8 left-8 size-12 md:size-16" />
          <SeloCircular
            estilo={identidade.estilo}
            texto={identidade.seloTexto}
            icone={identidade.icone}
            className="absolute top-6 right-6 hidden w-28 md:block lg:w-32"
          />

          <div className="relative">
            <p className="mx-auto inline-flex items-center gap-3 text-sm font-semibold tracking-[0.14em] text-[color-mix(in_oklab,var(--cor-destaque)_50%,var(--cor-marca-contraste))] uppercase">
              <span aria-hidden className="h-px w-8 bg-current opacity-70" />
              {cta.titulo}
              <span aria-hidden className="h-px w-8 bg-current opacity-70" />
            </p>
            {linha1 ? (
              <h2 className="titulo mx-auto mt-6 max-w-[22ch] text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.1]">
                {linha1}
                {linha2 && (
                  <>
                    <br />
                    <span className="text-[var(--cor-destaque)]">{linha2}</span>
                  </>
                )}
              </h2>
            ) : (
              <h2 className="titulo t-2 mx-auto mt-6 max-w-[18ch]">{cta.titulo}</h2>
            )}
            <p className="t-lead mx-auto mt-6 max-w-[46ch] text-texto">{cta.texto}</p>
            <div className="mt-10">
              <Botao href={linkWhatsapp(contato.whatsapp, contato.mensagemWhatsapp)} whatsapp grande>
                {cta.botao}
              </Botao>
            </div>
          </div>
        </div>
      </div>
    </Secao>
  );
}
