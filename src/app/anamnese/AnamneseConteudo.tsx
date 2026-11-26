"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, ClipboardList } from "lucide-react";

type Props = { nome: string; titulo: string; texto?: string; formUrl?: string };

/**
 * Apresentação com um único botão. Ao clicar, o formulário aparece logo abaixo, na altura da tela,
 * e a página desliza até ele. O Google Forms não informa a própria altura (cada seção tem um tamanho),
 * então ele rola por dentro, mas sem moldura, direto no fundo da página.
 */
export function AnamneseConteudo({ nome, titulo, texto, formUrl }: Props) {
  const [aberto, setAberto] = useState(false);
  const form = useRef<HTMLElement>(null);
  const [primeiro, ...resto] = nome.split(" ");

  // Rola até o topo exato do formulário (sem o recuo de 6rem que o site usa para a navbar).
  const irAoForm = () => form.current && window.scrollTo({ top: form.current.offsetTop, behavior: "smooth" });
  useEffect(() => {
    if (aberto) irAoForm();
  }, [aberto]);

  return (
    <>
      <main className="an-main">
        <div className="an-topo">
          <Link href="/" className="titulo an-marca">{primeiro} <span className="he-title-destaque">{resto.join(" ")}</span></Link>
          <Link href="/" className="an-voltar"><ArrowLeft size={15} />Voltar ao site</Link>
        </div>
        <div className="an-intro entrada">
          <span className="lk-moeda an-moeda" aria-hidden="true"><ClipboardList size={40} strokeWidth={1.6} /></span>
          <p className="lk-segmento">Para quem já agendou</p>
          <h1 className="titulo an-titulo">{titulo}</h1>
          {texto && <p className="an-texto">{texto}</p>}
          {formUrl ? (
            <button type="button" className="an-botao" onClick={() => (aberto ? irAoForm() : setAberto(true))}>
              Preencher a anamnese<span className="lk-seta-ouro">{aberto ? <ArrowDown size={18} /> : <ArrowUpRight size={18} />}</span>
            </button>
          ) : (
            <p className="an-aviso">O formulário estará disponível em breve.</p>
          )}
        </div>
      </main>

      {aberto && formUrl && (
        <section ref={form} className="an-form" aria-label="Formulário de anamnese">
          <div className="an-form-topo">
            <strong className="titulo">{titulo}</strong>
            <a href={formUrl.replace("?embedded=true", "")} target="_blank" rel="noopener noreferrer" className="an-abrir">Abrir em nova aba<ArrowUpRight size={14} /></a>
          </div>
          <div className="an-moldura"><iframe src={formUrl} title="Formulário de anamnese">Carregando…</iframe></div>
        </section>
      )}
    </>
  );
}
