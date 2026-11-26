import { Botao } from "@/components/ui/Botao";
import { Icone } from "@/components/ui/Icone";
import { Secao } from "@/components/ui/Secao";
import { ANCORAS } from "@/content/conteudo";
import { linkWhatsapp } from "@/lib/links";
import type { SecaoProps } from "../tipos";

/**
 * Banner em destaque (tom da marca) para o atendimento individual, no alto, e abaixo
 * os projetos em cartões claros lado a lado. O dourado fica só no botão do banner.
 */
export function ServicosDestaque({ c, tom }: SecaoProps) {
  const { servicos, contato } = c;
  const [principal, ...demais] = servicos.itens;
  const projetos = servicos.projetos;

  return (
    <Secao id={ANCORAS.servicos} tom={tom}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 6% 8%, color-mix(in oklab, var(--cor-destaque) 16%, transparent), transparent 38%), radial-gradient(ellipse at 96% 96%, color-mix(in oklab, var(--cor-marca) 12%, transparent), transparent 46%)",
        }}
      />
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] text-acento uppercase">
            <span aria-hidden className="h-px w-8 bg-acento" />
            Serviços
            <span aria-hidden className="h-px w-8 bg-acento" />
          </p>
          <h2 className="titulo t-2 mt-4">{servicos.titulo}</h2>
          <p className="mt-4 text-texto-suave">{servicos.intro}</p>
        </div>

        {principal && (
          <article
            data-tom="marca"
            className="relative isolate mt-12 overflow-hidden rounded-[2rem] px-5 py-10 shadow-[0_40px_90px_-45px_color-mix(in_oklab,var(--cor-marca)_60%,transparent)] sm:px-10 md:min-h-[26rem] md:px-14 md:py-16"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 100% 0%, color-mix(in oklab, var(--cor-marca-contraste) 12%, transparent), transparent 55%), radial-gradient(ellipse at 78% 62%, color-mix(in oklab, var(--cor-destaque) 11%, transparent), transparent 42%), linear-gradient(120deg, color-mix(in oklab, var(--cor-tinta) 22%, var(--cor-marca)) 0%, var(--cor-marca) 52%, color-mix(in oklab, var(--cor-marca-contraste) 14%, var(--cor-marca)) 100%)",
            }}
          >
            {/* Composição à direita: anéis concêntricos, círculo de vidro e luz, sem texto repetido. */}
            <div aria-hidden className="pointer-events-none absolute -right-28 -bottom-28 size-[17rem] opacity-40 md:top-1/2 md:right-[-4rem] md:bottom-auto md:size-[34rem] md:-translate-y-1/2 md:opacity-100">
              {[100, 76, 54].map((tam) => (
                <span key={tam} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[color-mix(in_oklab,var(--cor-marca-contraste)_11%,transparent)]" style={{ width: tam + "%", height: tam + "%" }} />
              ))}
              <span className="absolute top-1/2 left-1/2 grid size-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[color-mix(in_oklab,var(--cor-marca-contraste)_18%,transparent)] bg-[color-mix(in_oklab,var(--cor-marca-contraste)_7%,transparent)] shadow-[0_30px_60px_-34px_var(--cor-tinta)] backdrop-blur-sm">
                <Icone nome={principal.icone} className="size-[42%] text-marca-contraste/70" strokeWidth={1.2} />
              </span>
              <span className="absolute top-[14%] left-[22%] size-3 rounded-full bg-[color-mix(in_oklab,var(--cor-marca-contraste)_30%,transparent)]" />
              <span className="absolute right-[16%] bottom-[20%] size-5 rounded-full border border-[color-mix(in_oklab,var(--cor-marca-contraste)_28%,transparent)] bg-[color-mix(in_oklab,var(--cor-marca-contraste)_8%,transparent)]" />
              <span className="absolute top-[30%] right-[6%] size-2 rounded-full bg-[color-mix(in_oklab,var(--cor-marca-contraste)_26%,transparent)]" />
            </div>

            <div className="relative md:max-w-[34rem]">
              <h3 className="titulo max-w-[16ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.08]">{principal.nome}</h3>
              <p className="medida mt-5 text-texto">{principal.descricao}</p>
              <div className="mt-8">
                <Botao
                  href={linkWhatsapp(contato.whatsapp, principal.mensagemWhatsapp ?? `Olá! Queria saber mais sobre ${principal.nome.toLowerCase()}.`)}
                  whatsapp
                  className="w-full px-4 text-[0.95rem] whitespace-nowrap sm:w-auto sm:px-6 sm:text-base max-[360px]:text-sm"
                >
                  {principal.botao ?? c.negocio.acaoPrincipal}
                </Botao>
              </div>
            </div>
          </article>
        )}

        {demais.length > 0 && (
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {demais.map((s) => (
              <li key={s.nome} className="rounded-[1.5rem] border border-linha bg-fundo p-7">
                <h3 className="titulo text-2xl">{s.nome}</h3>
                <p className="mt-3 text-texto-suave">{s.descricao}</p>
              </li>
            ))}
          </ul>
        )}

        {projetos && (
          <div className="mt-16">
            <div className="mx-auto max-w-2xl text-center">
              <h3 className="titulo t-3">{projetos.titulo}</h3>
              <p className="mt-3 text-texto-suave">{projetos.intro}</p>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {projetos.itens.map((p) => (
                <li
                  key={p.nome}
                  className="flex flex-col rounded-[1.5rem] border border-linha bg-fundo p-7 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_60px_-34px_color-mix(in_oklab,var(--cor-marca)_55%,transparent)]"
                >
                  <span className="grid size-16 place-items-center rounded-2xl bg-cartao text-acento">
                    <Icone nome={p.icone ?? "Sparkles"} className="size-8" strokeWidth={1.5} />
                  </span>
                  <h4 className="titulo mt-6 text-2xl">{p.nome}</h4>
                  <p className="mt-3 flex-1 text-texto-suave">{p.descricao}</p>
                  <Botao
                    href={linkWhatsapp(contato.whatsapp, p.mensagemWhatsapp ?? `Oi, Gelziane! Quero saber mais sobre ${p.nome}.`)}
                    whatsapp
                    className="mt-6 w-full whitespace-nowrap"
                  >
                    Quero saber mais
                  </Botao>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Secao>
  );
}
