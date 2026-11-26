import { Secao } from "@/components/ui/Secao";
import { ANCORAS } from "@/content/conteudo";
import type { SecaoProps } from "../tipos";
import { Detalhes } from "./Detalhes";
import { TrilhaViva } from "./TrilhaViva";
import { Botao } from "@/components/ui/Botao";
import { linkWhatsapp } from "@/lib/links";

/**
 * Etapas numeradas ligadas por uma linha: na horizontal no computador,
 * na vertical no celular. As informações práticas ficam numa faixa embaixo.
 */
export function ProcessoLinha({ c, tom }: SecaoProps) {
  const p = c.processo;
  if (!p) return null;
  const colunas = Math.min(Math.max(p.etapas.length, 2), 5);
  return (
    <Secao id={ANCORAS.processo} tom={tom}>
      <div className="container-site">
        <div>
          <h2 className="titulo t-2 max-w-[16ch]">{p.titulo}</h2>
          <p className="medida mt-5 text-texto-suave">{p.intro}</p>
        </div>

        <TrilhaViva className="relative mt-16">
          {/* linha que liga as etapas: passa pelo centro de cada número */}
          <span
            aria-hidden
            className="trilha-linha trilha-linha-h absolute top-6 hidden h-px bg-acento/45 lg:block"
            style={{
              left: `calc((100% - ${colunas - 1} * 2rem) / ${colunas} / 2)`,
              right: `calc((100% - ${colunas - 1} * 2rem) / ${colunas} / 2)`,
            }}
          />
          <ol
            className="relative grid gap-10 lg:grid-cols-[repeat(var(--colunas),minmax(0,1fr))] lg:gap-8"
            style={{ ["--colunas" as string]: colunas }}
          >
            {p.etapas.map((e, i) => (
              <li key={e.titulo} className="relative grid grid-cols-[auto_1fr] gap-x-5 text-left lg:block lg:text-center">
                {/* celular: linha vertical contínua do centro deste disco ao centro do próximo (gap-10 = 2.5rem) */}
                {i < p.etapas.length - 1 && (
                  <span aria-hidden className="trilha-linha trilha-linha-v absolute top-6 left-6 w-px bg-acento/45 lg:hidden" style={{ height: "calc(100% + 2.5rem)", ["--i" as string]: i }} />
                )}
                <span style={{ ["--i" as string]: i }} className="trilha-numero titulo relative z-10 mx-auto grid size-12 place-items-center rounded-full bg-acento text-xl leading-none text-sobre-acento [font-variant-numeric:lining-nums]">
                  {i + 1}
                </span>
                <div className="pt-2.5 lg:mt-7 lg:pt-0">
                  <h3 className="titulo t-3">{e.titulo}</h3>
                  <p className="mt-2.5 text-texto-suave">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </TrilhaViva>

        <div className="mt-16 rounded-grande border border-linha p-7 md:p-9">
          <Detalhes c={c} />
        </div>
        {p.botao && <div className="mt-8 flex justify-center"><Botao href={linkWhatsapp(c.contato.whatsapp, c.contato.mensagemWhatsapp)} whatsapp>{p.botao}</Botao></div>}
      </div>
    </Secao>
  );
}
