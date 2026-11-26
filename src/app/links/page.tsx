import type { Metadata } from "next";
import { ArrowUpRight, CalendarHeart, Globe, Wallet } from "lucide-react";
import { cliente as c } from "@/content/conteudo";
import { linkWhatsapp } from "@/lib/links";
import "../_hero/hero.css";
import "./links.css";

export const metadata: Metadata = {
  title: `Links | ${c.negocio.nome}`,
  description: c.negocio.descricao,
  alternates: c.seo?.url ? { canonical: "/links" } : undefined,
};

const HERO_SRCSET = "/cliente/hero-recortada-520.webp 520w, /cliente/hero-recortada-720.webp 720w";

/** Página de links da bio do Instagram: retrato no topo com o nome ao lado e cartões com foto ao fundo. */
export default function Links() {
  const [primeiro, ...resto] = c.negocio.nome.split(" ");
  const cartoes = [
    { titulo: "Agendar sessão", texto: "Tire dúvidas e marque pelo WhatsApp", acao: "Quero agendar", href: linkWhatsapp(c.contato.whatsapp, c.contato.mensagemWhatsapp), externo: true, Icone: CalendarHeart, destaque: true },
    { titulo: "Conhecer o site", texto: "Sobre mim, a TRG e como funciona", acao: "Acessar o site", href: "/", Icone: Globe },
    { titulo: "Ver os valores", texto: "Sessão avulsa e pacotes", acao: "Ver valores", href: "/#atendimento", Icone: Wallet },
  ];
  return (
    <div className="he-page he-c lk" data-tom="claro">
      <main className="lk-main">
        <header className="lk-topo">
          <div className="lk-foto" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.fotos.hero.src!} srcSet={HERO_SRCSET} sizes="260px" alt="" fetchPriority="high" />
          </div>
          <div className="lk-cabecalho entrada">
            <h1 className="titulo lk-nome">{primeiro}<span className="he-title-destaque">{resto.join(" ")}</span></h1>
            <p className="lk-segmento">{c.negocio.segmento}</p>
            <p className="lk-descricao">Atendimento online para <strong>mulheres</strong> no Brasil e no exterior.</p>
          </div>
        </header>

        <nav className="lk-lista" aria-label="Links">
          {cartoes.map(({ Icone, destaque, ...k }) => (
            <a key={k.titulo} className={`lk-cartao${destaque ? " lk-destaque" : ""}`} href={k.href} {...(k.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="lk-textos">
                <strong>{k.titulo}</strong>
                <small>{k.texto}</small>
                <span className="lk-acao">{k.acao}<ArrowUpRight size={14} /></span>
              </span>
              <span className="lk-moeda" aria-hidden="true"><Icone size={40} strokeWidth={1.6} /></span>
            </a>
          ))}
        </nav>

        <p className="lk-rodape">{c.negocio.nome} · {c.negocio.segmento}</p>
      </main>
    </div>
  );
}
