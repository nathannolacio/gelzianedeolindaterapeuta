"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useMenuAberto } from "@/components/secoes/navbar/useRolagem";

const principais = [
  { href: "#sobre", rotulo: "Sobre" },
  { href: "#servicos", rotulo: "Serviços" },
  { href: "#como-funciona", rotulo: "Como funciona" },
  { href: "#duvidas", rotulo: "Dúvidas" },
];
const completos = [principais[0], principais[1], { href: "#abordagem", rotulo: "Abordagem" }, principais[2],
  { href: "#atendimento", rotulo: "Valores" }, { href: "#avaliacoes", rotulo: "Depoimentos" }, principais[3]];

/** Lê a duração de fechamento do token CSS, para o JS esperar o mesmo tempo da transição. */
function duracaoFechar() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--dropdown-close-dur")) || 150;
}

export function HeroNavbar({ nome, whatsapp, rotulo }: { nome: string; whatsapp: string; rotulo: string }) {
  const [aberto, setAberto] = useState(false);
  const [fechando, setFechando] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  // 05 · Menu dropdown: abre crescendo a partir da barra; ao fechar, sai mais rápido e só então some.
  const fechar = useCallback(() => {
    if (timer.current) return;
    setFechando(true);
    timer.current = window.setTimeout(() => {
      setAberto(false);
      setFechando(false);
      timer.current = undefined;
    }, duracaoFechar());
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useMenuAberto(aberto, fechar);
  // Recolhe ao rolar para baixo e volta ao rolar para cima (fica sempre visível no topo e com o menu aberto).
  const [oculta, setOculta] = useState(false);
  useEffect(() => {
    // Só recolhe depois de passar do hero e de descer 140px seguidos; volta após subir 24px.
    let ultimo = window.scrollY;
    let acumulado = 0;
    // Clique num link de seção: mantém visível durante a rolagem automática, até o usuário rolar de novo.
    let travada = false;
    let fallback: number | undefined;
    const destravar = () => { travada = false; acumulado = 0; ultimo = window.scrollY; window.clearTimeout(fallback); };
    const aoClicar = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href^="#"]')) return;
      travada = true;
      setOculta(false);
      window.clearTimeout(fallback);
      fallback = window.setTimeout(destravar, 1500);
    };
    const aoRolar = () => {
      const y = window.scrollY;
      const delta = y - ultimo;
      ultimo = y;
      if (travada) return;
      acumulado = Math.sign(delta) === Math.sign(acumulado) ? acumulado + delta : delta;
      if (y < 480) setOculta(false);
      else if (acumulado > 140) setOculta(true);
      else if (acumulado < -24) setOculta(false);
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("scrollend", destravar);
    document.addEventListener("click", aoClicar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("scrollend", destravar);
      document.removeEventListener("click", aoClicar);
      window.clearTimeout(fallback);
    };
  }, []);
  return <header className={`he-header${aberto ? " he-header-open" : ""}${fechando ? " he-header-closing" : ""}${oculta && !aberto ? " he-header-oculta" : ""}`}>
    <nav className="he-nav" aria-label="Principal">
      <a href="#inicio" className="he-logo" onClick={fechar}><Logo nome={nome} /></a>
      <ul className="he-nav-links">{principais.map(i => <li key={i.href}><a href={i.href}>{i.rotulo}</a></li>)}</ul>
      <a className="he-nav-cta" href={whatsapp} target="_blank" rel="noopener noreferrer">{rotulo}<span><ArrowUpRight size={17} /></span></a>
      <button className="he-menu-toggle" type="button" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} aria-controls="he-menu" onClick={() => (aberto ? fechar() : setAberto(true))}>{aberto ? <X /> : <Menu />}</button>
    </nav>
    <div className="he-menu" id="he-menu" hidden={!aberto}>
      <nav aria-label="Todas as seções"><ul>{completos.map(i => <li key={i.href}><a href={i.href} onClick={fechar}>{i.rotulo}<ArrowUpRight size={18} /></a></li>)}</ul>
      <a className="he-mobile-cta" href={whatsapp} target="_blank" rel="noopener noreferrer">{rotulo}</a></nav>
    </div>
  </header>;
}
