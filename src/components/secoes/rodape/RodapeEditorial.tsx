import { ArrowUp } from "lucide-react";
import { Botao } from "@/components/ui/Botao";
import { IconeInstagram, IconeWhatsapp } from "@/components/ui/IconesRedes";
import { Detalhe, Forma } from "@/components/ui/Ornamentos";
import { ANO, ANCORAS, itensDoMenu } from "@/content/conteudo";
import { linkWhatsapp } from "@/lib/links";
import type { SecaoProps } from "../tipos";

const LINHA_FINA = "border-[color-mix(in_oklab,var(--cor-marca)_7%,transparent)]";

/**
 * Rodapé editorial: fundo ameixa profundo com os mesmos anéis, brilho dourado e folha do Hero/CTA,
 * assinatura em Playfair, filete dourado, navegação, contatos e nome em marca-d'água.
 */
export function RodapeEditorial({ c, tom }: SecaoProps) {
  const { negocio, identidade, contato, redes, rodape } = c;
  const whatsapp = linkWhatsapp(contato.whatsapp, contato.mensagemWhatsapp);
  const menu = itensDoMenu(c);
  const instagram = redes.instagram;

  return (
    <footer data-tom={tom} className="relative isolate overflow-hidden shadow-[0_-24px_60px_-30px_color-mix(in_oklab,var(--cor-marca)_55%,transparent)]">
      {/* Fundo: brilhos da marca, como no Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 94% 0%, color-mix(in oklab, var(--cor-marca) 10%, transparent), transparent 45%), radial-gradient(ellipse at 40% 100%, color-mix(in oklab, var(--cor-marca) 7%, transparent), transparent 55%)",
        }}
      />
      {/* Anéis concêntricos */}
      <div aria-hidden className="pointer-events-none absolute top-[58%] -right-40 -z-10 size-[44rem] -translate-y-1/2 md:size-[56rem] lg:right-[-14rem]">
        {[100, 74, 50].map((tam) => (
          <span key={tam} className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border ${LINHA_FINA}`} style={{ width: tam + "%", height: tam + "%" }} />
        ))}
      </div>
      <Forma estilo={identidade.estilo} cor="var(--cor-marca)" className="pointer-events-none absolute -bottom-16 -left-16 -z-10 w-72 opacity-[0.03] md:w-96" />

      {/* Divisória do topo: filetes com a folha da marca ao centro */}
      <div aria-hidden className="container-site flex items-center gap-4 pt-7 md:pt-9">
        <span className="h-px flex-1 bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--cor-marca)_40%,transparent))]" />
        <span className="grid size-11 place-items-center rounded-full border border-[color-mix(in_oklab,var(--cor-marca)_35%,transparent)] bg-cartao text-acento shadow-[0_8px_20px_-10px_color-mix(in_oklab,var(--cor-marca)_55%,transparent)]">
          <Detalhe estilo={identidade.estilo} className="size-6" />
        </span>
        <span className="h-px flex-1 bg-[linear-gradient(270deg,transparent,color-mix(in_oklab,var(--cor-marca)_40%,transparent))]" />
      </div>

      <div className="container-site pt-12 md:pt-16">
        {/* Assinatura */}
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr_0.9fr] lg:gap-16">
          <div>
            <p className="titulo max-w-[16ch] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08]">
              {negocio.nome}
            </p>
            <p className="mt-3 text-sm font-semibold tracking-[0.16em] text-acento uppercase">
              {rodape?.assinatura.split("·")[1]?.trim() ?? negocio.nome}
            </p>
            {rodape?.descricao && <p className="mt-6 max-w-[42ch] text-[1.0625rem] leading-relaxed text-texto-suave">{rodape.descricao}</p>}
            <div className="mt-8">
              <div data-tom="marca" className="contents">
                <Botao href={whatsapp} whatsapp>
                  {rodape?.whatsappRotulo ?? negocio.acaoPrincipal}
                </Botao>
              </div>
            </div>
          </div>

          <nav aria-label="Rodapé">
            <h2 className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.16em] text-acento uppercase">
              <span aria-hidden className="h-px w-6 bg-acento opacity-70" />
              Navegue
            </h2>
            <ul className="mt-6 flex flex-col">
              {menu.map((i) => (
                <li key={i.href} className="border-b border-linha first:border-t">
                  <a href={i.href} className="group flex min-h-11 items-center justify-between py-2 text-[1.0625rem] text-texto-suave transition-colors hover:text-texto">
                    {i.rotulo}
                    <span aria-hidden className="translate-x-[-4px] text-acento opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.16em] text-acento uppercase">
              <span aria-hidden className="h-px w-6 bg-acento opacity-70" />
              Contato
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              <li>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-[1.25rem] border border-linha bg-cartao/60 p-4 transition hover:-translate-y-0.5 hover:border-acento/60"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-acento text-sobre-acento">
                    <IconeWhatsapp className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-texto-suave">WhatsApp</span>
                    <span className="block text-[1.0625rem] font-semibold">Iniciar conversa</span>
                  </span>
                </a>
              </li>
              {instagram?.url && (
                <li>
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-[1.25rem] border border-linha bg-cartao/60 p-4 transition hover:-translate-y-0.5 hover:border-acento/60"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-acento text-sobre-acento">
                      <IconeInstagram className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-texto-suave">Instagram</span>
                      <span className="block truncate text-[1.0625rem] font-semibold">@{instagram.usuario}</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Nome em marca-d'água */}
        <p aria-hidden className="titulo pointer-events-none mt-16 text-center text-[clamp(3rem,13vw,11rem)] leading-[0.9] whitespace-nowrap text-acento/[0.035] select-none md:mt-20">
          {negocio.nome.split(" ")[0]}
        </p>

        {/* Barra final */}
        <div className="flex flex-col gap-4 border-t border-linha py-6 text-sm text-texto-suave sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ANO} {negocio.nome}. Todos os direitos reservados.
          </p>
          <a href={`#${ANCORAS.hero}`} className="group inline-flex min-h-11 items-center gap-2 self-start transition-colors hover:text-texto sm:self-auto">
            Voltar ao topo
            <span className="grid size-8 place-items-center rounded-full border border-linha transition group-hover:border-acento/60 group-hover:text-acento">
              <ArrowUp className="size-4" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
