import { Fragment } from "react";
import { preload } from "react-dom";
import { ArrowDown, ArrowUpRight, Ear } from "lucide-react";
import { cliente as c } from "@/content/conteudo";
import { linkWhatsapp } from "@/lib/links";
import { Botao } from "@/components/ui/Botao";
import { SeloCircular } from "@/components/ui/Ornamentos";
import { WhatsappFlutuante } from "@/components/extras/WhatsappFlutuante";
import { BannerDemo } from "@/components/extras/BannerDemo";
import { RODAPES, SECOES } from "@/components/secoes/registro";
import { HeroNavbar } from "./_hero/HeroNavbar";
import { FolhaDourada } from "./_hero/FolhaDourada";
import "./_hero/hero.css";

const HERO_SRCSET = "/cliente/hero-recortada-400.webp 400w, /cliente/hero-recortada-520.webp 520w, /cliente/hero-recortada-720.webp 720w, /cliente/hero-recortada.webp 846w";
const HERO_SIZES = "(min-width: 1024px) 360px, (min-width: 640px) 260px, 200px";

/** Dados estruturados (schema.org) só com fatos confirmados: atendimento online, sem endereço físico. */
function dadosEstruturados() {
  const base = c.seo?.url || undefined;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: c.negocio.nome,
    description: c.seo?.descricao ?? c.negocio.descricao,
    ...(base ? { url: base, image: new URL(c.seo?.imagem ?? c.fotos.hero.src!, base).href } : {}),
    telephone: `+${c.contato.whatsapp}`,
    areaServed: [{ "@type": "Country", name: "Brasil" }, "Brasileiras no exterior"],
    availableLanguage: "pt-BR",
    sameAs: [c.redes.instagram?.url].filter(Boolean),
    makesOffer: (c.pacotes?.planos ?? []).map((p) => ({
      "@type": "Offer",
      name: `${p.nome} de terapia online`,
      price: p.preco.replace(/[^\d,]/g, "").replace(",", "."),
      priceCurrency: "BRL",
    })),
  };
}

export default function Pagina() {
  preload(c.fotos.hero.src!, { as: "image", imageSrcSet: HERO_SRCSET, imageSizes: HERO_SIZES, fetchPriority: "high" });
  const whatsapp = linkWhatsapp(c.contato.whatsapp, c.contato.mensagemWhatsapp);
  const palavras = c.negocio.frase.split(" ");
  const Rodape = RODAPES[c.layout.rodape.variacao]?.Componente;
  return <div className="he-page he-c" data-tom="claro">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados()).replace(/</g, "\\u003c") }} />
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-fundo focus:p-3">Pular para o conteúdo</a>
    <HeroNavbar nome={c.negocio.nome} whatsapp={whatsapp} rotulo={c.negocio.acaoPrincipal!} />
    <main id="conteudo" className="he-content">
      <section className="he-stage" id="inicio" aria-label="Apresentação">
        <div className="he-atmosphere" aria-hidden="true"><div className="he-light" /><div className="he-shadow" /></div>
        <div className="he-layout">
          <div className="he-copy entrada">
            <p className="he-eyebrow"><span />{c.negocio.apresentacao}</p>
            <h1 className="titulo he-title texto-desfocado" aria-label={c.negocio.frase}>{palavras.map((p, i) => <Fragment key={i}>{i > 0 && " "}<span aria-hidden className={i === palavras.length - 1 ? "palavra he-title-destaque" : "palavra"} style={{ ["--i" as string]: i }}>{p}</span></Fragment>)}</h1>
            <p className="he-description">{c.negocio.descricao}</p>
            <div className="he-actions">
              <Botao href={whatsapp} whatsapp grande>{c.negocio.acaoPrincipal}<ArrowUpRight size={18} className="he-button-arrow" /></Botao>
              <a href={c.negocio.acaoSecundaria!.href} className="he-secondary t-learn">{c.negocio.acaoSecundaria!.rotulo}<ArrowDown size={16} className="t-learn-seta" /></a>
            </div>
          </div>
          <div className="he-portrait">
            <div className="he-portrait-ground" aria-hidden="true" />
            <div className="he-orbit" aria-hidden="true" />
            <div className="he-petal" aria-hidden="true"><FolhaDourada /></div>
            {/* img com srcset (a exportação estática não gera tamanhos): o navegador baixa só a largura que vai usar. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="he-photo"><img src={c.fotos.hero.src!} srcSet={HERO_SRCSET} sizes={HERO_SIZES} alt={c.fotos.hero.alt} fetchPriority="high" decoding="async" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", color: "transparent" }} /></div>
            <SeloCircular estilo={c.identidade.estilo} texto={c.identidade.seloTexto} icone={c.identidade.icone} className="he-seal" />
            <div className="he-note"><span className="he-note-icon"><Ear size={22} /></span><span>{c.negocio.selo}</span></div>
          </div>
        </div>
      </section>
      {c.layout.secoes.filter(s => s.tipo !== "hero").map((s, i) => {
        const Componente = SECOES[s.tipo]?.[s.variacao]?.Componente;
        return Componente ? <Componente key={`${s.tipo}-${i}`} c={c} tom={s.tom} /> : null;
      })}
    </main>
    {Rodape && <Rodape c={c} tom={c.layout.rodape.tom} />}
    {c.layout.whatsappFlutuante && <WhatsappFlutuante href={whatsapp} rotulo={c.negocio.acaoPrincipal} />}
    {c.modoDemo && <BannerDemo nome={c.negocio.nome} />}
  </div>;
}
